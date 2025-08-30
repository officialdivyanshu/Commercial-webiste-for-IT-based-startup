// Create a scene, camera, and renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ 
    canvas: document.getElementById('spaceBackground'),
    alpha: true,
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);

// Create realistic stars
const starCount = 5000;
const starsGeometry = new THREE.BufferGeometry();
const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.15,
    transparent: true,
    sizeAttenuation: true
});

const positions = new Float32Array(starCount * 3);
const colors = new Float32Array(starCount * 3);
const sizes = new Float32Array(starCount);

for (let i = 0; i < starCount; i++) {
    // Positions
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 2000;
    positions[i3 + 1] = (Math.random() - 0.5) * 2000;
    positions[i3 + 2] = (Math.random() - 0.5) * 2000;
    
    // Colors (varying shades of blue/white)
    const colorIntensity = 0.5 + Math.random() * 0.5;
    colors[i3] = colorIntensity;
    colors[i3 + 1] = colorIntensity;
    colors[i3 + 2] = 0.8 + Math.random() * 0.2;
    
    // Sizes
    sizes[i] = 0.1 + Math.random() * 0.9;
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
starsGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

camera.position.z = 1000;

// Animation function
function animate() {
    requestAnimationFrame(animate);
    
    // Smooth rotation
    stars.rotation.x += 0.0005;
    stars.rotation.y += 0.001;
    stars.rotation.z += 0.00025;
    
    renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
