# 08　模様・生成規則・錯視

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

26件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v193"></a>

## V193　市松模様

Filtered checker　**A　GLSL関数**

区画の偶奇で色を交互に替え、遠方で平均化する。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　升目幅・縮尺
- **見せ方**　画素の覆う範囲
- **応用**　奥行き比較
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/pattern.glsl L13`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/pattern.glsl#L13)

<a id="v194"></a>

## V194　格子線

Grid　**A　GLSL関数**

一定間隔の境界を細線にして面の向きを見せる。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　間隔・線幅
- **見せ方**　格子の一単位
- **応用**　仮想の床
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/pattern.glsl L22`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/pattern.glsl#L22)

<a id="v195"></a>

## V195　縞模様

Stripes　**A　GLSL関数**

一方向の周期で帯を作り細い所をなじませる。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　周期・幅
- **見せ方**　横断する濃度
- **応用**　走査光
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/pattern.glsl L33`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/pattern.glsl#L33)

<a id="v196"></a>

## V196　六角網

Hex grid　**A　GLSL関数**

最寄りの六角区画を求めて蜂の巣状に並べる。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　大きさ・目地
- **見せ方**　区画中心を表示
- **応用**　装甲面
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/pattern.glsl L44`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/pattern.glsl#L44)

<a id="v197"></a>

## V197　円弧の迷路

Truchet tiling　**A　GLSL関数**

区画内の弧の向きを変え隣とつながる道を作る。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　区画数・向き
- **見せ方**　境界と端点
- **応用**　配管模様
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/pattern.glsl L72`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/pattern.glsl#L72)

<a id="v198"></a>

## V198　周期的な色帯

Cosine palette　**A　GLSL関数**

赤緑青の波のずれで連続的に色を巡らせる。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　周期・位相
- **見せ方**　三色の波
- **応用**　鉱物の層
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/color.glsl L70`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/color.glsl#L70)

<a id="v199"></a>

## V199　知覚に沿う色移り

Perceptual blend　**A　GLSL関数**

見た目の差に合わせた色座標で二色の間をたどる。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　端色・混合率
- **見せ方**　通常の混色と並べる
- **応用**　空の色変化
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/color.glsl L55`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/color.glsl#L55)

<a id="v200"></a>

## V200　記号の立体化

Symbol extrusion　**B　新規実装**

星、月、心形など平面の距離に奥行き制限を加える。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　輪郭・深さ
- **見せ方**　平面と側面
- **応用**　立体バッジ
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L103`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L103)

<a id="v201"></a>

## V201　輪郭から広がる帯

Jump flood distance　**B　新規実装**

近い輪郭点の情報を広い間隔から順に伝え距離を求める。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　探索段・帯幅
- **見せ方**　各段の担当領域
- **応用**　光る縁
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf2d.glsl L277`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf2d.glsl#L277)

<a id="v202"></a>

## V202　曲面の点格子

Surface dots　**A　コード・設定例**

面の位置から丸い点を計算し、斜めで縮む点を平均色へ近づける。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　点径・間隔
- **見せ方**　面座標と画面を並置
- **応用**　走査中の模型
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S42 曲面に固定する点の格子](skills.md#s42)
- **根拠**　[`knowledge/procedural-art/project-surface-dot-grids.md L23`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/project-surface-dot-grids.md#L23)

<a id="v203"></a>

## V203　平面に追従する楕円

Projected dots　**B　新規実装**

四隅を追って点の二方向の広がりを画面へ写す。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　四隅・半径
- **見せ方**　楕円の長短軸
- **応用**　動く窓のマーク
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続・四隅の座標と射影変換
- **Android**　四隅のずれが画面の端で大きくならないか確認
- **スキル**　[S42 曲面に固定する点の格子](skills.md#s42)
- **根拠**　[`knowledge/procedural-art/project-surface-dot-grids.md L12`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/project-surface-dot-grids.md#L12)

<a id="v204"></a>

## V204　万華鏡

Kaleidoscope　**B　新規実装**

視線の角度を扇の中へ折り返し鏡対称を並べる。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　対称数・回転
- **見せ方**　一扇を着色
- **応用**　模様のトンネル
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L7)

<a id="v205"></a>

## V205　結晶対称の遷移

Symmetry crossfade　**B　新規実装**

二通りの整数対称を別に描き、混合して継ぎ目を保つ。

- **構成**　基準の模様・繰り返し座標・画素の範囲
- **変える値**　二つの次数・比率
- **見せ方**　二層を分離
- **応用**　床の結晶化
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　高密度画面でも遠景に縞が出ないか、縮小しながら比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L7)

<a id="v206"></a>

## V206　虹帯の位相移動

Spectral phase drift　**B　新規実装**

固定した経路と強度を使い初期位相との差だけを動かす。

- **構成**　原図・位置の変換・再生時の倍率
- **変える値**　位相・速度
- **見せ方**　原画との差分
- **応用**　動く壁面
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　記録画像の容量と中心の細線のちらつきを比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L31`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L31)

<a id="v207"></a>

## V207　対称線の変位

Symmetric line warp　**B　新規実装**

固定線画を複数の回転対称の波でゆがめる。

- **構成**　原図・位置の変換・再生時の倍率
- **変える値**　対称次数・振幅
- **見せ方**　変位前の格子
- **応用**　反転や螺旋への変化
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　記録画像の容量と中心の細線のちらつきを比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L32`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L32)

<a id="v208"></a>

## V208　中心密度を保つ模様

Variable-density pattern　**B　新規実装**

中央を細かく外周を粗く記録して表示時に戻す。

- **構成**　原図・位置の変換・再生時の倍率
- **変える値**　中心径・密度比
- **見せ方**　記録格子と復元像
- **応用**　細線の装飾。未採否
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　記録画像の容量と中心の細線のちらつきを比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L32`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L32)

<a id="v209"></a>

## V209　紙の彫線

Paper engraving　**B　新規実装**

粒、周期的な厚み、刻線を別の色成分に入れ反復する。

- **構成**　原図・位置の変換・再生時の倍率
- **変える値**　粒度・反復数
- **見せ方**　三成分を分離
- **応用**　立体本の表紙
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　記録画像の容量と中心の細線のちらつきを比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L33`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L33)

<a id="v210"></a>

## V210　距離画像の曼荼羅

Distance mandala　**B　新規実装**

図案の線までの距離を記録し、中心と周囲で逆向きに倍率を変える。

- **構成**　線までの距離画像・中心・衛星模様
- **変える値**　線幅・倍率・周期
- **見せ方**　距離を濃淡化
- **応用**　床の脈動。未採否
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　記録画像の容量と中心の細線のちらつきを比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L35`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L35)

<a id="v211"></a>

## V211　波で明滅する粒子

Phase interference　**C　組合せ案**

格子の各粒が持つ波の山と谷を足し、強い節と空白を作る。

- **構成**　元の図形や粒・配置規則・色
- **変える値**　周波数比・距離
- **見せ方**　位相を色分け
- **応用**　空間の曼荼羅
- **環境**　Three.js・反復配置または粒の更新
- **Android**　同じ乱数の種で縦横を切り替え、点の密度と線幅を比較
- **スキル**　[S01 生成規則で描くアート](skills.md#s01)、[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`knowledge/procedural-art/algorithmic-art.md L11`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/algorithmic-art.md#L11)

<a id="v212"></a>

## V212　力で曲がる粒子

Vector field trails　**C　組合せ案**

引力や反発を足して粒を運び、速度で軌跡の色を変える。

- **構成**　元の図形や粒・配置規則・色
- **変える値**　強さ・寿命
- **見せ方**　矢印を重ねる
- **応用**　磁力の可視化
- **環境**　Three.js・反復配置または粒の更新
- **Android**　同じ乱数の種で縦横を切り替え、点の密度と線幅を比較
- **スキル**　[S01 生成規則で描くアート](skills.md#s01)、[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`knowledge/procedural-art/algorithmic-art.md L19`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/algorithmic-art.md#L19)

<a id="v213"></a>

## V213　結晶の詰め合わせ

Relaxed packing　**C　組合せ案**

点同士を押し広げて隙間を整え、粒の大きさを変える。

- **構成**　元の図形や粒・配置規則・色
- **変える値**　種・反復数
- **見せ方**　初期点と移動線
- **応用**　球面の細胞
- **環境**　Three.js・反復配置または粒の更新
- **Android**　同じ乱数の種で縦横を切り替え、点の密度と線幅を比較
- **スキル**　[S01 生成規則で描くアート](skills.md#s01)、[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`knowledge/procedural-art/algorithmic-art.md L25`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/algorithmic-art.md#L25)

<a id="v214"></a>

## V214　同形の色違い群

Seeded variants　**C　組合せ案**

形と色を別の乱数列で決め、並びを保って色だけ替える。

- **構成**　元の図形や粒・配置規則・色
- **変える値**　形の種・色の種
- **見せ方**　個体番号で比較
- **応用**　鉱石の標本
- **環境**　Three.js・頂点と面の生成
- **Android**　同じ乱数の種で縦横を切り替え、点の密度と線幅を比較
- **スキル**　[S27 再現できる生成アート](skills.md#s27)、[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`knowledge/procedural-art/genart.md L55`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/genart.md#L55)

<a id="v215"></a>

## V215　一筆の立体線

Continuous stroke tube　**C　組合せ案**

つながる線の接線をそろえ、奥行きを与えて管を通す。

- **構成**　元の図形や粒・配置規則・色
- **変える値**　線径・高低差
- **見せ方**　交差を横から確認
- **応用**　線の彫刻
- **環境**　Three.js・頂点と面の生成
- **Android**　同じ乱数の種で縦横を切り替え、点の密度と線幅を比較
- **スキル**　[S36 一筆の輪郭線](skills.md#s36)、[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/illustration-one-line/SKILL.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/illustration-one-line/SKILL.md#L7)

<a id="v216"></a>

## V216　回転紋章の浮き彫り

Emblem relief　**C　組合せ案**

一つの原図を円周に複製し厚みを与える。

- **構成**　元の図形や粒・配置規則・色
- **変える値**　複製数・段高
- **見せ方**　原図一片を分離
- **応用**　盾の装飾
- **環境**　Three.js・頂点と面の生成
- **Android**　同じ乱数の種で縦横を切り替え、点の密度と線幅を比較
- **スキル**　[S38 放射状の紋章](skills.md#s38)、[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/illustration-vintage-emblem/SKILL.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/illustration-vintage-emblem/SKILL.md#L7)

<a id="v217"></a>

## V217　粒状の塗り面

Gouache surface　**C　組合せ案**

粒の層を輪郭と独立させて立体に貼る。

- **構成**　元の図形や粒・配置規則・色
- **変える値**　粒径・透明度
- **見せ方**　粒の有無を比較
- **応用**　絵本風の模型
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　同じ乱数の種で縦横を切り替え、点の密度と線幅を比較
- **スキル**　[S31 粒のある不透明水彩](skills.md#s31)、[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/illustration-grainy-gouache/SKILL.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/illustration-grainy-gouache/SKILL.md#L7)

<a id="v218"></a>

## V218　限定色の立体図

Spot-color model　**C　組合せ案**

部品の面を大きな色の塊に分け一部だけ色相を変える。

- **構成**　元の図形や粒・配置規則・色
- **変える値**　強調色・対象面
- **見せ方**　部品ごとの色面
- **応用**　分解手順の案内
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　同じ乱数の種で縦横を切り替え、点の密度と線幅を比較
- **スキル**　[S30 太い輪郭と色面](skills.md#s30)、[S37 限定色の強調図](skills.md#s37)、[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/illustration-bold-pop/SKILL.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/illustration-bold-pop/SKILL.md#L7)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
