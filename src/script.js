import * as THREE from 'three'
import gsap from 'gsap';
import GUI from 'lil-gui';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * Debug
 */

const gui = new GUI();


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
// Materials 

const materialSphere = new THREE.MeshMatcapMaterial();
materialSphere.matcap = new THREE.TextureLoader().load('/textures/matcaps/1.png');
// materialSphere.colorSpace = THREE.SRGBColorSpace;

// Mesh Lambert Material: reacts to light, but without specular highlights (shiny spots)
const materialLambert = new THREE.MeshLambertMaterial();


// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

const piontLight = new THREE.PointLight(0xffffff, 30);
piontLight.x = 2;
piontLight.y = 3;
piontLight.z = 4;
scene.add(piontLight);

/**
 * Object
 */

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 16, 16),
  materialLambert
)

scene.add(sphere);

sphere.position.y = 2;
sphere.position.x = 4;

const group = new THREE.Group();
scene.add(group);

group.scale.y = 2;
group.rotation.y = 0.7;
group.position.y = 1;
group.position.x = 2.5;

// Texture
const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load('/door.jpg');

// texture.rotation = Math.PI / 4;
// texture.center.x = 0.5;
// texture.center.y = 0.5;

texture.colorSpace = THREE.SRGBColorSpace;

const cube1 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ map: texture })
);
group.add(cube1);

// const cube2 = new THREE.Mesh(
//     new THREE.BoxGeometry(1, 1, 1),
//     new THREE.MeshBasicMaterial({ color: 'blue' })
// );
const cube2Settings = {
    color: '#0000FF'
};
const cube2 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    [
        createLetterMaterial('U', '#0000FF'), // right
        createLetterMaterial('E', '#0000FF'), // left
        new THREE.MeshBasicMaterial({ color: '#0000FF' }), // top
        new THREE.MeshBasicMaterial({ color: '#0000FF' }), // bottom
        createLetterMaterial('C', '#0000FF'), // front
        createLetterMaterial('B', '#0000FF')  // back
    ]
);

group.add(cube2);

cube2.position.x = 2;

gui.add(cube2.position, 'y').min(-3).max(3).step(0.01).name('cube2 y position');
gui.add(cube2, 'visible').name('cube2 visible');
gui.addColor(cube2Settings, 'color')
    .name('cube2 color')
    .onChange((selectedColor) => {
        cube2.material[2].color.set(selectedColor);
        cube2.material[3].color.set(selectedColor);

        cube2.material[0] = createLetterMaterial('U', selectedColor);
        cube2.material[1] = createLetterMaterial('E', selectedColor);
        cube2.material[4] = createLetterMaterial('C', selectedColor);
        cube2.material[5] = createLetterMaterial('B', selectedColor);
    });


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
    width: window.innerWidth,
    height: window.innerHeight
}

const cursor = {
    x: 0,
    y: 0,
}

window.addEventListener('mousemove', (event) => 
  {
    cursor.x = event.clientX / sizes.width - 0.5;
    cursor.y = - (event.clientY / sizes.height - 0.5);

    console.log(cursor.x, cursor.y);
  });

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3;
camera.position.y = 3;
camera.position.x = 3;
scene.add(camera)

window.addEventListener('resize', () => {
  //update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  
  //update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

window.addEventListener('dblclick', () => {
  if (!document.fullscreenElement) {
    canvas.requestFullscreen();
  } else {
    document.exitFullscreen();
  }

});



/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.copy(group.position);
controls.update();

// const clock = new THREE.Timer();

gsap.to(cube3.rotation, { y: 2 * Math.PI, duration: 5, delay: 3,  repeat: -1 });

const tick = () => {

  // const elapsedTime = clock.getElapsedTime();
 
  // console.log(deltaTime);
  // cube2.rotation.y += 0.05;
  // cube1.rotation.y += 0.01;
  // cube3.rotation.y += 0.003;

  // Move camera on mouse move

  // camera.position.x = cursor.x * 10;
  // camera.position.y = cursor.y * 10;

  // camera.lookAt(group.position);

  // Full rotation of the camera around the mesh
  /*
    We can go even further by doing a full rotation of the camera around the mesh by using Math.sin(...) and Math.cos(...).

    sin and cos, when combined and used with the same angle, enable us to place things on a circle. To do a full rotation, that angle must have an amplitude of 2 times π (called "pi"). Just so you know, a full rotation is called a "tau" but we don't have access to this value in JavaScript and we have to use π instead.

    You can access an approximation of π in native JavaScript using Math.PI.

    To increase the radius of that circle, you can simply multiply the result of Math.sin(...) and Math.cos(...)
  */

    // const angle = cursor.x * Math.PI * 2;
    // const radius = 5;

    // camera.position.x = group.position.x + Math.sin(angle) * radius;
    // camera.position.z = group.position.z + Math.cos(angle) * radius;
    // camera.position.y = group.position.y + cursor.y * 3;
    // camera.lookAt(group.position);


    /////////

    controls.update();

  renderer.render(scene, camera)

  window.requestAnimationFrame(tick);
}

tick();
