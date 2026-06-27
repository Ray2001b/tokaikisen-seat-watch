# 東海汽船 空席確認Webアプリ

東海汽船の公開空席照会情報を、自分用の監視条件に絞って一覧表示するWebアプリです。予約操作や自動購入は行いません。

## 初期条件

- 東京 → 大島
- 2026-08-07 から 2026-08-10
- 船種は全て

初回起動時に SQLite の `conditions` テーブルへ上記条件を自動登録します。

## Getting Started

WSL の `/home/ray/codex/tokaikisen-seat-watch` で実行します。

```bash
nvm use
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## Scripts

- `npm run dev`: 開発サーバー起動
- `npm run build`: 本番ビルド
- `npm run lint`: ESLint
- `npm test`: Vitest

## Configuration

`.env.example` を参考に環境変数を設定できます。

- `DATABASE_PATH`: SQLite DB の保存先
- `TOKAIKISEN_API_BASE_URL`: 空席照会APIのベースURL

## 仕様書

簡易仕様は `docs/SPEC.md` を参照してください。

## 注意

公式サイトへの負荷を避けるため、短時間に過度な再読み込みをしない運用を前提にしています。
