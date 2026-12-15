import * as THREE from 'three';

export class Player {
  constructor(camera) {
    this.camera = camera;
    this.keys = new Set();
    this.yaw = 0;
    this.pitch = 0;
    this.velocityY = 0;
    this.onGround = true;
    this.eyeHeight = 1.7;
    this.sensitivity = 0.0022;

    this.onKeyDown = (event) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code)) {
        event.preventDefault();
      }
      this.keys.add(event.code);
    };
    this.onKeyUp = (event) => this.keys.delete(event.code);
    this.onMouseMove = (event) => {
      if (document.pointerLockElement !== document.querySelector('canvas')) return;
      this.yaw -= event.movementX * this.sensitivity;
      this.pitch -= event.movementY * this.sensitivity;
      this.pitch = THREE.MathUtils.clamp(this.pitch, -1.48, 1.48);
      this.camera.rotation.order = 'YXZ';
      this.camera.rotation.y = this.yaw;
      this.camera.rotation.x = this.pitch;
    };

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    document.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('blur', () => this.keys.clear());
  }

  update(delta) {
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const movement = new THREE.Vector3();

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) movement.add(forward);
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) movement.sub(forward);
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) movement.add(right);
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) movement.sub(right);

    if (movement.lengthSq() > 0) movement.normalize();
    const speed = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') ? 9 : 5.2;
    this.camera.position.addScaledVector(movement, speed * delta);

    if (this.keys.has('Space') && this.onGround) {
      this.velocityY = 8.2;
      this.onGround = false;
    }

    this.velocityY -= 22 * delta;
    this.camera.position.y += this.velocityY * delta;

    if (this.camera.position.y <= this.eyeHeight) {
      this.camera.position.y = this.eyeHeight;
      this.velocityY = 0;
      this.onGround = true;
    }

    // ワールドの外へ出ないようにする
    this.camera.position.x = THREE.MathUtils.clamp(this.camera.position.x, -39, 39);
    this.camera.position.z = THREE.MathUtils.clamp(this.camera.position.z, -39, 39);
  }

  dispose() {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    document.removeEventListener('mousemove', this.onMouseMove);
  }
}
