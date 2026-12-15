import * as THREE from 'three';
import { Player } from './player.js';

export class Game {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#9cc9e8');
    this.scene.fog = new THREE.Fog('#9cc9e8', 42, 105);

    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      180
    );
    this.camera.position.set(0, 1.7, 10);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.prepend(this.renderer.domElement);

    this.clock = new THREE.Clock();
    this.player = new Player(this.camera);
    this.running = false;
    this.frameId = 0;

    this.createLights();
    this.createWorld();
    this.onResize = this.onResize.bind(this);
    window.addEventListener('resize', this.onResize);
  }

  createLights() {
    const ambient = new THREE.HemisphereLight('#e8f5ff', '#526344', 2.1);
    this.scene.add(ambient);

    const sun = new THREE.DirectionalLight('#fff2d1', 2.4);
    sun.position.set(-18, 30, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -45;
    sun.shadow.camera.right = 45;
    sun.shadow.camera.top = 45;
    sun.shadow.camera.bottom = -45;
    this.scene.add(sun);
  }

  createWorld() {
    const ground = new THREE.Mesh(
      new THREE.BoxGeometry(84, 1, 84),
      new THREE.MeshStandardMaterial({ color: '#6d9b58', roughness: 1 })
    );
    ground.position.set(0, -0.55, 0);
    ground.receiveShadow = true;
    this.scene.add(ground);

    const grid = new THREE.GridHelper(84, 42, '#527b49', '#789a68');
    grid.position.y = -0.04;
    this.scene.add(grid);

    const addBlock = (x, y, z, width, height, depth, color) => {
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        new THREE.MeshStandardMaterial({ color, roughness: 0.92 })
      );
      block.position.set(x, y, z);
      block.castShadow = true;
      block.receiveShadow = true;
      this.scene.add(block);
      return block;
    };

    // 中央の小さなブロック拠点
    addBlock(0, 1.5, -12, 10, 3, 2, '#bd8956');
    addBlock(-4, 2.5, -12, 2, 2, 2, '#d4aa72');
    addBlock(4, 2.5, -12, 2, 2, 2, '#d4aa72');
    addBlock(0, 3.2, -12, 3, 0.8, 2.4, '#8b6545');

    // 色の違うブロック建築
    addBlock(-12, 1, -7, 4, 2, 4, '#d7b65d');
    addBlock(-12, 3, -7, 2, 2, 2, '#c98d48');
    addBlock(13, 1.5, -4, 3, 3, 3, '#c96d64');
    addBlock(13, 3.5, -4, 2, 1, 2, '#e59a79');
    addBlock(-8, 0.75, 8, 5, 1.5, 3, '#769cc4');
    addBlock(9, 0.75, 9, 5, 1.5, 3, '#8b78b5');

    // 周辺の樹木風オブジェクト
    const treePositions = [
      [-19, -16], [-23, 2], [-17, 19], [18, -18], [23, 5], [19, 20],
      [-5, -24], [7, -25], [-25, -8], [26, -10]
    ];
    for (const [x, z] of treePositions) {
      addBlock(x, 1.3, z, 1.1, 2.6, 1.1, '#76533b');
      addBlock(x, 3.2, z, 3.2, 2.4, 3.2, '#4f884e');
      addBlock(x, 4.5, z, 2.2, 1.2, 2.2, '#67a85c');
    }

    // 遠景の目印
    for (let i = 0; i < 12; i += 1) {
      const x = (i - 6) * 5.5;
      addBlock(x, 2.5, -37, 4, 5, 2, i % 2 === 0 ? '#8296a8' : '#9da9b1');
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.clock.start();
    this.animate();
  }

  animate = () => {
    if (!this.running) return;
    const delta = Math.min(this.clock.getDelta(), 0.05);
    this.player.update(delta);
    this.renderer.render(this.scene, this.camera);
    this.frameId = requestAnimationFrame(this.animate);
  };

  requestPointerLock() {
    this.renderer.domElement.requestPointerLock?.();
  }

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  dispose() {
    this.running = false;
    cancelAnimationFrame(this.frameId);
    this.player.dispose();
    window.removeEventListener('resize', this.onResize);
    this.renderer.dispose();
  }
}
