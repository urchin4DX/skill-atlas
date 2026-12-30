
# スキル図鑑・第5工程

[Androidで正式版を開く](https://skill-atlas-urchin4dx.pleasantcurl64.chatgpt.site) 。本人のアカウントで利用する専用の Sites。新規作成時の GitHub は 2c89f8eab66f1d55d471b2e1066610191d7cdb94、保存版は appgver_d96a243e5f4881919fea89f7f58ca32a。以降は同じプロジェクト appgprj_6b351477c04481918f738d17916de778 で更新する。

## 登録と検査

- 正本は docs/design/lessons.csv と docs/survey。教材番号は追加せず、P 指定を除いて完成確認回の順に配信。解説を含め 550 件・18分類・537組を毎回ビルド時に照合する。追加候補は対象外。
- 初期表示は先行版の軽量索引と追加教材の ID・題名のみ。初めて追加教材または図鑑を開くと解説索引を取得し、描画コードは制作回ごとの共有モジュールを遅延取得する。見本画像は WebP で遅延読込。表示するシーンは一つ。数値スライダーは範囲内の相対位置。実験時の指の軌跡は保存対象外。
- npm test で全公開教材のプリセット・乱数設定・保存往復・関連資料、npm run build で本番生成。初回は THUMBS=1 WAVE=W1 npm run browser などで当該回の見本を実描画から作り再ビルド。WAVE=W1 npm run browser で初期描画、値変更、構造、解説、設定出力、代表例の保存再読込・技術情報と指示文を確認。npm run browser は先行教材の回帰試験。Cloud の Chromium / SwiftShader。実機性能の保証や全パラメータの視覚検収は含まない。
- Three.js r180、Lucide は public/licenses.txt に記載。形状・見本は実行時生成。調査票に記載したスキルの技術資料を参照し、既存のバージョンで動くよう実装。外部モデルや写真の再配布なし。
- GitHub main との SHA 一致、ビルドと専用 Sites 保存用 dist の差分なし、保存版の本番反映成功を順に確認。初回12件だけが Android 実機確認済み。Cloud プレビューと正式サイトの端末内保存域は異なるため、移行には設定 JSON を使う。
