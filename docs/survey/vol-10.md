# 10　ノイズ・地形・岩と地表

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

25件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v232"></a>

## V232　値の揺らぎ

Value noise　**A　GLSL関数**

格子点の乱数を滑らかにつないで斑点を作る。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　間隔・種に相当する位置ずれ
- **見せ方**　格子点と濃淡
- **応用**　石の色
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L36`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L36)

<a id="v233"></a>

## V233　勾配の揺らぎ

Gradient noise　**A　GLSL関数**

格子の各点に傾きを配り波打つ濃淡を作る。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　尺度・方向
- **見せ方**　勾配を矢印に
- **応用**　雲の下地
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L82`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L82)

<a id="v234"></a>

## V234　三角格子の揺らぎ

Simplex noise　**A　GLSL関数**

三角形などに分けた領域から連続した濃淡を作る。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　周波数・振幅
- **見せ方**　格子の向き
- **応用**　有機的なうねり
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L117`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L117)

<a id="v235"></a>

## V235　多重の起伏

Fractal noise　**A　GLSL関数**

大小の揺らぎを振幅を下げながら重ねる。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　段数・減衰
- **見せ方**　周波数ごとの層
- **応用**　山脈
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L189`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L189)

<a id="v236"></a>

## V236　尾根状の山

Ridged noise　**A　GLSL関数**

波の折り返しを尖った稜に変える。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　周波数・段数
- **見せ方**　断面の山頂
- **応用**　岩峰
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L295`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L295)

<a id="v237"></a>

## V237　丸い膨らみ

Billow noise　**A　GLSL関数**

揺らぎの絶対値を重ね、谷の間をふくらませる。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　尺度・振幅
- **見せ方**　上下反転を比較
- **応用**　積雲
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L346`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L346)

<a id="v238"></a>

## V238　浸食風の斜面

Eroded noise　**A　GLSL関数**

傾きに応じて細部の強さを変え、なめらかな斜面を残す。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　細部量・段数
- **見せ方**　勾配と細部の分布
- **応用**　山肌
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L276`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L276)

<a id="v239"></a>

## V239　座標のゆがみ

Domain warp　**A　GLSL関数**

別の波で模様を読む位置をずらし、筋を曲げる。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　ずれ量・波長
- **見せ方**　元の格子を曲げる
- **応用**　大理石
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L384`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L384)

<a id="v240"></a>

## V240　渦を巻く流れ

Curl field　**A　GLSL関数**

変化の向きから回り込む流れを求める。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　尺度・位置
- **見せ方**　流れの矢印
- **応用**　煙の移動
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L394`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L394)

<a id="v241"></a>

## V241　細胞分割

Voronoi cells　**A　GLSL関数**

最寄りの種ごとに領域を分ける。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　種の間隔・ずれ
- **見せ方**　種と境界線
- **応用**　結晶の粒
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L416`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L416)

<a id="v242"></a>

## V242　細胞境界の割れ目

Cell borders　**A　GLSL関数**

隣の領域との境目に近い部分だけ線にする。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　幅・密度
- **見せ方**　距離の等高線
- **応用**　干上がった土
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L436`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L436)

<a id="v243"></a>

## V243　丸まる細胞

Soft Voronoi　**A　GLSL関数**

複数の近い種を混ぜ尖った谷をなだらかにする。

- **構成**　基準格子・地点の値・補間や合成
- **変える値**　混合幅・間隔
- **見せ方**　通常の分割と比較
- **応用**　有機的な皮膜
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高周波の明滅、乱数の精度差、重ねる段数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/noise.glsl L463`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/noise.glsl#L463)

<a id="v244"></a>

## V244　山地の階層

Landform hierarchy　**B　新規実装**

大きな山塊の上に谷や小岩を異なる尺度で置く。

- **構成**　標高・傾斜・地表の材質
- **変える値**　起伏・細部密度
- **見せ方**　高さ帯ごとに分離
- **応用**　遠近の連続
- **環境**　Three.js・頂点と面の生成
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S79 地形・岩・遠景](skills.md#s79)
- **根拠**　[`knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md L37`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md#L37)

<a id="v245"></a>

## V245　地層の帯

Strata　**B　新規実装**

傾いた高さごとに岩の色と削れ方を替える。

- **構成**　標高・傾斜・地表の材質
- **変える値**　層厚・傾斜
- **見せ方**　崖の断面
- **応用**　峡谷
- **環境**　Three.js・頂点と面の生成
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S79 地形・岩・遠景](skills.md#s79)
- **根拠**　[`knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md L52`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md#L52)

<a id="v246"></a>

## V246　浸食の筋

Erosion channels　**B　新規実装**

斜面に沿った谷筋で高さを削る。

- **構成**　標高・傾斜・地表の材質
- **変える値**　谷幅・深さ
- **見せ方**　流路と標高
- **応用**　雨後の斜面
- **環境**　Three.js・頂点と面の生成
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S79 地形・岩・遠景](skills.md#s79)
- **根拠**　[`knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md L52`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md#L52)

<a id="v247"></a>

## V247　転石と崖

Rock clusters　**B　新規実装**

岩種別の割れ面や大きさで塊を組み、根元を地面に沈める。

- **構成**　標高・傾斜・地表の材質
- **変える値**　割れ角・埋没率
- **見せ方**　接地断面
- **応用**　崖下の岩場
- **環境**　Three.js・頂点と面の生成
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S79 地形・岩・遠景](skills.md#s79)
- **根拠**　[`knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md L27`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md#L27)

<a id="v248"></a>

## V248　地形に沿う基礎

Terrain foundations　**B　新規実装**

建物の足元で地面との段差を吸収する。

- **構成**　標高・傾斜・地表の材質
- **変える値**　基礎高・斜度
- **見せ方**　地面を半透明化
- **応用**　山腹の集落
- **環境**　Three.js・頂点と面の生成
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S79 地形・岩・遠景](skills.md#s79)
- **根拠**　[`knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md L99`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/terrain-rock-and-ground-contact.md#L99)

<a id="v249"></a>

## V249　多層の遠山

Distant layers　**B　新規実装**

見かけの大きさで遠景の層を切り替え、地平線をふさぐ。

- **構成**　標高・傾斜・地表の材質
- **変える値**　距離・切替幅
- **見せ方**　距離帯で色分け
- **応用**　空気遠近法
- **環境**　Three.js・頂点と面の生成
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S79 地形・岩・遠景](skills.md#s79)
- **根拠**　[`knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/distance-layers-and-far-landscapes.md L35`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-terrain-and-landscapes/references/distance-layers-and-far-landscapes.md#L35)

<a id="v250"></a>

## V250　土の盛り上がり

Soil mounds　**B　新規実装**

地面の高低と粒の色や粗さを同じ分布でそろえる。

- **構成**　標高・傾斜・地表の材質
- **変える値**　塊の径・高さ
- **見せ方**　高さと色を分離
- **応用**　道端
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/hybrid-soil-moss-surface.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/hybrid-soil-moss-surface.md#L1)

<a id="v251"></a>

## V251　苔の付着

Moss cover　**B　新規実装**

地面と物体で生えやすさを求め、色と厚さに反映する。

- **構成**　標高・傾斜・地表の材質
- **変える値**　被覆率・厚さ
- **見せ方**　苔だけ表示
- **応用**　古い石段
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/hybrid-soil-moss-surface.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/hybrid-soil-moss-surface.md#L1)

<a id="v252"></a>

## V252　湿り気でつながる谷

Wet valley　**C　組合せ案**

低さと湿り気の分布を共有し、土色と植生を連動させる。

- **構成**　標高・傾斜・地表の材質
- **変える値**　水位・湿潤幅
- **見せ方**　二つの分布を並べる
- **応用**　川岸の季節差
- **環境**　Three.js・頂点と面の生成
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S67 位置ごとの分布と流れ](skills.md#s67)、[S79 地形・岩・遠景](skills.md#s79)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-fields/references/field-stack-recipes.md L122`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-fields/references/field-stack-recipes.md#L122)

<a id="v253"></a>

## V253　小区画の曲面地形

Polynomial patches　**B　新規実装**

格子の値を滑らかな曲線で結び区画をまたぐ起伏を作る。

- **構成**　標高・傾斜・地表の材質
- **変える値**　格子幅・高さ
- **見せ方**　区画の境界線
- **応用**　丘陵
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/references/formula-code-couples-sdf.md L259`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/formula-code-couples-sdf.md#L259)

<a id="v254"></a>

## V254　高さをたどる地表

Heightfield tracing　**B　新規実装**

視線の高さと地面の高さを比べながら交点まで進む。

- **構成**　標高・傾斜・地表の材質
- **変える値**　歩幅・探索距離
- **見せ方**　側面の交点
- **応用**　広い谷
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/references/formula-code-couples-terrain.md L215`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/formula-code-couples-terrain.md#L215)

<a id="v255"></a>

## V255　地形自身の影

Terrain self-shadow　**B　新規実装**

地表から光の方向へ高さを比べ、別の山が遮る斜面を暗くする。

- **構成**　標高・傾斜・地表の材質
- **変える値**　光角・探索範囲
- **見せ方**　山を横から表示
- **応用**　夕方の谷
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/references/formula-cookbook.md L210`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/formula-cookbook.md#L210)

<a id="v256"></a>

## V256　傾きと標高で変わる地面

Terrain blending　**B　新規実装**

傾斜と標高の値を混合比にして三種の材質をつなぐ。

- **構成**　標高・傾斜・地表の材質
- **変える値**　標高帯・勾配
- **見せ方**　混合比を三色に
- **応用**　岩と草と雪
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　地平線の継ぎ目と細部の切替時に生じる一瞬の停止を測る
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/references/formula-code-couples-terrain.md L399`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/formula-code-couples-terrain.md#L399)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
