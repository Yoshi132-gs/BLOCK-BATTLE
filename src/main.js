import { Game } from './game.js';
import { firebaseReady } from './firebase.js';
import './style.css';

const root = document.querySelector('#game-root');
const startScreen = document.querySelector('#start-screen');
const startButton = document.querySelector('#start-button');
const hud = document.querySelector('#hud');
const resumeButton = document.querySelector('#resume-button');
const connectionStatus = document.querySelector('#connection-status');

const game = new Game(root);

connectionStatus.textContent = firebaseReady
  ? 'Firebase設定を読み込み済み'
  : 'Firebase未設定（ローカル動作中）';

function beginGame() {
  startScreen.hidden = true;
  hud.hidden = false;
  game.start();
  game.requestPointerLock();
}

startButton.addEventListener('click', beginGame);
resumeButton.addEventListener('click', () => game.requestPointerLock());

document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === game.renderer.domElement;
  resumeButton.hidden = locked || startScreen.hidden === false;
  if (!locked && startScreen.hidden && !hud.hidden) {
    resumeButton.hidden = false;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && startScreen.hidden) {
    resumeButton.hidden = false;
  }
});

window.addEventListener('beforeunload', () => game.dispose());
