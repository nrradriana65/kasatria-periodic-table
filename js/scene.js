import * as THREE from 'three';
import { CSS3DRenderer, CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js';
import { createTile } from './tile.js';
import TWEEN from 'three/addons/libs/tween.module.js';
import { tableLayout } from './layouts.js';
import { TrackballControls } from 'three/addons/controls/TrackballControls.js';

export function createScene(container, people) {
  // The camera: 40° view, placed 3000 in front of the centre
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1, 10000);
  camera.position.z = 3000;

  // The stage
  const scene = new THREE.Scene();

  // One 3D object per person, placed at a random spot
  const objects = people.map((person) => {
    const object = new CSS3DObject(createTile(person));
    object.position.x = Math.random() * 4000 - 2000;
    object.position.y = Math.random() * 4000 - 2000;
    object.position.z = Math.random() * 4000 - 2000;
    scene.add(object);
    return object;
  });

    // The renderer draws the stage into the page
    const renderer = new CSS3DRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);
    // Draw the scene once
    function render() {
        renderer.render(scene, camera);
    }

    const controls = new TrackballControls(camera, renderer.domElement);
    controls.minDistance = 500;
    controls.maxDistance = 6000;

    // Keep the picture correct when the window changes size
    function onResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener('resize', onResize);


    // Move every card from where it is now to its target
    function transform(targets, duration) {
        TWEEN.removeAll();

        objects.forEach((object, i) => {
        const target = targets[i];
        const time = Math.random() * duration + duration;

        new TWEEN.Tween(object.position)
            .to({ x: target.position.x, y: target.position.y, z: target.position.z }, time)
            .easing(TWEEN.Easing.Exponential.InOut)
            .start();

        new TWEEN.Tween(object.rotation)
            .to({ x: target.rotation.x, y: target.rotation.y, z: target.rotation.z }, time)
            .easing(TWEEN.Easing.Exponential.InOut)
            .start();
        });
    }

    // Runs about 60 times per second, forever
    function animate() {
        requestAnimationFrame(animate);
        TWEEN.update();
        controls.update();
        render();
    }

    animate();
    transform(tableLayout(objects.length), 2000);

    function destroy() {
        cancelAnimationFrame(frameId);
        TWEEN.removeAll();
        window.removeEventListener('resize', onResize);
        controls.dispose();
        container.replaceChildren();
    }

  return { transform, destroy };

}