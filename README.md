# Skill Atlas ｜ スキル図鑑

日本語で原理を読み、立体と光を動かして自分の作品に持ち帰るための図鑑です。全550件の登録情報と468件の操作教材を収録しています。

- [正式版を開く](https://skill-atlas-urchin4dx.pleasantcurl64.chatgpt.site)
- [第5工程の全教材・試験記録と改善候補](docs/stage5/README.md)
- [第3工程の実装・試験報告](docs/stage3/README.md)
- [現行の変更仕様](docs/design/stage3.md)
- [第2工程の設計資料](docs/design/README.md)
- [第1工程の調査票と出典一覧](docs/survey/README.md)

## 起動と検証

Node.js 24、npm、Python 3で確認。依存の復元には npm ci、開発用の起動には npm run dev を使用します。URL末尾に #V153 など登録した表現IDを付けると、その教材を最初に開けます。URL指定がないときはV059から始まります。

|コマンド|内容|
|---|---|
|npm test|CSVの件数・参照関係と、設定・自動変化・断面の検査|
|npm run build|データ検査と静的配布物の生成。dist をローカルのHTTPで扱う|
|npm run preview|直前のビルド結果をローカルで確認|
|npm run browser|ビルド後、Chromiumで編集・保存・読込・実演を検査|
|npm run performance|ビルド後、標準・軽量を計測し、WebGLの消失と復旧通知を試験|

ブラウザ検査はこの環境の /usr/bin/chromium を使用します。別の場所なら環境変数 CHROME を指定します。テスト用のサーバーはループバックに限定し、終了時に閉じます。結果画像は .test/ に保存します。

## データの扱い

- 調査版と設計表から scripts/catalog.py が public/data/ を再生成します。生成物は手で編集しません。先行指定は docs/design/lessons.csv と照合します。
- src/spec.js が初期値・操作範囲・説明・表示条件、src/state.js が検査と設定の受け渡し、src/app.js が操作と端末保存、src/viewer.js が描画の寿命を担当します。実演は src/lessons/ で分離しています。
- 保存先はブラウザの同じ配信元の localStorage です。別端末へは「コピー → 現在の設定をコピー」と「マイコレクション → 設定を読み込む」を使います。音声を再生する機能はありません。
- [ライセンス](public/licenses.txt) と [利用範囲](docs/stage3/sources.md) を参照してください。
