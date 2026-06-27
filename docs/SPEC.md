# 東海汽船 空席確認Webアプリ 簡易仕様書

## 目的

東海汽船の空席状況を、登録済みの監視条件ごとに一覧表示する個人用Webアプリです。予約操作や自動購入は行わず、公式公開空席照会の情報を閲覧用に整理します。

## 対象範囲

- 対象航路: 登録条件で指定した発地・着地
- 初期条件: 東京 → 大島、2026-08-07 から 2026-08-10
- 表示項目: 日付、船名、出発時刻、到着時刻、席種、空席状態、最終取得時刻
- 空席状態: `空席あり`, `残りわずか`, `満席`, `不明`
- 通知: 今回は未実装。`lib/notifications/notifier.ts` に拡張ポイントのみ用意

## 構成

- UI: Next.js App Router / TypeScript / Tailwind CSS
- DB: SQLite
- DBアクセス: `better-sqlite3`
- 取得層: `lib/tokaikisen/fetchAvailability.ts`
- 正規化層: `lib/tokaikisen/normalizeAvailability.ts`
- 条件管理: `lib/conditions/repository.ts`
- API: `GET /api/availability`

## データ保存

SQLite DB は既定で `./data/app.db` に作成されます。`DATABASE_PATH` 環境変数で変更できます。

主なテーブル:

- `conditions`: 監視条件
- `fetch_logs`: 取得履歴
- `notification_events`: 将来通知用イベント

## 取得仕様

登録済み条件の日付範囲を日単位に展開し、東海汽船公開空席照会APIへ `from`, `to`, `date` を渡して取得します。取得失敗時は画面を落とさず、条件単位でエラーを表示します。

## 注意事項

- 個人利用を前提とします。
- 認証機能はありません。
- 予約サイトへのログイン、自動予約、決済操作は行いません。
- 公式サイトへの負荷を避けるため、短時間に過度な再読み込みを行わない運用にします。
