import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Vite の .env.local から読み込む Firebase Web アプリ設定。
// Firebase Web API key はクライアント用の公開設定値です。
// Admin SDK の秘密鍵やサービスアカウント鍵は絶対にここへ置かないでください。
const databaseURL = import.meta.env.VITE_FIREBASE_DATABASE_URL?.trim();

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  ...(databaseURL ? { databaseURL } : {})
};

const requiredConfig = [
  firebaseConfig.apiKey,
  firebaseConfig.authDomain,
  firebaseConfig.projectId,
  firebaseConfig.appId
];

export const firebaseReady = requiredConfig.every(
  (value) => typeof value === 'string' && value.length > 0 && !value.startsWith('YOUR_')
);

export const app = firebaseReady
  ? (getApps().length > 0 ? getApp() : initializeApp(firebaseConfig))
  : null;

// Authentication は Firebase コンソールで「メール/パスワード」を有効にすると利用できます。
export const auth = app ? getAuth(app) : null;

// Cloud Firestore は databaseURL を必要としません。
export const db = app ? getFirestore(app) : null;

// Realtime Database はコンソールに表示される databaseURL がある場合だけ初期化します。
export const realtimeDb = app && databaseURL ? getDatabase(app, databaseURL) : null;

export const storage = app ? getStorage(app) : null;

// Analytics はブラウザ環境で利用可能な場合だけ初期化します。
export const analyticsPromise = app
  ? isSupported()
      .then((supported) => (supported ? getAnalytics(app) : null))
      .catch(() => null)
  : Promise.resolve(null);
