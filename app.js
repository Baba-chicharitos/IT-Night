const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

const loader = new THREE.GLTFLoader();


loader.load(
    'src/scene.gltf', 
    function (gltf) {
        const model = gltf.scene;
        scene.add(model);
        console.log('Modèle chargé avec succès', model);
    },
    function (progress) {
        console.log('Chargement du modèle: ' + (progress.loaded / progress.total * 100) + '%');
    },
    function (error) {
        console.error('Erreur lors du chargement du modèle :', error);
    }
);

camera.position.z = 10;

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
