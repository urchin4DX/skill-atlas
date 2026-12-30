# 出典と変更範囲

[報告に戻る](README.md) ／ [配布時の権利表示](../../public/licenses.txt)

## 調査原本

[urchin4DX/game-production-skills の参照版](https://github.com/urchin4DX/game-production-skills/tree/cefd27c6b57d3d2ced83a9882031103e88ce2704) を読み取り専用で使用しました。個別の参照ファイル、原文の行、固定リンクは [第1工程CSV](../survey/expressions.csv) から取得します。今回の実演は選択した原理に合わせて本プロジェクト内で作成しています。

|教材|確認した原資料の要点|図鑑での変更・制限|
|---|---|---|
|V001|threejs-geometry の BoxGeometry|寸法と面の分割を独立操作。辺・法線・頂点を重ねる|
|V058・059|knowledge/geometry/10C/math.md 第06節と第05節|切断方向は固定。円の投影は極を外し、共通の管を向きと中心の違う複数の輪に再利用|
|V073|tools/shader-skills/glsl/raymarch.glsl|距離場を球の融合に限定し、歩数の着色と断面を追加|
|V155|dielectric-glass-optics.md の内部反射と分散|凸形状を25枚の境界平面で限定。直接交差で色ごとの差を近似。軽量では分散を省く|
|V153|threejs-materials の iridescence|同一の膜厚を使う。照明は自作の環境データと光源で構成|
|V273|gpu-culled-flower-field.md の区画単位の可視判定|WebGL2の区画別インスタンスと、頂点による風の変形。計算シェーダーと間接描画は使わない|
|V282|tools/shader-skills/glsl/water.glsl の二偏光の反射比、水の光学資料|屈折先の床、吸収、空、波源一つを合成。海洋計算や複雑な水中視点は含まない|
|V317|weather-volume-and-reconstruction.md の高度帯と照明|標準四層の考え方を二層に縮小。密度と短い光路で雲内の影を近似|
|V360|procedural-vfx-system.md の粒子寿命と絵の再利用|初速と寿命から位置を求める加算合成。連続的な小規模発生に変更|
|V385|simulated-cloth-system.md の把持点と移動面|CPUの固定格子、距離制約、カメラからの交差とドラッグ平面。自己衝突なし|
|V377|threejs-animation のモーフの重み|球と目標形の対応点を生成し、重みで混合。実行中の骨格アニメーションは不要|

## ライブラリ・素材

- [Three.js r180](https://github.com/mrdoob/three.js/tree/r180) と同梱の OrbitControls、VertexNormalsHelper、BufferGeometryUtils を使用。MIT。パッケージ原本の変更なし。依存の版は package-lock.json に固定。原資料の他版との互換性は今回の範囲で確認。
- [Lucide 0.468.0](https://github.com/lucide-icons/lucide/tree/0.468.0) をアイコンに使用。ISC、Feather由来の部分はMIT。定義からサイズや線幅を調整して表示。ライブラリの原本に変更なし。
- 技術資料に関係する CloudAI-X、Scott Sun、gokayfem のMIT通知も同梱。資料中の別配布デモ、GPL対象の実装、画像、モデル、音源は取り込んでいません。既存ゲームの素材やソースは使用していません。
- 形状、環境光の画像データ、色、ノイズは手続き生成。public/thumbs のWebPは実演画面から作成した軽量見本で、動的な現在値のプレビューとは異なります。フォントは端末既存のものを利用。
- 開発・検査に Vite 7.3.1（MIT）、Playwright 1.56.1（Apache-2.0）、Prettier 3.6.2（MIT）を使用。いずれも本体を改変していません。公開前に、依存の版と権利表示、出典リンクを公開可能な範囲か再確認してください。
