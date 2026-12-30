# 15　発光・粒子と特殊効果

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

13件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v356"></a>

## V356　オーロラの幕

Aurora curtains　**B　新規実装**

細長く曲がる帯に縦の筋を配り、厚みを通る光を重ねる。

- **構成**　発生位置・時刻・発光の分布
- **変える値**　幕の高さ・蛇行量
- **見せ方**　上空から密度を見る
- **応用**　極夜
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　発光の重なりと透明部分の塗り直しを測る
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/volumetric-aurora-curtains.md L41`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/volumetric-aurora-curtains.md#L41)

<a id="v357"></a>

## V357　再突入の光殻

Reentry plasma　**B　新規実装**

進行方向を向く表面の外側に熱い発光層を重ねる。

- **構成**　発生位置・時刻・発光の分布
- **変える値**　速度・殻厚
- **見せ方**　機体と殻を分離
- **応用**　流星
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　発光の重なりと透明部分の塗り直しを測る
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md L18`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md#L18)

<a id="v358"></a>

## V358　後方の光跡

Wake　**B　新規実装**

進んだ経路に広がって薄くなる層を残す。

- **構成**　発生位置・時刻・発光の分布
- **変える値**　長さ・広がり
- **見せ方**　履歴点を表示
- **応用**　高速飛行
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　発光の重なりと透明部分の塗り直しを測る
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md L89`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md#L89)

<a id="v359"></a>

## V359　ホログラム投影

Hologram shell　**B　新規実装**

薄い投影面と縁の光を重ねて透ける像を作る。

- **構成**　発生位置・時刻・発光の分布
- **変える値**　走査密度・光量
- **見せ方**　殻を一枚ずつ表示
- **応用**　立体地図
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　発光の重なりと透明部分の塗り直しを測る
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md L177`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md#L177)

<a id="v360"></a>

## V360　飛び散る火花

Sparks　**B　新規実装**

同じ細片を速度方向に伸ばし寿命で暗くする。

- **構成**　発生点・速度・寿命・細片
- **変える値**　初速・寿命
- **見せ方**　軌跡線
- **応用**　金属衝突
- **環境**　Three.js・反復配置または粒の更新
- **Android**　発光の重なりと透明部分の塗り直しを測る
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md L117`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md#L117)

<a id="v361"></a>

## V361　消える破片

Debris dissolve　**B　新規実装**

放出した小片を時間差で欠けさせて消す。

- **構成**　発生位置・時刻・発光の分布
- **変える値**　個数・消散時刻
- **見せ方**　寿命を色分け
- **応用**　分離する機体
- **環境**　Three.js・反復配置または粒の更新
- **Android**　発光の重なりと透明部分の塗り直しを測る
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md L142`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/procedural-vfx-system.md#L142)

<a id="v362"></a>

## V362　流体の炎

Fluid fire　**D　追加要件あり**

温かい流れを上昇させ圧力を調整しながら発光密度を運ぶ。

- **構成**　速度格子・温度・発光密度
- **変える値**　浮力・冷却・格子幅
- **見せ方**　速度と温度の断面
- **応用**　たいまつ
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認
- **Android**　三次元格子を各軸で倍にすると要素は8倍。使用可能容量を先に確認
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/volumetric-fluid-fire.md L196`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/volumetric-fluid-fire.md#L196)

<a id="v363"></a>

## V363　障害物を回る炎

Fire obstacle　**D　追加要件あり**

壁までの距離を使って流れが物体を貫かないようにする。

- **構成**　速度格子・温度・発光密度
- **変える値**　障害物形状・流速
- **見せ方**　流線と距離面
- **応用**　燃える枠
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認
- **Android**　三次元格子を各軸で倍にすると要素は8倍。使用可能容量を先に確認
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/volumetric-fluid-fire.md L221`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/volumetric-fluid-fire.md#L221)

<a id="v364"></a>

## V364　レンズの副像

Lens ghosts　**B　新規実装**

高輝度の光源から画面中心を通る線上に薄い像を並べる。

- **構成**　元の像・画面上の位置・合成量
- **変える値**　間隔・反射率
- **見せ方**　光軸を表示
- **応用**　夜景
- **環境**　Three.js・中間画像と画面合成
- **Android**　高輝度部分の飽和と画面端での途切れを確認
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/filmic-lens-flare.md L95`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/filmic-lens-flare.md#L95)

<a id="v365"></a>

## V365　七色の輪

Pupil ring　**B　新規実装**

レンズの開口に由来する色のずれを円周に配る。

- **構成**　元の像・画面上の位置・合成量
- **変える値**　輪径・色幅
- **見せ方**　色別の環
- **応用**　逆光
- **環境**　Three.js・中間画像と画面合成
- **Android**　高輝度部分の飽和と画面端での途切れを確認
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/filmic-lens-flare.md L107`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/filmic-lens-flare.md#L107)

<a id="v366"></a>

## V366　光源の光芒

Starburst　**B　新規実装**

強い点光源から開口に応じた筋を放射する。

- **構成**　元の像・画面上の位置・合成量
- **変える値**　筋数・長さ
- **見せ方**　元の光源と差分
- **応用**　街灯
- **環境**　Three.js・中間画像と画面合成
- **Android**　高輝度部分の飽和と画面端での途切れを確認
- **スキル**　[S72 発光と特殊効果](skills.md#s72)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vfx/references/filmic-lens-flare.md L135`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vfx/references/filmic-lens-flare.md#L135)

<a id="v367"></a>

## V367　まだらに消える表面

Dissolve　**A　コード・設定例**

模様の値が基準を下回る画素を消し穴を広げる。

- **構成**　元の形・雑音・消える境界
- **変える値**　しきい値・模様尺度
- **見せ方**　元の雑音
- **応用**　破片への変化
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　高輝度部分の飽和と画面端での途切れを確認
- **スキル**　[S75 シェーダーの組み込み](skills.md#s75)
- **根拠**　[`.agents/skills/threejs-shaders/SKILL.md L242`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-shaders/SKILL.md#L242)

<a id="v368"></a>

## V368　GPUで巡る粒子

Compute particles　**D　追加要件あり**

粒ごとに円周上の位置と上下の揺れを同時に計算して描く。

- **構成**　対象・時刻・変化する属性
- **変える値**　個数・周速度
- **見せ方**　番号ごとの軌跡
- **応用**　渦巻く灯
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認・Three.js WebGPU・TSL・GPU記憶領域
- **Android**　WebGPUとTSLの対応、粒の重ね描きと継続時の発熱を確認
- **スキル**　[S62 描画負荷の計測](skills.md#s62)
- **根拠**　[`.agents/skills/threejs-performance/SKILL.md L349`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-performance/SKILL.md#L349)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
