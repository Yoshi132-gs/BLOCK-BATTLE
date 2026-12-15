# BLOCK-BATTLE

ブロック風の3Dオンラインアクションゲーム。現在はブラウザで動く3DプロトタイプとFirebaseの初期設定ファイルを用意した段階です。

## 必要なもの

- Node.js 20.19 以上（または 22.12 以上）
- npm
- Firebase プロジェクト（Firebase連携を使う場合）

## ローカルで起動

```bash
npm install
npm run dev
```

表示されたローカルURLをブラウザで開きます。ビルド確認は `npm run build` です。

## 操作

- WASD：移動
- マウス：視点移動
- Space：ジャンプ
- Shift：ダッシュ
- Esc：マウス操作を解除

「ゲーム開始」を押してから画面をクリックするとマウス視点操作が有効になります。

## Firebase の準備

1. Firebase コンソールで Web アプリを登録します。
2. Authentication、Cloud Firestore、Realtime Database、必要なら Storage を有効化します。
3. `.env.example` を `.env.local` にコピーし、Firebase Web アプリの設定値を入力します。
4. Firebase CLI を使う場合は `.firebaserc.example` を `.firebaserc` にコピーして、プロジェクトIDを設定します。
5. ルールを確認してからデプロイします。

```bash
npm install
npx firebase-tools login
npx firebase-tools use YOUR_FIREBASE_PROJECT_ID
npx firebase-tools deploy --only firestore:rules,database,storage
```

Firebase のルールは初期状態で厳しめにしてあります。プロフィールの一部だけを公開し、個人設定は本人だけが読める構成です。戦績・ランキング・試合結果・ルーム状態などの重要データはクライアントから書き込めず、後で Cloud Functions 等の信頼できるサーバー処理から更新する設計です。

## 専用ID（@username）ログインについて

Firebase Authentication の標準メール/パスワード認証に `@username` をそのままログインIDとして渡す方式ではありません。専用IDログインを追加するときは、IDの一意性確認と認証情報の照合をサーバー側の Cloud Functions で行い、パスワードを Firestore に保存しない設計にします。このスターターにはまだログイン画面・アカウント作成処理は含めていません。

## 現在の範囲

- Three.js の3Dワールド
- 一人称カメラ、基本移動、ジャンプ、ダッシュ
- Firebase SDK の初期化用モジュール
- Firestore / Realtime Database / Storage の初期セキュリティルール

オンライン対戦、フレンド、チャット、アカウント、試合管理は次の実装段階です。
