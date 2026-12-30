# 14　惑星・天体と曲がる光

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

17件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v339"></a>

## V339　球面の大陸

Spherical continents　**B　新規実装**

変形前の球の方向から海と陸を決め、境界をつなぐ。

- **構成**　球面方向・地形や帯・高度
- **変える値**　海面高・大陸尺度
- **見せ方**　球の方向を色分け
- **応用**　世界地図
- **環境**　Three.js・頂点と面の生成
- **Android**　遠距離での座標精度と極付近の縞、接近時の切替を確認
- **スキル**　[S70 惑星と球面地形](skills.md#s70)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md L23`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md#L23)

<a id="v340"></a>

## V340　惑星のクレーター

Impact crater　**B　新規実装**

円形の窪みと外側の盛り上がりを球面に重ねる。

- **構成**　球面方向・地形や帯・高度
- **変える値**　径・深さ・密度
- **見せ方**　中心断面
- **応用**　月面
- **環境**　Three.js・頂点と面の生成
- **Android**　遠距離での座標精度と極付近の縞、接近時の切替を確認
- **スキル**　[S70 惑星と球面地形](skills.md#s70)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md L70`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md#L70)

<a id="v341"></a>

## V341　気候帯

Biome bands　**B　新規実装**

緯度、高度、水分から色や植生を変える。

- **構成**　球面方向・地形や帯・高度
- **変える値**　温度・湿度
- **見せ方**　要因別の地図
- **応用**　極冠と森林
- **環境**　Three.js・頂点と面の生成
- **Android**　遠距離での座標精度と極付近の縞、接近時の切替を確認
- **スキル**　[S70 惑星と球面地形](skills.md#s70)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md L236`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md#L236)

<a id="v342"></a>

## V342　巨大惑星の縞

Gas giant bands　**B　新規実装**

緯度帯の色を接線方向へゆがめる。

- **構成**　球面方向・地形や帯・高度
- **変える値**　帯幅・乱れ
- **見せ方**　元の緯線
- **応用**　ガス惑星
- **環境**　Three.js・頂点と面の生成
- **Android**　遠距離での座標精度と極付近の縞、接近時の切替を確認
- **スキル**　[S70 惑星と球面地形](skills.md#s70)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md L379`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md#L379)

<a id="v343"></a>

## V343　氷巨大惑星の雲の流れ

Ice giant　**B　新規実装**

緯度ごとに雲の流れをずらし、大気の霞と縁の暗さを重ねる。

- **構成**　球面方向・地形や帯・高度
- **変える値**　彩度・帯の強さ
- **見せ方**　大気と地色を分離
- **応用**　外惑星
- **環境**　Three.js・頂点と面の生成
- **Android**　遠距離での座標精度と極付近の縞、接近時の切替を確認
- **スキル**　[S70 惑星と球面地形](skills.md#s70)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md L399`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md#L399)

<a id="v344"></a>

## V344　軌道から地表へ

Planetary LOD　**B　新規実装**

投影サイズや高度で分割と細かな起伏を切り替える。

- **構成**　球面方向・地形や帯・高度
- **変える値**　観測高度・許容誤差
- **見せ方**　格子の細かさを着色
- **応用**　降下映像
- **環境**　Three.js・頂点と面の生成
- **Android**　遠距離での座標精度と極付近の縞、接近時の切替を確認
- **スキル**　[S70 惑星と球面地形](skills.md#s70)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md L93`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-planets/references/planet-field-and-atmosphere-systems.md#L93)

<a id="v345"></a>

## V345　密度を保つ星空

Star lattice　**B　新規実装**

区画ごとの星の光を画素に配り、小さな星の消失を抑える。

- **構成**　観測位置・天体の分布・光量
- **変える値**　密度・輝度分布
- **見せ方**　一つの星を拡大
- **応用**　望遠の星野
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　小さい星の瞬きと明るい中心の白飛びを確認
- **スキル**　[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md L48`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md#L48)

<a id="v346"></a>

## V346　星の色

Stellar temperature　**B　新規実装**

温度で星の色を変え強い光の中心は白に寄せる。

- **構成**　星の温度・輝度・表示色
- **変える値**　温度・光量
- **見せ方**　等輝度で色を比較
- **応用**　星団
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　小さい星の瞬きと明るい中心の白飛びを確認
- **スキル**　[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md L96`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md#L96)

<a id="v347"></a>

## V347　銀河の円盤

Galactic disc　**B　新規実装**

薄い円盤の中を長く見る方向に星が重なり帯になる。

- **構成**　観測位置・天体の分布・光量
- **変える値**　厚さ・視点
- **見せ方**　銀河外からの断面
- **応用**　天の川
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　小さい星の瞬きと明るい中心の白飛びを確認
- **スキル**　[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md L132`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md#L132)

<a id="v348"></a>

## V348　暗黒星雲

Dust lanes　**B　新規実装**

奥の星明かりを手前の塵の厚さで減らす。

- **構成**　観測位置・天体の分布・光量
- **変える値**　塵密度・厚み
- **見せ方**　吸収だけ表示
- **応用**　銀河の暗い筋
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　小さい星の瞬きと明るい中心の白飛びを確認
- **スキル**　[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md L132`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md#L132)

<a id="v349"></a>

## V349　天体の環

Planetary rings　**B　新規実装**

視線と環の平面の交点を使い、惑星に隠れる部分を除く。

- **構成**　観測位置・天体の分布・光量
- **変える値**　内外径・傾き
- **見せ方**　球と平面の交線
- **応用**　逆光の惑星
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　小さい星の瞬きと明るい中心の白飛びを確認
- **スキル**　[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md L176`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-raymarched-space-effects/references/lensed-celestial-spheres.md#L176)

<a id="v350"></a>

## V350　重力レンズ

Gravitational lensing　**B　新規実装**

重い天体の近くを通る光の向きが変わり背後の星が弧を描く。

- **構成**　背景の空・重い天体・曲がる光路
- **変える値**　曲がりの強さ・距離
- **見せ方**　方眼の星空
- **応用**　ブラックホール
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　曲がりの強い所で計算の打ち切りと精度低下を確認
- **スキル**　[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-raymarched-space-effects/references/curved-ray-integrators.md L290`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-raymarched-space-effects/references/curved-ray-integrators.md#L290)

<a id="v351"></a>

## V351　降着円盤

Accretion disc　**B　新規実装**

曲がる光が発光する円盤を通る区間を足し、奥側も持ち上がって見せる。

- **構成**　視線・光路の標本・背景の天体
- **変える値**　内径・厚み・発光量
- **見せ方**　通過回数で着色
- **応用**　星空の歪み
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　曲がりの強い所で計算の打ち切りと精度低下を確認
- **スキル**　[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-raymarched-space-effects/references/curved-ray-integrators.md L237`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-raymarched-space-effects/references/curved-ray-integrators.md#L237)

<a id="v352"></a>

## V352　一定半径のワームホール

Fixed throat　**B　新規実装**

光が通路を抜けるかで参照する二つの空を切り替える。

- **構成**　視線・光路の標本・背景の天体
- **変える値**　喉の半径・観測距離
- **見せ方**　出口別の色
- **応用**　別の宇宙への窓
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　曲がりの強い所で計算の打ち切りと精度低下を確認
- **スキル**　[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-raymarched-space-effects/references/curved-ray-integrators.md L39`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-raymarched-space-effects/references/curved-ray-integrators.md#L39)

<a id="v353"></a>

## V353　くびれの変わる通路

Shaped throat　**B　新規実装**

喉の太さが変わる場所で刻みを調整し光路を追う。

- **構成**　視線・光路の標本・背景の天体
- **変える値**　くびれ形状・精度
- **見せ方**　光線束の側面
- **応用**　通過時の空の反転
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　曲がりの強い所で計算の打ち切りと精度低下を確認
- **スキル**　[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-raymarched-space-effects/references/curved-ray-integrators.md L100`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-raymarched-space-effects/references/curved-ray-integrators.md#L100)

<a id="v354"></a>

## V354　渦巻く発光星雲

Nebula volume　**C　組合せ案**

渦で変形した濃度を視線に沿って足し、奥行きのある発光を作る。

- **構成**　視線・光路の標本・背景の天体
- **変える値**　巻き数・密度・色
- **見せ方**　濃度の薄切り
- **応用**　星団の背景
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　曲がりの強い所で計算の打ち切りと精度低下を確認
- **スキル**　[S67 位置ごとの分布と流れ](skills.md#s67)、[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-fields/references/field-stack-recipes.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-fields/references/field-stack-recipes.md#L1)

<a id="v355"></a>

## V355　光の周回

Photon orbit　**C　組合せ案**

曲がる軌道を小刻みに進め、かすめる位置で周回数が変わる様子を描く。

- **構成**　視線・光路の標本・背景の天体
- **変える値**　初期方向・刻み
- **見せ方**　軌跡を俯瞰
- **応用**　レンズ像との対応
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　曲がりの強い所で計算の打ち切りと精度低下を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S73 曲がる光と宇宙](skills.md#s73)
- **根拠**　[`tools/shader-skills/glsl/relativity.glsl L13`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/relativity.glsl#L13)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
