# BLOCK-BATTLE

ブロック風の3Dオンラインアクションゲーム。現在はブラウザで動く3DプロトタイプとFirebaseの初期設定ファイルを用意した段階です。

## 必要なもの

- Node.js 20.19 以上（または 22.12 以上）
- npm
- Firebase プロジェクト

## ローカルで起動

```bash
cp .env.example .env.local
cp .firebaserc.example .firebaserc
npm install
```

`.env.example` を `.env.local` に、`.firebaserc.example` を `.firebaserc` にコピーしてから開発サーバーを起動します。

```bash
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

## Firebase の接続

Firebase Web SDK は Vite/npm のモジュラーAPIで読み込みます。Firebase コンソールの `<script type="module">` サンプルと同じWebアプリ設定を使いますが、このプロジェクトにその script タグを重ねて追加する必要はありません。

1. Firebase コンソールで Web アプリを登録します。
2. Authentication の「メール/パスワード」を有効にします。
3. Cloud Firestore を作成します。
4. `.env.example` を `.env.local` にコピーします。Webアプリの設定値は入力済みです。
5. Realtime Database も作成した場合だけ、Firebase コンソールの Realtime Database 画面に表示されるURLを `VITE_FIREBASE_DATABASE_URL` に入力します。

Authentication、Firestore、Storage は `src/firebase.js` から利用できます。Realtime Database は databaseURL が設定されたときだけ初期化されます。Analytics は対応ブラウザの場合に初期化されます。

Firebase のWeb APIキーはクライアントで使う公開設定値です。データ保護はAPIキーを隠すことではなく、Firebase Security Rules と App Check、APIキー制限で行います。Admin SDK の秘密鍵・サービスアカウント鍵は絶対にブラウザやGitHubへ置かないでください。

## Firebase ルールのデプロイ

Firebase CLI を使う場合は、`.firebaserc.example` を `.firebaserc` にコピーし、プロジェクトIDを確認します。

```bash
npx firebase-tools login
npx firebase-tools use yoshi132-sc2
npx firebase-tools deploy --only firestore:rules
```

Realtime Database も作成済みなら、Realtime Database のURLを `.env.local` に入力したうえで次を実行します。

```bash
npx firebase-tools deploy --only database
```

Storage を利用開始した後は、必要に応じて次を実行します。

```bash
npx firebase-tools deploy --only storage
```

**注意：** GitHubに置いたルールファイルは、デプロイするまでFirebase側には反映されません。コンソール側で現在のルールを確認してからデプロイしてください。初期ルールでは戦績・ランキング・試合結果・フレンド一覧・試合状態の書き込みをクライアントに許可していません。これらは後で Cloud Functions などの信頼できるサーバー処理から更新します。

## 専用ID（@username）ログインについて

Firebase Authentication の標準メール/パスワード認証に `@username` をそのままログインIDとして渡す方式ではありません。専用IDログインを追加するときは、IDの一意性確認と認証情報の照合をサーバー側の Cloud Functions で行い、パスワードを Firestore に保存しない設計にします。このスターターにはまだログイン画面・アカウント作成処理は含まれていません。

## 現在の範囲

- Three.js の3Dワールド
- 一人称カメラ、基本移動、ジャンプ、ダッシュ
- Firebase Authentication / Firestore / Realtime Database / Storage の初期化モジュール
- Firestore / Realtime Database / Storage の初期セキュリティルール

オンライン対戦、フレンド、チャット、アカウント、試合管理は次の実装段階です。
