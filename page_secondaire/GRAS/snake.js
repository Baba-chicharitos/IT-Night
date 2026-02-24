/* --- snake.js --- */

// 1. INJECTION DU HTML
const gameHTML = `
<div id="game-wrapper" style="display:none;">
    <div class="window" id="game-window">
        <div class="header">
            <div class="controls"><div class="dot close"></div><div class="dot min"></div><div class="dot max"></div></div>
            <div class="title" id="window-title"> MacOS Update</div>
            <div class="header-btns">
                <div id="exit-btn" title="Quitter">✕</div>
                <div id="sound-btn" title="Couper le son">🔊</div>
            </div>
        </div>
        <div style="position: relative; flex-grow: 1; background: #fff; transition: background 0.5s;" id="canvas-container">
            <canvas id="gameCanvas" width="680" height="420"></canvas>
            <div id="boot-screen"></div>
            <div id="win-screen">
                <div id="win-content">
                    <h1 style="font-size: 40px; margin: 0 0 20px 0; text-shadow: 0 0 10px #0f0;">SYSTÈME LIBÉRÉ</h1>
                    <p style="font-size: 14px; color: #ccc;">Windows et MacOS ont été purgés avec succès.</p>
                    <div style="border: 1px dashed #0f0; padding: 15px; margin: 20px 0;">FLAG: <strong>LINUX_MASTER_2024</strong></div>
                    <p style="font-size: 14px; color: #fff; margin-top: 20px;">
                        <span style="color: #0f0; font-weight: bold;">[ENTRÉE]</span> Continuer (Mode Infini)<br><br>
                        <span style="opacity: 0.7;">[ESPACE] Quitter</span>
                    </p>
                </div>
            </div>
            <div id="game-over-screen">
                <h2 id="go-title">ERREUR CRITIQUE</h2>
                <p>[ESPACE] pour Reboot</p>
            </div>
        </div>
        <div class="status-bar"><span id="terminal-log">>_ Waiting for input...</span></div>
    </div>
    <div id="key-guide">
        <div class="key-group">
            <div class="key" id="k-up">↑</div>
            <div class="key-row"><div class="key" id="k-left">←</div><div class="key" id="k-down">↓</div><div class="key" id="k-right">→</div></div>
        </div>
        <div style="margin-left: 15px; font-size: 12px; color: #888; align-self: center;" id="guide-text">Utilisez les flèches</div>
    </div>
</div>
`;

document.body.insertAdjacentHTML('beforeend', gameHTML);

// 2. LOGIQUE DU JEU
const SITE_ID = "site"; 
const SECRET = "andres"; 
const TRANSITION_SCORE = 50; 
const WIN_SCORE = 150; 
const GRID = 20; 
const SPEED = 75;

console.log( "%c🕵️‍♂️ Pssst! Tu cherches le code ?\n%cLe mot de passe est le nom de la star de ce site...\n(Tape-le directement sur ton clavier)", "font-size: 20px; font-weight: bold; color: #00ff00; background: #000; padding: 10px; border-radius: 5px;", "font-size: 14px; color: #555; margin-top: 5px;" );  

// Elements DOM
const body = document.body;
const wrapper = document.getElementById('game-wrapper');
const gameWindow = document.getElementById('game-window');
const title = document.getElementById('window-title');
const soundBtn = document.getElementById('sound-btn');
const exitBtn = document.getElementById('exit-btn');
const canvasContainer = document.getElementById('canvas-container');
const termLog = document.getElementById('terminal-log');
const guideText = document.getElementById('guide-text');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const bootScreen = document.getElementById('boot-screen');
const winScreen = document.getElementById('win-screen');
const goScreen = document.getElementById('game-over-screen');
const goTitle = document.getElementById('go-title');

// Listeners Boutons
soundBtn.addEventListener('click', toggleMute);
exitBtn.addEventListener('click', () => location.reload());

// Tactile
const keys = { 'k-up':'ArrowUp', 'k-down':'ArrowDown', 'k-left':'ArrowLeft', 'k-right':'ArrowRight' };
for (const [id, code] of Object.entries(keys)) {
    const el = document.getElementById(id);
    const trigger = (e) => { e.preventDefault(); simKey(code); };
    el.addEventListener('mousedown', trigger);
    el.addEventListener('touchstart', trigger);
}

// State
let snake=[], food={}, dx=1, dy=0, score=0; 
let running=false, interval, inputQueue=[];
let currentTheme = 'mac'; 
let matrixInt, particles = [];
let isMuted = false, endlessMode = false;

// Audio
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function toggleMute() {
    isMuted = !isMuted;
    soundBtn.innerText = isMuted ? "🔇" : "🔊";
}

function playSound(type) {
    if(isMuted) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;

    if(type === 'eat') {
        const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain();
        osc.type = 'triangle'; osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1000, now + 0.1);
        gain.gain.setValueAtTime(0.05, now); gain.gain.linearRampToValueAtTime(0, now + 0.1);
        osc.connect(gain); gain.connect(audioCtx.destination); osc.start(now); osc.stop(now + 0.1);
    } else if (type === 'crash') {
        const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain();
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(100, now);
        osc.frequency.linearRampToValueAtTime(50, now + 0.3);
        gain.gain.setValueAtTime(0.1, now); gain.gain.linearRampToValueAtTime(0, now + 0.3);
        osc.connect(gain); gain.connect(audioCtx.destination); osc.start(now); osc.stop(now + 0.3);
    } else if (type === 'glitch') {
        const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain();
        osc.type = 'square'; osc.frequency.setValueAtTime(1000, now);
        osc.frequency.linearRampToValueAtTime(100, now + 0.2);
        gain.gain.setValueAtTime(0.1, now); gain.gain.linearRampToValueAtTime(0, now + 0.2);
        osc.connect(gain); gain.connect(audioCtx.destination); osc.start(now); osc.stop(now + 0.2);
    } else if (type === 'win') {
        let notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((note, i) => {
            let osc = audioCtx.createOscillator(); let gain = audioCtx.createGain();
            osc.type = 'triangle'; osc.frequency.setValueAtTime(note, now + i*0.1);
            gain.gain.setValueAtTime(0.1, now + i*0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i*0.1 + 0.3);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(now + i*0.1); osc.stop(now + i*0.1 + 0.3);
        });
    }
}

const linuxLogs = ["Deleting System32...", "Compiling Kernel...", "Bypassing Firewall...", "Injecting Logic...", "Freeing RAM...", "Removing Cortana...", "Purging Registry..."];

// Activation
let buffer = "";
window.addEventListener('keydown', e => {
    if(wrapper.style.display === 'none' || wrapper.style.display === '') {
        buffer += e.key.toLowerCase();
        if(buffer.length > SECRET.length) buffer = buffer.slice(-SECRET.length);
        if(buffer === SECRET) init();
    }
});

function init() {
    const site = document.getElementById(SITE_ID);
    if(site) site.style.display='none';
    wrapper.style.display='flex';
    reset();
}

function reset() {
    applyTheme('mac');
    let sx = Math.floor((canvas.width/GRID)/2);
    let sy = Math.floor((canvas.height/GRID)/2);
    snake = [{x:sx,y:sy}, {x:sx-1,y:sy}, {x:sx-2,y:sy}];
    dx=1; dy=0; score=0; inputQueue=[]; particles=[]; endlessMode = false;
    placeFood(); running=true;
    
    goScreen.style.display='none'; winScreen.style.display='none'; bootScreen.style.display='none';
    gameWindow.classList.remove('glitching');
    if(matrixInt) clearInterval(matrixInt);
    body.style.background = "#dce4eb"; 

    updateUI();
    if(interval) clearInterval(interval);
    interval = setInterval(loop, SPEED);
}

function applyTheme(theme) {
    currentTheme = theme;
    if(theme==='mac') {
        body.className = 'theme-mac';
        canvasContainer.style.background = "#fff";
        guideText.style.display = 'block';
    } else {
        body.className = 'theme-linux';
        canvasContainer.style.background = "#000";
        guideText.style.display = 'none';
        body.style.background = "#050505";
    }
    updateUI();
}

function updateUI() {
    let pct = Math.min(100, Math.floor((score / WIN_SCORE) * 100));
    
    if(currentTheme === 'mac') {
        title.innerText = ` MacOS Update: Installing Freedom... ${pct}%`;
    } else {
        let suffix = endlessMode ? " (ENDLESS MODE)" : ` (Progress: ${pct}%)`;
        title.innerText = `root@kali:~${suffix}`;
        if(Math.random() > 0.8) termLog.innerText = ">_ " + linuxLogs[Math.floor(Math.random() * linuxLogs.length)];
        
        let progress = Math.max(0, (score - TRANSITION_SCORE) / (WIN_SCORE - TRANSITION_SCORE));
        let size = Math.floor(progress * 100); 
        
        // --- CORRECTION DU BUG GRADIENT ---
        // On force "circle at center" pour éviter l'effet barre
        body.style.background = `radial-gradient(circle at center, #050505 ${size}%, #dce4eb ${size + 30}%)`;
        body.style.backgroundAttachment = "fixed"; // Sécurité
    }
}

function runBootSequence() {
    running = false; clearInterval(interval); playSound('glitch');
    gameWindow.classList.add('glitching');
    setTimeout(() => {
        gameWindow.classList.remove('glitching');
        bootScreen.style.display = 'flex';
        const logs = ["[ OK ] Unmounting APFS Volume...", "[ OK ] Root access granted.", "Loading Linux Kernel...", "Starting FreedomOS...", "_"];
        let i = 0; bootScreen.innerHTML = "";
        let bInt = setInterval(() => {
            if(i < logs.length) {
                let p = document.createElement('div'); p.innerText = logs[i]; bootScreen.appendChild(p); i++;
            } else {
                clearInterval(bInt);
                setTimeout(() => {
                    bootScreen.style.display = 'none'; applyTheme('linux');
                    running = true; interval = setInterval(loop, SPEED);
                }, 800);
            }
        }, 300);
    }, 1000);
}

function spawnParticles(x, y) {
    for(let i=0; i<8; i++) {
        particles.push({x: x, y: y, vx: (Math.random()-0.5)*4, vy: (Math.random()-1)*4, life: 1.0, char: Math.random()>0.5?'1':'0'});
    }
}
function updateParticles() {
    ctx.fillStyle = "#0f0"; ctx.font = "12px monospace";
    for(let i=particles.length-1; i>=0; i--) {
        let p = particles[i]; p.x+=p.vx; p.y+=p.vy; p.vy+=0.2; p.life-=0.05;
        if(p.life<=0) particles.splice(i,1);
        else { ctx.globalAlpha=p.life; ctx.fillText(p.char, p.x, p.y); ctx.globalAlpha=1; }
    }
}

window.addEventListener('keydown', e => { highlightKey(e.key, true); handleInput(e.key, e.code); });
window.addEventListener('keyup', e => { highlightKey(e.key, false); });
window.simKey = function(keyName) { handleInput(keyName, ''); highlightKey(keyName, true); setTimeout(()=>highlightKey(keyName, false), 150); }

function handleInput(key, code) {
    if(winScreen.style.display === 'flex') {
        if(code === 'Space') location.reload(); 
        if(code === 'Enter') continueEndless();
        return;
    }
    if(goScreen.style.display === 'flex' && code === 'Space') reset();
    inputQueue.push(key);
}

function highlightKey(key, active) {
    let id=''; if(key==='ArrowUp')id='k-up'; if(key==='ArrowDown')id='k-down'; if(key==='ArrowLeft')id='k-left'; if(key==='ArrowRight')id='k-right';
    if(id) { const el=document.getElementById(id); if(active)el.classList.add('active-key'); else el.classList.remove('active-key'); }
}

function loop() {
    if(inputQueue.length) {
        let k = inputQueue.shift();
        if(k==='ArrowLeft' && dx!==1) {dx=-1; dy=0;} else if(k==='ArrowUp' && dy!==1) {dx=0; dy=-1;} else if(k==='ArrowRight' && dx!==-1) {dx=1; dy=0;} else if(k==='ArrowDown' && dy!==-1) {dx=0; dy=1;}
    }
    let head = {x:snake[0].x+dx, y:snake[0].y+dy};
    if(head.x<0 || head.x>=canvas.width/GRID || head.y<0 || head.y>=canvas.height/GRID || snake.some(p=>p.x===head.x && p.y===head.y)) return gameOver();
    snake.unshift(head);

    if(head.x===food.x && head.y===food.y) {
        score += 10; playSound('eat');
        if(currentTheme === 'linux') {
            spawnParticles(head.x*GRID, head.y*GRID);
            let intensity = (score - TRANSITION_SCORE) / (WIN_SCORE - TRANSITION_SCORE);
            let shakeClass = intensity > 0.7 ? 'shake-lvl-3' : (intensity > 0.3 ? 'shake-lvl-2' : 'shake-lvl-1');
            gameWindow.className='window '+shakeClass; setTimeout(()=>{gameWindow.className='window';}, 200);
        }
        updateUI();
        if(score === TRANSITION_SCORE && currentTheme === 'mac') runBootSequence();
        if(score >= WIN_SCORE && !endlessMode) return showWin(); 
        placeFood();
    } else { snake.pop(); }
    draw();
}

function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    let fx = food.x*GRID+GRID/2, fy = food.y*GRID+GRID/2;
    ctx.textAlign='center'; ctx.textBaseline='middle'; 
    if(currentTheme==='linux') {
        let s2 = GRID/2 - 2;
        ctx.fillStyle='#f35325'; ctx.fillRect(fx-s2-1, fy-s2-1, s2, s2);
        ctx.fillStyle='#81bc06'; ctx.fillRect(fx+1, fy-s2-1, s2, s2);
        ctx.fillStyle='#05a6f0'; ctx.fillRect(fx-s2-1, fy+1, s2, s2);
        ctx.fillStyle='#ffba08'; ctx.fillRect(fx+1, fy+1, s2, s2);
    } else { ctx.font='16px Arial'; ctx.fillText('🍎', fx, fy+2); }

    snake.forEach((p,i) => {
        let px = p.x*GRID+GRID/2, py = p.y*GRID+GRID/2;
        if(i===0) { ctx.font='20px Arial'; ctx.fillText(currentTheme==='mac'?'⚪':'🐧', px, py+2); }
        else { ctx.beginPath(); ctx.arc(px, py, GRID/2-2, 0, Math.PI*2); ctx.fillStyle = currentTheme==='mac'?'#bbb':'#0f0'; ctx.fill(); }
    });
    if (currentTheme === 'linux') updateParticles();
}

function placeFood() {
    let valid = false;
    while(!valid) { food = {x:Math.floor(Math.random()*(canvas.width/GRID)), y:Math.floor(Math.random()*(canvas.height/GRID))}; valid = !snake.some(p=>p.x===food.x && p.y===food.y); }
}

function gameOver() {
    running = false; clearInterval(interval); playSound('crash');
    goScreen.style.display='flex';
    if(currentTheme==='mac') goTitle.innerText = "L'application a quitté de manière imprévue"; else goTitle.innerText = "KERNEL PANIC";
}

function showWin() {
    running = false; clearInterval(interval); playSound('win');
    winScreen.style.display='flex';
    const cols = canvas.width/20; const drops = Array(Math.floor(cols)).fill(1);
    matrixInt = setInterval(() => {
        ctx.fillStyle = "rgba(0, 0, 0, 0.1)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#0f0"; ctx.font = "15px monospace";
        for(let i=0; i<drops.length; i++) {
            const text = String.fromCharCode(0x30A0 + Math.random()*96); ctx.fillText(text, i*20, drops[i]*20);
            if(drops[i]*20 > canvas.height && Math.random()>0.975) drops[i]=0; drops[i]++;
        }
    }, 50);
}

function continueEndless() {
    endlessMode = true; winScreen.style.display = 'none';
    if(matrixInt) clearInterval(matrixInt);
    running = true; interval = setInterval(loop, SPEED - 5);
    updateUI();
}