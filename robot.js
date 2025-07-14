// Create container for robot
const robotContainer = document.createElement('div');
robotContainer.id = 'robot-container';
robotContainer.style.position = 'fixed';
robotContainer.style.bottom = '80px';
robotContainer.style.right = '20px';
robotContainer.style.width = '200px';
robotContainer.style.height = '200px';
robotContainer.style.zIndex = '1000';
robotContainer.style.cursor = 'pointer';
robotContainer.style.border = '2px solid red'; // Temporary for debugging
document.body.appendChild(robotContainer);

// Initialize Three.js scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 200 / 200, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(200, 200);
robotContainer.appendChild(renderer.domElement);

// Create a simple robot
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const robot = new THREE.Mesh(geometry, material);
scene.add(robot);

camera.position.z = 5;

// Animation
function animate() {
    requestAnimationFrame(animate);
    robot.rotation.x += 0.01;
    robot.rotation.y += 0.01;
    renderer.render(scene, camera);
}
animate();

// Click event to open chatbot
robotContainer.addEventListener('click', () => {
    // Open chatbot
    document.getElementById('chatbot-modal').style.display = 'block';
});
