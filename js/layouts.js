import * as THREE from 'three';

export function tableLayout(count) {
  const targets = [];

  for (let i = 0; i < count; i++) {
    const column = i % 20;
    const row = Math.floor(i / 20);

    const target = new THREE.Object3D();
    target.position.x = (column - 9.5) * 140;
    target.position.y = -(row - 4.5) * 180;

    targets.push(target);
  }

  return targets;
}

export function sphereLayout(count) {
  const targets = [];
  const vector = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    const phi = Math.acos(-1 + (2 * i) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;

    const target = new THREE.Object3D();
    target.position.setFromSphericalCoords(900, phi, theta);

    vector.copy(target.position).multiplyScalar(2);
    target.lookAt(vector);

    targets.push(target);
  }

  return targets;
}

export function helixLayout(count) {
  const targets = [];
  const vector = new THREE.Vector3();
  const perStrand = Math.ceil(count / 2);  // 100 cards on each strand

  for (let i = 0; i < count; i++) {
    const strand = i % 2;              // 0 = strand A, 1 = strand B
    const step = Math.floor(i / 2);    // position along its strand: 0 to 99

    const theta = step * 0.15 + strand * Math.PI;
    const y = -(step - (perStrand - 1) / 2) * 18;

    const target = new THREE.Object3D();
    target.position.setFromCylindricalCoords(1000, theta, y);

    vector.set(target.position.x * 2, target.position.y, target.position.z * 2);
    target.lookAt(vector);

    targets.push(target);
  }

  return targets;
}

export function gridLayout(count) {
  const targets = [];

  for (let i = 0; i < count; i++) {
    const x = i % 5;                      // 0 to 4: across
    const y = Math.floor(i / 5) % 4;      // 0 to 3: down
    const z = Math.floor(i / 20);         // 0 to 9: layer (depth)

    const target = new THREE.Object3D();
    target.position.x = (x - 2) * 300;
    target.position.y = -(y - 1.5) * 300;
    target.position.z = -(z - 4.5) * 300;

    targets.push(target);
  }

  return targets;
}