# ToDoリストアプリケーション

Next.js、TypeScript、Tailwind CSSで作成したシンプルなToDoリストアプリケーションです。

## 機能

- ✅ タスクの追加
- ✅ タスクの完了/未完了の切り替え
- ✅ タスクの削除
- ✅ 完了済みタスク数の表示
- ✅ レスポンシブデザイン

## 開発環境のセットアップ

### 必要な環境

- Node.js 18.x以上 (推奨: 20.9.0以上)
- npm

### インストール

依存関係は既にインストール済みです。もし再インストールが必要な場合:

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて確認できます。

### ビルド

```bash
npm run build
```

### 本番環境での起動

```bash
npm start
```

## 技術スタック

- **フレームワーク**: Next.js 16
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **UI**: React 19

## プロジェクト構造

```
todo-next/
├── app/
│   ├── globals.css      # グローバルスタイル
│   ├── layout.tsx       # ルートレイアウト
│   └── page.tsx         # メインページ（ToDoリスト）
├── node_modules/
├── public/
├── .eslintrc.json
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## 使い方

1. 入力フォームに新しいタスクを入力
2. 「追加」ボタンをクリックするか、Enterキーを押してタスクを追加
3. チェックボックスをクリックしてタスクの完了/未完了を切り替え
4. 「削除」ボタンでタスクを削除
