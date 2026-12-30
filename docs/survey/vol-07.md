# 07　光源・影・反射・間接光

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

27件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v166"></a>

## V166　全方向の補助光

Ambient light　**A　コード・設定例**

向きを問わず一定の光を足し暗部を持ち上げる。

- **構成**　光源・向き・受け面
- **変える値**　強度・色
- **見せ方**　主光を消す
- **応用**　模型の下地
- **環境**　Three.js・照明と受け面
- **Android**　同時点灯数と光沢面の占有率を変えて描画時間を測る
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L75`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L75)

<a id="v167"></a>

## V167　天と地の光

Hemisphere light　**A　コード・設定例**

面の上下に応じて空色と地面色を混ぜる。

- **構成**　光源・向き・受け面
- **変える値**　上下色・軸
- **見せ方**　球の緯度別に比較
- **応用**　草原の照明
- **環境**　Three.js・照明と受け面
- **Android**　同時点灯数と光沢面の占有率を変えて描画時間を測る
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L79`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L79)

<a id="v168"></a>

## V168　平行光

Directional light　**A　コード・設定例**

同じ方向から光が届き遠近で向きが変わらない。

- **構成**　光源・向き・受け面
- **変える値**　方位・仰角
- **見せ方**　平行な光線
- **応用**　太陽
- **環境**　Three.js・照明と受け面
- **Android**　同時点灯数と光沢面の占有率を変えて描画時間を測る
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L26`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L26)

<a id="v169"></a>

## V169　点光源

Point light　**A　コード・設定例**

一点から広がる光が距離で弱くなる。

- **構成**　光源・向き・受け面
- **変える値**　光量・減衰
- **見せ方**　等距離の球殻
- **応用**　ランタン
- **環境**　Three.js・照明と受け面
- **Android**　同時点灯数と光沢面の占有率を変えて描画時間を測る
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L115`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L115)

<a id="v170"></a>

## V170　円錐形の光

Spotlight　**A　コード・設定例**

円錐内に光を絞り端だけぼかす。

- **構成**　光源・向き・受け面
- **変える値**　開き・縁幅
- **見せ方**　円錐を表示
- **応用**　舞台照明
- **環境**　Three.js・照明と受け面
- **Android**　同時点灯数と光沢面の占有率を変えて描画時間を測る
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L120`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L120)

<a id="v171"></a>

## V171　面光源

Area light　**A　コード・設定例**

長方形から届く光が広い映り込みを作る。

- **構成**　光源・向き・受け面
- **変える値**　縦横比・向き
- **見せ方**　反射面と光源の形
- **応用**　窓の光
- **環境**　Three.js・照明と受け面・RectAreaLight用の初期化モジュール
- **Android**　同時点灯数と光沢面の占有率を変えて描画時間を測る
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L144`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L144)

<a id="v172"></a>

## V172　光源から見た影

Shadow map　**A　コード・設定例**

光側の距離画像と物体の深さを比べて遮りを見つける。

- **構成**　投影元・遮る物・受け面
- **変える値**　解像度・深度補正
- **見せ方**　光源の視界
- **応用**　日時計
- **環境**　Three.js・照明と受け面
- **Android**　影の解像度と追加描画数を記録し、接地部の浮きを検査
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L44`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L44)

<a id="v173"></a>

## V173　距離別の影

Cascaded shadows　**A　コード・設定例**

近くと遠くで別の影画像を使い手前を細かくする。

- **構成**　投影元・遮る物・受け面
- **変える値**　撮影範囲・光向き
- **見せ方**　分担境界
- **応用**　広い地形。SunLightの版に注意
- **環境**　Three.js・照明と受け面・SunLightアドオンを含む版
- **Android**　対応するアドオンの有無と二枚の影画像のメモリを確認
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L103`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L103)

<a id="v174"></a>

## V174　接地を示す薄い影

Blob shadow　**A　コード・設定例**

足元の透ける濃淡板で接地点を示す。

- **構成**　投影元・遮る物・受け面
- **変える値**　幅・濃度
- **見せ方**　板だけ表示
- **応用**　浮遊物の高さ
- **環境**　Three.js・照明と受け面
- **Android**　影の解像度と追加描画数を記録し、接地部の浮きを検査
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L230`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L230)

<a id="v175"></a>

## V175　周囲の光の要約

Light probe　**A　コード・設定例**

各方向から届く光を少数の係数にまとめて物体を照らす。

- **構成**　光を記録する画像や点・照らされる面
- **変える値**　向き・強度
- **見せ方**　白い球を置く
- **応用**　室内光
- **環境**　Three.js・照明と受け面・LightProbeGenerator
- **Android**　記録面の解像度と更新頻度を分け、メモリと初回待ちを測る
- **スキル**　[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L324`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L324)

<a id="v176"></a>

## V176　六面の環境

Cube environment　**A　コード・設定例**

六方向の画像を周囲に置き、反射方向で読む。

- **構成**　光を記録する画像や点・照らされる面
- **変える値**　向き・明度
- **見せ方**　六面を展開
- **応用**　展示室
- **環境**　Three.js・光学用材質またはGLSLと背景・六方向の画像
- **Android**　記録面の解像度と更新頻度を分け、メモリと初回待ちを測る
- **スキル**　[S80 画像の貼り方](skills.md#s80)、[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L219`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L219)

<a id="v177"></a>

## V177　全天球の映り込み

HDR environment　**A　コード・設定例**

横長の全天画像を方向に割り当て明るい窓まで反射させる。

- **構成**　光を記録する画像や点・照らされる面
- **変える値**　回転・強度
- **見せ方**　背景と反射を別表示
- **応用**　金属の見本
- **環境**　Three.js・光学用材質またはGLSLと背景・HDRLoaderと全天画像
- **Android**　記録面の解像度と更新頻度を分け、メモリと初回待ちを測る
- **スキル**　[S80 画像の貼り方](skills.md#s80)、[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L235`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L235)

<a id="v178"></a>

## V178　粗さに合う環境光

Prefiltered reflections　**A　コード・設定例**

粗さに応じたぼけを先に作って反射に使う。

- **構成**　光を記録する画像や点・照らされる面
- **変える値**　粗さ・ぼけ幅
- **見せ方**　ぼけ段の比較
- **応用**　磨いた床
- **環境**　Three.js・光学用材質またはGLSLと背景・PMREMGenerator・RoomEnvironment
- **Android**　記録面の解像度と更新頻度を分け、メモリと初回待ちを測る
- **スキル**　[S80 画像の貼り方](skills.md#s80)、[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L260`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L260)

<a id="v179"></a>

## V179　動く周囲の反射

Dynamic cube reflection　**A　コード・設定例**

物体の位置から六方向を撮り直し動く物を映す。

- **構成**　光を記録する画像や点・照らされる面
- **変える値**　更新周期・解像度
- **見せ方**　撮影した六面
- **応用**　鏡の球
- **環境**　Three.js・光学用材質またはGLSLと背景・CubeCameraと立方体描画先
- **Android**　六方向を描く時間と更新間隔を測り、自己写りを避ける
- **スキル**　[S80 画像の貼り方](skills.md#s80)、[S57 光源と影](skills.md#s57)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L310`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L310)

<a id="v180"></a>

## V180　室内の光の格子

Irradiance grid　**A　コード・設定例**

空間に並べた測定点の光を混ぜ、部屋の奥で暗くする。

- **構成**　光を記録する画像や点・照らされる面
- **変える値**　間隔・壁からの距離
- **見せ方**　測定点を球に
- **応用**　色壁の回り込み
- **環境**　Three.js・照明と受け面・LightProbeGridWebGL対応版
- **Android**　記録面の解像度と更新頻度を分け、メモリと初回待ちを測る
- **スキル**　[S57 光源と影](skills.md#s57)、[S58 間接光と反射](skills.md#s58)
- **根拠**　[`.agents/skills/threejs-lighting/SKILL.md L334`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-lighting/SKILL.md#L334)

<a id="v181"></a>

## V181　画面内の間接光

Screen-space GI　**B　新規実装**

周囲の画素の色と距離から跳ね返る光を見積もる。

- **構成**　光を記録する画像や点・照らされる面
- **変える値**　探索半径・標本数
- **見せ方**　間接成分だけ
- **応用**　赤い壁の色移り
- **環境**　Three.js・照明と受け面・画面の色と深度
- **Android**　記録面の解像度と更新頻度を分け、メモリと初回待ちを測る
- **スキル**　[S58 間接光と反射](skills.md#s58)
- **根拠**　[`knowledge/rendering/graphics/threejs-lighting-and-gi/references/irradiance-probes-and-reflections.md L88`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-lighting-and-gi/references/irradiance-probes-and-reflections.md#L88)

<a id="v182"></a>

## V182　太陽の二重化防止

Sun extraction　**B　新規実装**

全天画像の太陽部分と独立した太陽光を分けて影や輝点の重複を防ぐ。

- **構成**　光を記録する画像や点・照らされる面
- **変える値**　円盤径・明度
- **見せ方**　両光源を交互に点灯
- **応用**　屋外照明
- **環境**　Three.js・照明と受け面
- **Android**　記録面の解像度と更新頻度を分け、メモリと初回待ちを測る
- **スキル**　[S58 間接光と反射](skills.md#s58)
- **根拠**　[`knowledge/rendering/graphics/threejs-lighting-and-gi/references/sun-sky-and-hdri-lighting.md L102`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-lighting-and-gi/references/sun-sky-and-hdri-lighting.md#L102)

<a id="v183"></a>

## V183　光る器具と照らす光

Practical lighting　**B　新規実装**

発光面と周囲を照らす光源を別に置き連動させる。

- **構成**　光を記録する画像や点・照らされる面
- **変える値**　発光量・到達距離
- **見せ方**　器具と照射を別表示
- **応用**　夜の窓と街灯
- **環境**　Three.js・照明と受け面
- **Android**　記録面の解像度と更新頻度を分け、メモリと初回待ちを測る
- **スキル**　[S58 間接光と反射](skills.md#s58)
- **根拠**　[`knowledge/rendering/graphics/threejs-lighting-and-gi/references/practical-emissive-and-subject-lighting.md L29`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-lighting-and-gi/references/practical-emissive-and-subject-lighting.md#L29)

<a id="v184"></a>

## V184　三点照明

Three-point lighting　**B　新規実装**

正面の主光、暗部の補助光、背後の縁光で輪郭を立てる。

- **構成**　光の方向・表面の向き・光の強さ
- **変える値**　強度比・位置
- **見せ方**　一灯ずつ点灯
- **応用**　商品撮影
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　強い光での色飽和と、画素ごとの追加計算時間を確認
- **スキル**　[S16 照明による質感確認](skills.md#s16)
- **根拠**　[`knowledge/blender/blender-lighting-lookdev/original.md L31`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-lighting-lookdev/original.md#L31)

<a id="v185"></a>

## V185　距離による柔らかな影

SDF penumbra　**A　GLSL関数**

光へ進む途中で物体の近くをかすめるほど暗くする。

- **構成**　光の方向・表面の向き・光の強さ
- **変える値**　柔らかさ・歩数
- **見せ方**　最接近距離
- **応用**　丸い彫刻
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　強い光での色飽和と、画素ごとの追加計算時間を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/raymarch.glsl L105`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/raymarch.glsl#L105)

<a id="v186"></a>

## V186　近傍の陰り

Distance-field AO　**A　GLSL関数**

面から離れながら周囲の近さを測り隙間を暗くする。

- **構成**　光の方向・表面の向き・光の強さ
- **変える値**　距離・強度
- **見せ方**　陰りだけ表示
- **応用**　接合部
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　強い光での色飽和と、画素ごとの追加計算時間を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/raymarch.glsl L127`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/raymarch.glsl#L127)

<a id="v187"></a>

## V187　薄い面の逆光

Translucency　**A　GLSL関数**

裏から入る光を表へ回し薄い部分を明るくする。

- **構成**　光の方向・表面の向き・光の強さ
- **変える値**　透過量・方向
- **見せ方**　逆光のみ
- **応用**　花弁
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　強い光での色飽和と、画素ごとの追加計算時間を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/shading.glsl L82`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/shading.glsl#L82)

<a id="v188"></a>

## V188　葉を抜ける環境光

Leaf transfer　**A　GLSL関数**

葉の向きと吸収で表裏から届く拡散光を分ける。

- **構成**　光の方向・表面の向き・光の強さ
- **変える値**　厚さ・吸収率
- **見せ方**　表裏の寄与
- **応用**　樹冠
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　強い光での色飽和と、画素ごとの追加計算時間を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/transfer.glsl L108`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/transfer.glsl#L108)

<a id="v189"></a>

## V189　熱による発色

Blackbody color　**A　GLSL関数**

温度を色に対応させ、赤みから白や青みへ移す。

- **構成**　光の方向・表面の向き・光の強さ
- **変える値**　温度
- **見せ方**　温度目盛り
- **応用**　星と白熱灯
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　強い光での色飽和と、画素ごとの追加計算時間を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/color.glsl L77`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/color.glsl#L77)

<a id="v190"></a>

## V190　内部の厚さ

SDF thickness　**A　GLSL関数**

表面の内側へ進み厚みを見積もる。薄い縁ほど透ける手がかりになる。

- **構成**　光の方向・表面の向き・光の強さ
- **変える値**　探索長・方向
- **見せ方**　厚みを色に
- **応用**　蝋の縁
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　強い光での色飽和と、画素ごとの追加計算時間を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/raymarch.glsl L142`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/raymarch.glsl#L142)

<a id="v191"></a>

## V191　回り込む明るさ

Wrapped diffuse　**A　GLSL関数**

光が横から来る面にも明るさを回し影の境を柔らかくする。

- **構成**　光の方向・表面の向き・光の強さ
- **変える値**　回り込み幅・光角
- **見せ方**　通常の拡散光と比較
- **応用**　皮膚や葉
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　強い光での色飽和と、画素ごとの追加計算時間を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/shading.glsl L69`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/shading.glsl#L69)

<a id="v192"></a>

## V192　微細面の光沢

Microfacet specular　**A　GLSL関数**

微小な面の向きと遮りを組み合わせ反射の山を作る。

- **構成**　光の方向・表面の向き・光の強さ
- **変える値**　粗さ・視線角
- **見せ方**　反射の分布曲線
- **応用**　磨いた石
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　強い光での色飽和と、画素ごとの追加計算時間を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/shading.glsl L34`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/shading.glsl#L34)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
