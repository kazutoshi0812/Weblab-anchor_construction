# Iroha フォトギャラリー

## セットアップ

```bash
npm install
```

## 開発

### 方法1: VS Code拡張機能（推奨）

1. VS Code拡張機能「Live Sass Compiler」をインストール
2. VS Code右下の「Watch Sass」ボタンをクリック
3. `.scss`ファイルを保存すると自動でCSSがコンパイルされます

### 方法2: コマンドラインツール

#### 1回だけコンパイル
```bash
npm run build
```

#### ウォッチモード（自動コンパイル）
```bash
npm run watch
```

## ファイル構成

- `src/sass/` - SCSSファイル
- `src/css/` - コンパイルされたCSSファイル（自動生成）
