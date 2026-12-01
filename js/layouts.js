import * as THREE from 'three';
import { CONFIG } from './config.js';

function centre(index, size) {
  return index - (size - 1) / 2;
}

export function tableLayout(count) {
  const { columns, cellWidth, cellHeight } = CONFIG.LAYOUT.table;
  const rows = Math.ceil(count / columns);
  const targets = [];

  for (let i = 0; i < count; i++) {
    const column = i % columns;
    const row = Math.floor(i / columns);

    const target = new THREE.Object3D();
    target.position.x = centre(column, columns) * cellWidth;
    target.position.y = -centre(row, rows) * cellHeight;
    targets.push(target);
  }

  return targets;
}

export function sphereLayout(count) {
  const { radius, turnStep, rise } = CONFIG.LAYOUT.helix;
  const targets = [];
  const vector = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    const phi = Math.acos(-1 + (2 * i) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;

    const target = new THREE.Object3D();
    target.position.setFromSphericalCoords(radius, phi, theta);

    vector.copy(target.position).multiplyScalar(2);
    target.lookAt(vector);

    targets.push(target);
  }

  return targets;
}

export function helixLayout(count) {
  const { radius, turnStep, rise } = CONFIG.LAYOUT.helix;
  const targets = [];
  const vector = new THREE.Vector3();
  const perStrand = Math.ceil(count / 2);

  for (let i = 0; i < count; i++) {
    const strand = i % 2;
    const step = Math.floor(i / 2);

    const theta = step * turnStep + strand * Math.PI;
    const y = -centre(step, perStrand) * rise;

    const target = new THREE.Object3D();
    target.position.setFromCylindricalCoords(radius, theta, y);

    vector.set(target.position.x * 2, target.position.y, target.position.z * 2);
    target.lookAt(vector);

    targets.push(target);
  }

  return targets;
}

export function gridLayout(count) {
  const { x: across, y: down, spacing } = CONFIG.LAYOUT.grid;
  const perLayer = across * down;              
  const layers = Math.ceil(count / perLayer);  
  const targets = [];

  for (let i = 0; i < count; i++) {
    const x = i % across;
    const y = Math.floor(i / across) % down;
    const z = Math.floor(i / perLayer);

    const target = new THREE.Object3D();
    target.position.x = centre(x, across) * spacing;
    target.position.y = -centre(y, down) * spacing;
    target.position.z = -centre(z, layers) * spacing;
    targets.push(target);
  }

  return targets;
}