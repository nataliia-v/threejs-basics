import * as THREE from 'three'
import gsap from 'gsap';

function createLetterMaterial(displayedText, backgroundColor, textColor = 'white') {
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 256;
    textureCanvas.height = 256;

    const textureContext = textureCanvas.getContext('2d');

    textureContext.fillStyle = backgroundColor;
    textureContext.fillRect(0, 0, textureCanvas.width, textureCanvas.height);

    textureContext.fillStyle = textColor;
    textureContext.font = 'bold 160px Arial';
    textureContext.textAlign = 'center';
    textureContext.textBaseline = 'middle';
    textureContext.fillText(displayedText, textureCanvas.width / 2, textureCanvas.height / 2);

    const texture = new THREE.CanvasTexture(textureCanvas);

    return new THREE.MeshBasicMaterial({ map: texture });
}

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Object
 */

const group = new THREE.Group();
scene.add(group);

group.scale.y = 2;
group.rotation.y = 1;
group.position.y = 0;

const cube1 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0xff0000 })
);
group.add(cube1);

// const cube2 = new THREE.Mesh(
//     new THREE.BoxGeometry(1, 1, 1),
//     new THREE.MeshBasicMaterial({ color: 'blue' })
// );
const cube2 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    [
        createLetterMaterial('U', 'blue'), // right
        createLetterMaterial('E', 'blue'), // left
        new THREE.MeshBasicMaterial({ color: 'blue' }), // top
        new THREE.MeshBasicMaterial({ color: 'blue' }), // bottom
        createLetterMaterial('C', 'blue'), // front
        createLetterMaterial('B', 'blue')  // back
    ]
);
group.add(cube2);

cube2.position.x = 2;


// const cube3 = new THREE.Mesh(
//     new THREE.BoxGeometry(1, 1, 1),
//     new THREE.MeshBasicMaterial({ color: 'green' })
// );
const cube3 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    [
        createLetterMaterial('U', 'green'), // right
        createLetterMaterial('E', 'green'), // left
        new THREE.MeshBasicMaterial({ color: 'green' }), // top
        new THREE.MeshBasicMaterial({ color: 'green' }), // bottom
        createLetterMaterial('C', 'green'), // front
        createLetterMaterial('B', 'green')  // back
    ]
);


group.add(cube3);

cube3.position.x = -2;

// Axes helper
const axesHelper = new THREE.AxesHelper();
scene.add(axesHelper);

/**
 * Sizes
 */
const sizes = {
    width: 800,
    height: 600
}

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 4
// camera.position.y = 1;
// camera.position.x = 1;
scene.add(camera)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

// const clock = new THREE.Timer();

gsap.to(cube3.rotation, { y: 2 * Math.PI, duration: 5, delay: 3,  repeat: -1 });

const tick = () => {

  // const elapsedTime = clock.getElapsedTime();
 
  // console.log(deltaTime);
  // cube2.rotation.y += 0.05;
  // cube1.rotation.y += 0.01;
  // cube3.rotation.y += 0.003;

  renderer.render(scene, camera)

  window.requestAnimationFrame(tick);
}

tick();
