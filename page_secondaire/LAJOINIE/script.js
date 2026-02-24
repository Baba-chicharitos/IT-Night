let proprietaryProgress = 0;
let proprietaryRunning = false;
let proprietaryStage = 0; // 0: Démarrage, 1: Licence, 2: Freemium, 3: Obsolescence, 4: Tracking, 5: Fin
let progressInterval = 300; // Intervalle de progression initial (ms)
let cost = 0.00;
let intervalId = null;
let proprietaryOutcome = {}; // Stocke le résultat du chemin privateur

// Coûts et progression
const COST_LICENCE = 4.99;
const COST_FREEMIUM = 19.99;

// Points d'arrêt de progression
const STOP_POINTS = {
    LICENSE: 20,
    FREEMIUM: 45,
    OBSOLESCENCE: 70,
    TRACKING: 85,
    FAILURE: 99
};

// Éléments du DOM
const proprietaryBar = document.getElementById('proprietaryBar');
const freeBar = document.getElementById('freeBar');
const proprietaryStatus = document.getElementById('proprietaryStatus');
const freeStatus = document.getElementById('freeStatus');
const costMonitor = document.getElementById('costMonitor').querySelector('span');
const startButton = document.getElementById('startButton');

const licensePopup = document.getElementById('licensePopup');
const freemiumPopup = document.getElementById('freemiumPopup');
const obsolescencePopup = document.getElementById('obsolescencePopup');
const trackingPopup = document.getElementById('trackingPopup');

function startComparison() {
    // 1. Initialisation
    resetComparison();
    startButton.disabled = true;
    proprietaryRunning = true;
    
    // 2. Lancement UNIQUEMENT du chemin privateur
    startProprietaryPath();
}


function startProprietaryPath() {
    proprietaryStatus.textContent = "Démarrage du logiciel (0%)";
    proprietaryProgress = 0;
    proprietaryStage = 1; // Démarre à l'étape 1: Licence
    progressInterval = 300;
    
    // Lancement du cycle de progression
    intervalId = setInterval(updateProprietaryProgress, progressInterval);
}

function updateProprietaryProgress() {
    if (!proprietaryRunning) return;

    // --- Points d'arrêt des pop-ups ---
    if (proprietaryStage === 1 && proprietaryProgress >= STOP_POINTS.LICENSE) {
        pauseProgression(licensePopup, "❌ BLOQUÉ : Licence et Conditions d'Utilisation.");
        return;
    }
    if (proprietaryStage === 2 && proprietaryProgress >= STOP_POINTS.FREEMIUM) {
        pauseProgression(freemiumPopup, "❌ BLOQUÉ : Mise à Niveau PRO requise.");
        return;
    }
    if (proprietaryStage === 3 && proprietaryProgress >= STOP_POINTS.OBSOLESCENCE) {
        pauseProgression(obsolescencePopup, "❌ BLOQUÉ : Vérification de la compatibilité matérielle.");
        return;
    }
    if (proprietaryStage === 4 && proprietaryProgress >= STOP_POINTS.TRACKING) {
        pauseProgression(trackingPopup, "❌ BLOQUÉ : Collecte de Données Personnelles.");
        return;
    }

    // Progression par défaut
    proprietaryProgress += 2;
    proprietaryBar.style.width = proprietaryProgress + '%';
    
    // Échec Final (99.9%)
    if (proprietaryProgress >= STOP_POINTS.FAILURE) {
        handleProprietaryFailure("Erreur 99.9%. Échec de la connexion au serveur propriétaire. Tâche non complétée.");
        return;
    }
}

function pauseProgression(popupElement, message) {
    clearInterval(intervalId);
    proprietaryStatus.textContent = message;
    popupElement.classList.remove('hidden');
}

function updateProgressionSpeed(multiplier) {
    // Augmente l'intervalle, donc ralentit la progression
    progressInterval += multiplier * 100; 
    
    clearInterval(intervalId);
    intervalId = setInterval(updateProprietaryProgress, progressInterval);
    proprietaryStatus.textContent += ` (Vitesse: ${progressInterval}ms)`;
}




function continueProprietary(stage, accepted) {
    // Stage 1: Licence
    if (stage === 'license') {
        hidePopup(licensePopup);
        if (accepted) {
            cost += COST_LICENCE;
            costMonitor.textContent = cost.toFixed(2) + ' €';
            proprietaryStage = 2;
            proprietaryStatus.textContent = "Licence acceptée. Reprise du téléchargement...";
            updateProgressionSpeed(0);
        } else {
            handleProprietaryFailure("Refus de payer l'abonnement requis. Tâche simple non complétée.");
        }
        return;
    }

    // Stage 2: Freemium
    if (stage === 'freemium') {
        hidePopup(freemiumPopup);
        if (accepted) {
            cost += COST_FREEMIUM;
            costMonitor.textContent = cost.toFixed(2) + ' €';
            proprietaryStatus.textContent = "Mise à niveau payée. Reprise de l'installation des fonctionnalités PRO...";
            updateProgressionSpeed(1); // Première petite pénalité de vitesse
        } else {
            proprietaryStatus.textContent = "Fonctionnalités limitées. Reprise de l'installation, mais lente...";
            updateProgressionSpeed(3); // Grosse pénalité de vitesse
        }
        proprietaryStage = 3;
        return;
    }

    // Stage 3: Obsolescence
    if (stage === 'obsolescence') {
        hidePopup(obsolescencePopup);
        if (accepted) {
            proprietaryStage = 4;
            proprietaryStatus.textContent = "Matériel compatible. Reprise de l'installation...";
            updateProgressionSpeed(0);
        } else {
            handleProprietaryFailure("Matériel jugé obsolète par le logiciel. Tâche simple non complétée.");
        }
        return;
    }
    
    // Stage 4: Tracking
    if (stage === 'tracking') {
        hidePopup(trackingPopup);
        proprietaryStage = 5;
        if (accepted) {
            proprietaryStatus.textContent = "Données acceptées (pour l'amélioration, bien sûr). Finalisation en cours...";
            updateProgressionSpeed(0);
        } else {
            proprietaryStatus.textContent = "Données refusées. Le logiciel doit forcer l'analyse de compatibilité. (Ralentissement)";
            updateProgressionSpeed(1); // Pénalité pour le refus de données
        }
        return;
    }
}

function hidePopup(popupElement) {
    popupElement.classList.add('hidden');
}

// NOUVELLE FONCTION : Gère la fin (échec) du chemin privateur
function handleProprietaryFailure(message) {
    clearInterval(intervalId);
    proprietaryRunning = false;
    
    // 1. Affichage de l'échec et du coût
    document.getElementById('failSound').play().catch(e => console.error("Audio Error:", e));
    proprietaryStatus.textContent = "❌ ÉCHEC FINAL : " + message;
    
    // 2. Stockage de l'issue pour le résultat final
    proprietaryOutcome.message = message;
    proprietaryOutcome.cost = cost;
    
    // 3. Pause et lancement de l'alternative (Libre)
    setTimeout(() => {
        freeStatus.textContent = "🚀 Lancement de l'alternative simple et efficace (Logiciel Libre)...";
        startFreePath();
    }, 2000); // 2 secondes de pause pour la frustration
}




function startFreePath() {
    
    // Le logiciel libre est simple et rapide, il termine en 1 seconde.
    setTimeout(() => {
        freeBar.style.width = '100%';
        freeStatus.textContent = "✅ TÂCHE COMPLÉTÉE (100%) - Temps: 1.00s";
        document.getElementById('successSound').play().catch(e => console.error("Audio Error:", e));
        
        // La tâche libre a réussi
        handleFreeSuccess("Le Logiciel Libre a complété la tâche simple en 1 seconde, sans frais, sans vérifications inutiles, ni pistage.");
    }, 1000); 
}

// NOUVELLE FONCTION : Gère le succès du chemin libre et l'affichage final
function handleFreeSuccess(freeMessage) {
    // Le chemin libre est toujours un succès (d'où le true)
    updateFinalResult(true, freeMessage);
}




function updateFinalResult(success, freeMessage) {
    const resultArea = document.getElementById('finalResult');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    
    // S'assurer que tous les popups sont masqués
    licensePopup.classList.add('hidden');
    freemiumPopup.classList.add('hidden');
    obsolescencePopup.classList.add('hidden');
    trackingPopup.classList.add('hidden');
    
    resultArea.classList.remove('hidden');
    
    // Le résultat final est toujours un succès POUR LA DÉMO (le libre a gagné)
    resultArea.style.backgroundColor = '#4CAF50';
    resultTitle.textContent = "🎉 Tâche Complétée ! Victoire du Logiciel Libre !";
    resultMessage.innerHTML = freeMessage + `<br><br>Le chemin Privateur a échoué (Cause: ${proprietaryOutcome.message}) et vous a coûté ${proprietaryOutcome.cost.toFixed(2)} € pour un processus non terminé.`;

    startButton.disabled = false;
}


function resetComparison() {
    // Réinitialisation de tous les éléments
    clearInterval(intervalId);
    proprietaryRunning = false;
    
    proprietaryProgress = 0;
    proprietaryStage = 0;
    progressInterval = 300;
    cost = 0.00;
    proprietaryOutcome = {}; // Réinitialisation de l'objet d'issue
    
    proprietaryBar.style.width = '0%';
    freeBar.style.width = '0%';
    costMonitor.textContent = '0.00 €';

    proprietaryStatus.textContent = "En attente...";
    freeStatus.textContent = "Prêt à l'action immédiate.";
    
    document.getElementById('finalResult').classList.add('hidden');
    licensePopup.classList.add('hidden');
    freemiumPopup.classList.add('hidden');
    obsolescencePopup.classList.add('hidden');
    trackingPopup.classList.add('hidden');
    
    startButton.disabled = false;
}