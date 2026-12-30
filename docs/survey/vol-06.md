# 06　透明・構造色・発光生物

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

16件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v150"></a>

## V150　透明なガラス

Glass transmission　**A　コード・設定例**

視線が面で折れ、背後の模様が曲がって見える。

- **構成**　表面・屈折率・厚み・背景
- **変える値**　屈折率・厚み
- **見せ方**　背景の方眼
- **応用**　レンズ
- **環境**　Three.js・MeshPhysicalMaterialと周囲の像
- **Android**　背景の再描画と色ごとの計算量を分け、画面端の欠けを確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L156`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L156)

<a id="v151"></a>

## V151　厚みで染まるガラス

Colored absorption　**A　コード・設定例**

光が内部を進むほど特定の色が失われる。

- **構成**　入射光・境界面・波長別の応答
- **変える値**　吸収距離・色
- **見せ方**　厚さの階段
- **応用**　色瓶
- **環境**　Three.js・MeshPhysicalMaterialと周囲の像
- **Android**　背景の再描画と色ごとの計算量を分け、画面端の欠けを確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L158`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L158)

<a id="v152"></a>

## V152　プリズムの色分かれ

Dispersion　**A　コード・設定例**

色ごとに折れ方を変えて縁に虹を作る。

- **構成**　入射光・境界面・波長別の応答
- **変える値**　分散量・屈折率
- **見せ方**　色別の像
- **応用**　水晶
- **環境**　Three.js・MeshPhysicalMaterialと周囲の像
- **Android**　背景の再描画と色ごとの計算量を分け、画面端の欠けを確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L172`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L172)

<a id="v153"></a>

## V153　薄膜の虹

Thin film　**A　コード・設定例**

膜の表裏から戻る光の重なりが見る角度で変わる。

- **構成**　膜の表裏・膜厚・光の色
- **変える値**　膜厚・屈折率
- **見せ方**　厚さと角度の色表
- **応用**　油膜
- **環境**　Three.js・MeshPhysicalMaterialと周囲の像
- **Android**　背景の再描画と色ごとの計算量を分け、画面端の欠けを確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L166`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L166)

<a id="v154"></a>

## V154　ガラス内部の出口探索

Exit surface　**B　新規実装**

裏面の位置を記録し内部の光が再び外へ出る点を探す。

- **構成**　入射光・境界面・波長別の応答
- **変える値**　厚さ・探索回数
- **見せ方**　入口と出口の線
- **応用**　厚肉レンズ
- **環境**　Three.js・光学用材質またはGLSLと背景
- **Android**　背景の再描画と色ごとの計算量を分け、画面端の欠けを確認
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/dielectric-glass-optics.md L43`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/dielectric-glass-optics.md#L43)

<a id="v155"></a>

## V155　多面宝石の内反射

Gem bounces　**D　追加要件あり**

光が面を何度も跳ねて別の面から出る。

- **構成**　入射光・境界面・波長別の応答
- **変える値**　面角・反射上限
- **見せ方**　反射回数で着色
- **応用**　宝石＋三角形探索用BVH
- **環境**　Three.js・光学計算・追加のBVH探索処理と反射用形状
- **Android**　反射回数とメモリ上限を確認し、光路が抜けない画素を記録
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/dielectric-glass-optics.md L261`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/dielectric-glass-optics.md#L261)

<a id="v156"></a>

## V156　微細な溝の回折

Diffraction grating　**B　新規実装**

等間隔の溝から返る光が特定の色の方向で強め合う。

- **構成**　入射光・境界面・波長別の応答
- **変える値**　溝間隔・向き
- **見せ方**　溝と色帯の方向
- **応用**　虹色の円盤
- **環境**　Three.js・光学用材質またはGLSLと背景
- **Android**　背景の再描画と色ごとの計算量を分け、画面端の欠けを確認
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/physical-diffraction-grating.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/physical-diffraction-grating.md#L1)

<a id="v157"></a>

## V157　シャボン玉の相互反射

Bubble reflections　**B　新規実装**

丸い膜に隣の泡を映し接近で像が広がる。

- **構成**　二つの泡・膜・反射方向
- **変える値**　間隔・半径
- **見せ方**　泡ごとに映り込みを消す
- **応用**　泡の群れ
- **環境**　Three.js・光学用材質またはGLSLと背景
- **Android**　透過の重なり、発光の白飛び、暗部の段差を比較
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/thin-film-soap-bubble-system.md L99`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/thin-film-soap-bubble-system.md#L99)

<a id="v158"></a>

## V158　泡の形状振動

Bubble oscillation　**B　新規実装**

半径を方向ごとに伸縮させ体積のずれを抑える。

- **構成**　表面形状・光量分布・視点または時刻
- **変える値**　振幅・周期
- **見せ方**　基準球と断面
- **応用**　浮遊する発光球
- **環境**　Three.js・光学用材質またはGLSLと背景
- **Android**　透過の重なり、発光の白飛び、暗部の段差を比較
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/thin-film-soap-bubble-system.md L120`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/thin-film-soap-bubble-system.md#L120)

<a id="v159"></a>

## V159　泡の漂流

Bubble flight　**B　新規実装**

移動と膜の復元を組み合わせ、移動後も形が揺れる。

- **構成**　表面形状・光量分布・視点または時刻
- **変える値**　流入速度・減衰
- **見せ方**　重心と膜を別追跡
- **応用**　水辺の泡
- **環境**　Three.js・光学用材質またはGLSLと背景
- **Android**　透過の重なり、発光の白飛び、暗部の段差を比較
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/thin-film-soap-bubble-system.md L142`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/thin-film-soap-bubble-system.md#L142)

<a id="v160"></a>

## V160　蝶の瞬く翅

Wing glints　**B　新規実装**

小さな反射面と発光領域を分け、羽ばたきに合わせ光点を動かす。

- **構成**　表面形状・光量分布・視点または時刻
- **変える値**　翅角・反射幅
- **見せ方**　発光と反射を分離
- **応用**　暗い森の虫
- **環境**　Three.js・光学用材質またはGLSLと背景
- **Android**　透過の重なり、発光の白飛び、暗部の段差を比較
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/luminescent-butterfly.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/luminescent-butterfly.md#L1)

<a id="v161"></a>

## V161　発光クラゲ

Luminous jellyfish　**B　新規実装**

脈打つ傘と遅れて動く触手を透ける組織として重ねる。

- **構成**　表面形状・光量分布・視点または時刻
- **変える値**　拍動・透過率
- **見せ方**　傘と触手を分解
- **応用**　深海の群れ
- **環境**　Three.js・光学用材質またはGLSLと背景
- **Android**　透過の重なり、発光の白飛び、暗部の段差を比較
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/luminescent-jellyfish.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/luminescent-jellyfish.md#L1)

<a id="v162"></a>

## V162　色で感じる卵殻の亀裂

Painted fissures　**B　新規実装**

溝の脇の暗さを色に描き込み、滑らかな殻を割れて見せる。

- **構成**　殻・亀裂の色画像・表示色
- **変える値**　線幅・濃さ
- **見せ方**　横から輪郭を確認
- **応用**　陶器の貫入
- **環境**　色画像・照明に依存しない材質
- **Android**　透過の重なり、発光の白飛び、暗部の段差を比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L22`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L22)

<a id="v163"></a>

## V163　金色の翼の脈動

Pulsing gold　**B　新規実装**

金の色と内部の光の分布を分け、光量だけを周期的に変える。

- **構成**　表面形状・光量分布・視点または時刻
- **変える値**　周期・振幅
- **見せ方**　色と発光領域を分離
- **応用**　光る羽飾り
- **環境**　Three.js・光学用材質またはGLSLと背景
- **Android**　透過の重なり、発光の白飛び、暗部の段差を比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L24`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L24)

<a id="v164"></a>

## V164　ガラス球の光路

Sphere absorption　**B　新規実装**

球の入射点と射出点で内部距離を求め色の減りを変える。

- **構成**　表面形状・光量分布・視点または時刻
- **変える値**　半径・色別吸収
- **見せ方**　通過距離を線に
- **応用**　透明な階段との重なり
- **環境**　Three.js・光学用材質またはGLSLと背景
- **Android**　透過の重なり、発光の白飛び、暗部の段差を比較
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L26`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L26)

<a id="v165"></a>

## V165　視線で変わる縁

Fresnel rim　**A　コード・設定例**

面の正面から離れるほど縁の色を強める。

- **構成**　表面形状・光量分布・視点または時刻
- **変える値**　指数・縁色
- **見せ方**　視線と面の角度
- **応用**　力場の膜
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　透過の重なり、発光の白飛び、暗部の段差を比較
- **スキル**　[S75 シェーダーの組み込み](skills.md#s75)
- **根拠**　[`.agents/skills/threejs-shaders/SKILL.md L221`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-shaders/SKILL.md#L221)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
