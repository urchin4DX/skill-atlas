# 13　空・雲・降水と蓄積

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

33件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v306"></a>

## V306　空の勾配

Sky gradient　**A　GLSL関数**

見る向きと太陽方向で空の明るさと色を変える。

- **構成**　観測点・視線・光源または霧の分布
- **変える値**　方位・仰角
- **見せ方**　地平線から天頂の色列
- **応用**　軽い背景
- **環境**　WebGL2・空の方向を扱うGLSL
- **Android**　空の緩い色変化に帯が出ないか、地平線と天頂で確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/atmosphere.glsl L8`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/atmosphere.glsl#L8)

<a id="v307"></a>

## V307　太陽円盤

Solar disc　**A　GLSL関数**

視線と太陽方向の開きで円を描き縁をなじませる。

- **構成**　観測点・視線・光源または霧の分布
- **変える値**　角半径・画素角
- **見せ方**　角度の目盛り
- **応用**　日没
- **環境**　WebGL2・空の方向を扱うGLSL
- **Android**　空の緩い色変化に帯が出ないか、地平線と天頂で確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/atmosphere.glsl L23`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/atmosphere.glsl#L23)

<a id="v308"></a>

## V308　月の満ち欠け

Lunar phases　**A　GLSL関数**

月面の向きと光の方向で円盤の明部が欠ける。

- **構成**　観測点・視線・光源または霧の分布
- **変える値**　光方向
- **見せ方**　球の断面
- **応用**　夜空
- **環境**　WebGL2・空の方向を扱うGLSL
- **Android**　空の緩い色変化に帯が出ないか、地平線と天頂で確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/atmosphere.glsl L94`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/atmosphere.glsl#L94)

<a id="v309"></a>

## V309　大気散乱の空

Atmospheric sky　**A　GLSL関数**

空気の層を通る長さと散乱で日中と夕刻の空色を変える。

- **構成**　観測点・視線・光源または霧の分布
- **変える値**　観測高度・日射
- **見せ方**　高度別の色
- **応用**　日の出
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　空の緩い色変化に帯が出ないか、地平線と天頂で確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/atmosphere.glsl L55`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/atmosphere.glsl#L55)

<a id="v310"></a>

## V310　遠いほど濃い霧

Distance fog　**A　GLSL関数**

距離に応じて背景色へ近づける。

- **構成**　観測点・視線・光源または霧の分布
- **変える値**　濃度・距離
- **見せ方**　等間隔の柱
- **応用**　奥行きの強調
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　空の緩い色変化に帯が出ないか、地平線と天頂で確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/volume.glsl L59`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/volume.glsl#L59)

<a id="v311"></a>

## V311　低くたまる霧

Height fog　**A　GLSL関数**

高度ごとの濃度を視線に沿ってまとめる。

- **構成**　観測点・視線・光源または霧の分布
- **変える値**　基準高・減衰
- **見せ方**　縦断面
- **応用**　谷霧
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　空の緩い色変化に帯が出ないか、地平線と天頂で確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/volume.glsl L65`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/volume.glsl#L65)

<a id="v312"></a>

## V312　光の周りの霞

Forward scattering　**A　GLSL関数**

光と視線の向きの関係で散る量を偏らせる。

- **構成**　観測点・視線・光源または霧の分布
- **変える値**　方向の偏り
- **見せ方**　角度別の明るさ
- **応用**　逆光の霧
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　空の緩い色変化に帯が出ないか、地平線と天頂で確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/volume.glsl L17`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/volume.glsl#L17)

<a id="v313"></a>

## V313　厚みのある煙

Volume integration　**A　GLSL関数**

小区間で加わる光と残る光を順に積み、奥が隠れる。

- **構成**　密度分布・視線区間・光路
- **変える値**　密度・歩幅
- **見せ方**　区間ごとの透過率
- **応用**　煙柱
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　積分の回数と実画素数を記録し、移動時の残像を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/volume.glsl L46`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/volume.glsl#L46)

<a id="v314"></a>

## V314　空気遠近の層

Aerial perspective　**B　新規実装**

地面までの透過と途中で入る光を分け、空への二重の霞を防ぐ。

- **構成**　密度分布・視線区間・光路
- **変える値**　視程・高度
- **見せ方**　空の除外領域
- **応用**　遠景の山
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　積分の回数と実画素数を記録し、移動時の残像を確認
- **スキル**　[S49 大気と空気遠近法](skills.md#s49)
- **根拠**　[`knowledge/rendering/graphics/threejs-atmosphere-aerial-perspective/references/sky-veil-and-participating-media.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-atmosphere-aerial-perspective/references/sky-veil-and-participating-media.md#L1)

<a id="v315"></a>

## V315　太陽周辺の光輪

Solar aureole　**B　新規実装**

太陽の周囲だけに広い散乱の明るさを配る。

- **構成**　密度分布・視線区間・光路
- **変える値**　角幅・強度
- **見せ方**　円盤と光輪を分離
- **応用**　薄曇り
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　積分の回数と実画素数を記録し、移動時の残像を確認
- **スキル**　[S49 大気と空気遠近法](skills.md#s49)
- **根拠**　[`knowledge/rendering/graphics/threejs-atmosphere-aerial-perspective/references/sky-veil-and-participating-media.md L14`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-atmosphere-aerial-perspective/references/sky-veil-and-participating-media.md#L14)

<a id="v316"></a>

## V316　惑星を包む大気

Atmospheric shell　**B　新規実装**

視線が外殻を通る区間で散乱を積み、縁を薄く光らせる。

- **構成**　密度分布・視線区間・光路
- **変える値**　大気厚・曲率
- **見せ方**　球殻の交点
- **応用**　軌道からの夜明け
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　積分の回数と実画素数を記録し、移動時の残像を確認
- **スキル**　[S49 大気と空気遠近法](skills.md#s49)
- **根拠**　[`knowledge/rendering/graphics/threejs-atmosphere-aerial-perspective/references/atmosphere-system-contract.md L89`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-atmosphere-aerial-perspective/references/atmosphere-system-contract.md#L89)

<a id="v317"></a>

## V317　多層の雲

Cloud decks　**B　新規実装**

高度帯ごとに被覆と濃さを配り、異なる雲を重ねる。

- **構成**　密度分布・視線区間・光路
- **変える値**　雲底・厚さ・被覆率
- **見せ方**　一層ずつ分離
- **応用**　前線
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　積分の回数と実画素数を記録し、移動時の残像を確認
- **スキル**　[S81 奥行きのある雲](skills.md#s81)
- **根拠**　[`knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md L23`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md#L23)

<a id="v318"></a>

## V318　ちぎれる雲縁

Cloud erosion　**B　新規実装**

大きな雲の密度を細かな乱れで削る。

- **構成**　基本の雲・細部の乱れ・高さ
- **変える値**　細部尺度・高度
- **見せ方**　元の塊と比較
- **応用**　積乱雲
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　積分の回数と実画素数を記録し、移動時の残像を確認
- **スキル**　[S81 奥行きのある雲](skills.md#s81)
- **根拠**　[`knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md L149`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md#L149)

<a id="v319"></a>

## V319　雲の内側の陰影

Cloud lighting　**B　新規実装**

太陽までの雲の厚さで内部の明るさを減らす。

- **構成**　密度分布・視線区間・光路
- **変える値**　光向き・密度
- **見せ方**　光側の積算量
- **応用**　銀色の雲縁
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　積分の回数と実画素数を記録し、移動時の残像を確認
- **スキル**　[S81 奥行きのある雲](skills.md#s81)
- **根拠**　[`knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md L372`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md#L372)

<a id="v320"></a>

## V320　流れる雲影

Cloud shadows　**B　新規実装**

太陽方向の雲の厚さを地表へ写す。

- **構成**　密度分布・視線区間・光路
- **変える値**　風速・投影範囲
- **見せ方**　雲と地上を上下表示
- **応用**　草原
- **環境**　WebGL2・視線方向のGLSL計算
- **Android**　積分の回数と実画素数を記録し、移動時の残像を確認
- **スキル**　[S81 奥行きのある雲](skills.md#s81)
- **根拠**　[`knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md L462`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md#L462)

<a id="v321"></a>

## V321　少しずつ補う雲

Temporal cloud upscale　**B　新規実装**

一部の画素を更新し前の結果を位置合わせして細部を補う。

- **構成**　密度分布・視線区間・光路
- **変える値**　履歴比・更新間隔
- **見せ方**　新しい画素に印
- **応用**　移動撮影
- **環境**　WebGL2・視線方向のGLSL計算・前画面と動きの対応
- **Android**　積分の回数と実画素数を記録し、移動時の残像を確認
- **スキル**　[S81 奥行きのある雲](skills.md#s81)
- **根拠**　[`knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md L419`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-volumetric-clouds/references/weather-volume-and-reconstruction.md#L419)

<a id="v322"></a>

## V322　降水の追従範囲

Wrapped precipitation　**B　新規実装**

視点を囲む箱の端で粒を反対側へ戻し降り続けて見せる。

- **構成**　天候の量・粒または蓄積面・地面の向き
- **変える値**　箱寸法・密度
- **見せ方**　箱と境界
- **応用**　雪道
- **環境**　Three.js・反復配置または粒の更新
- **Android**　半透明の重なりと時間刻みが乱れた際の降水量を確認
- **スキル**　[S64 降水と積もる表面](skills.md#s64)、[S24 天候と時刻の演出](skills.md#s24)
- **根拠**　[`knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md L47`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md#L47)

<a id="v323"></a>

## V323　雨の線

Rain streaks　**B　新規実装**

落下速度と露光時間に応じて粒を細長く描く。

- **構成**　天候の量・粒または蓄積面・地面の向き
- **変える値**　風向・長さ
- **見せ方**　速度矢印
- **応用**　夜の街
- **環境**　Three.js・反復配置または粒の更新
- **Android**　半透明の重なりと時間刻みが乱れた際の降水量を確認
- **スキル**　[S64 降水と積もる表面](skills.md#s64)、[S24 天候と時刻の演出](skills.md#s24)
- **根拠**　[`knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md L139`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md#L139)

<a id="v324"></a>

## V324　雨の跳ね返り

Splashes　**B　新規実装**

接地した粒の周りに短命の飛沫を広げる。

- **構成**　天候の量・粒または蓄積面・地面の向き
- **変える値**　飛距離・寿命
- **見せ方**　接地点を表示
- **応用**　水たまり
- **環境**　Three.js・反復配置または粒の更新
- **Android**　半透明の重なりと時間刻みが乱れた際の降水量を確認
- **スキル**　[S64 降水と積もる表面](skills.md#s64)、[S24 天候と時刻の演出](skills.md#s24)
- **根拠**　[`knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md L139`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md#L139)

<a id="v325"></a>

## V325　舞い落ちる雪

Snowfall　**B　新規実装**

ゆっくり落ちる粒に横風と距離別の大きさを与える。

- **構成**　天候の量・粒または蓄積面・地面の向き
- **変える値**　速度・粒径
- **見せ方**　奥行き別に表示
- **応用**　街灯と吹雪
- **環境**　Three.js・反復配置または粒の更新
- **Android**　半透明の重なりと時間刻みが乱れた際の降水量を確認
- **スキル**　[S64 降水と積もる表面](skills.md#s64)、[S24 天候と時刻の演出](skills.md#s24)
- **根拠**　[`knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md L67`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md#L67)

<a id="v326"></a>

## V326　地面の積雪

Snow accumulation　**B　新規実装**

降る量と残る量を分け、地表を次第に白く覆う。

- **構成**　天候の量・粒または蓄積面・地面の向き
- **変える値**　降雪量・残留量
- **見せ方**　積雪量だけ表示
- **応用**　季節推移
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　半透明の重なりと時間刻みが乱れた際の降水量を確認
- **スキル**　[S64 降水と積もる表面](skills.md#s64)
- **根拠**　[`knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md L67`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md#L67)

<a id="v327"></a>

## V327　物体に積もる雪

Snow caps　**B　新規実装**

上向きの部分に雪を載せ側面との境を崩す。

- **構成**　天候の量・粒または蓄積面・地面の向き
- **変える値**　傾斜限界・厚さ
- **見せ方**　面の向きと堆積
- **応用**　屋根雪
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　半透明の重なりと時間刻みが乱れた際の降水量を確認
- **スキル**　[S64 降水と積もる表面](skills.md#s64)
- **根拠**　[`knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md L103`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md#L103)

<a id="v328"></a>

## V328　濡れた路面

Wet pavement　**B　新規実装**

水膜の部分で地色と粗さを変え反射を強くする。

- **構成**　天候の量・粒または蓄積面・地面の向き
- **変える値**　湿り・粗さ
- **見せ方**　乾燥時と比較
- **応用**　夜道
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　半透明の重なりと時間刻みが乱れた際の降水量を確認
- **スキル**　[S64 降水と積もる表面](skills.md#s64)
- **根拠**　[`knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md L121`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md#L121)

<a id="v329"></a>

## V329　くぼみの水たまり

Puddles　**B　新規実装**

低い領域だけを水面にし空を映す。

- **構成**　天候の量・粒または蓄積面・地面の向き
- **変える値**　水位・縁幅
- **見せ方**　標高と水域
- **応用**　道路のひび
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　半透明の重なりと時間刻みが乱れた際の降水量を確認
- **スキル**　[S64 降水と積もる表面](skills.md#s64)
- **根拠**　[`knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md L121`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-precipitation-surfaces/references/precipitation-surface-systems.md#L121)

<a id="v330"></a>

## V330　窓を伝う水滴

Window rain　**B　新規実装**

水滴の丸みから向きを求め背景をずらす。

- **構成**　窓・水滴や霜の分布・背景
- **変える値**　滴径・速度・ぼけ
- **見せ方**　ずらす向き
- **応用**　雨の車窓
- **環境**　Three.js・中間画像と画面合成・背景と水滴の分布
- **Android**　画面回転時の記録面の再確保と指位置のずれを確認
- **スキル**　[S78 時間が残る表面](skills.md#s78)
- **根拠**　[`knowledge/rendering/graphics/threejs-temporal-surfaces/references/refractive-window-rain.md L15`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-temporal-surfaces/references/refractive-window-rain.md#L15)

<a id="v331"></a>

## V331　指で拭ける霜

Frost clearing　**B　新規実装**

二枚の記録面を交代し指の通った場所だけ曇りを薄める。

- **構成**　窓・水滴や霜の分布・背景
- **変える値**　指幅・回復率
- **見せ方**　履歴画像
- **応用**　凍った窓
- **環境**　Three.js・中間画像と画面合成・交互に使える二枚の描画先
- **Android**　指を離した時や画面回転後に古い軌跡が混入しないか検査
- **スキル**　[S78 時間が残る表面](skills.md#s78)
- **根拠**　[`knowledge/rendering/graphics/threejs-temporal-surfaces/references/ping-pong-accumulation.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-temporal-surfaces/references/ping-pong-accumulation.md#L1)

<a id="v332"></a>

## V332　青い薄暮

Blue hour　**B　新規実装**

低い太陽と冷たい空に暖かい人工光を重ねる。

- **構成**　光源・空気中の粒・露出
- **変える値**　太陽高度・色温度
- **見せ方**　光源を分離
- **応用**　夕方の街
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　事前描画と実時間の違いを分け、暗部の階調を確認
- **スキル**　[S24 天候と時刻の演出](skills.md#s24)
- **根拠**　[`knowledge/blender/blender-weather-fx/references/night-and-moods.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-weather-fx/references/night-and-moods.md#L1)

<a id="v333"></a>

## V333　黄金の時間

Golden hour　**B　新規実装**

低い角度の暖色光で縁と長い陰影を強調する。

- **構成**　光源・空気中の粒・露出
- **変える値**　仰角・露出
- **見せ方**　正午と比較
- **応用**　草原
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　事前描画と実時間の違いを分け、暗部の階調を確認
- **スキル**　[S24 天候と時刻の演出](skills.md#s24)
- **根拠**　[`knowledge/blender/blender-weather-fx/references/night-and-moods.md L16`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-weather-fx/references/night-and-moods.md#L16)

<a id="v334"></a>

## V334　稲光

Lightning flash　**B　新規実装**

短時間の強い光で雲や地面を浮かび上がらせる。

- **構成**　光源・空気中の粒・露出
- **変える値**　強度・長さ
- **見せ方**　時間曲線。点滅は静止比較を優先
- **応用**　嵐
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　点滅を避けて静止した明暗差から確認
- **スキル**　[S24 天候と時刻の演出](skills.md#s24)
- **根拠**　[`knowledge/blender/blender-weather-fx/references/weather-values.md L36`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-weather-fx/references/weather-values.md#L36)

<a id="v335"></a>

## V335　漂う塵

Airborne dust　**B　新規実装**

小粒を風に流し光の当たる範囲で浮かせる。

- **構成**　光源・空気中の粒・露出
- **変える値**　浮遊速・密度
- **見せ方**　光の範囲と粒
- **応用**　室内の光条
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　事前描画と実時間の違いを分け、暗部の階調を確認
- **スキル**　[S24 天候と時刻の演出](skills.md#s24)
- **根拠**　[`knowledge/blender/blender-weather-fx/references/weather-values.md L31`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-weather-fx/references/weather-values.md#L31)

<a id="v336"></a>

## V336　区間を決めた霧

Range fog　**A　コード・設定例**

開始と終了の二つの距離の間で物体を霧色へ近づける。

- **構成**　視線・距離区間・濃度
- **変える値**　開始・終了距離
- **見せ方**　両端に目印
- **応用**　遠景の切替
- **環境**　Three.jsのFog
- **Android**　高い画素比での処理時間と霧の縁の段差を確認
- **スキル**　[S53 空間と描画の基本](skills.md#s53)
- **根拠**　[`.agents/skills/threejs-fundamentals/SKILL.md L87`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-fundamentals/SKILL.md#L87)

<a id="v337"></a>

## V337　不規則な密度の霧

Stochastic tracking　**B　新規実装**

密度の上限を使い不規則な間隔で散乱候補を選ぶ。

- **構成**　視線・距離区間・濃度
- **変える値**　密度上限・標本数
- **見せ方**　候補点を表示
- **応用**　煙の濃淡
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高い画素比での処理時間と霧の縁の段差を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/volume.glsl L110`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/volume.glsl#L110)

<a id="v338"></a>

## V338　空の区画を飛ばす体積描画

Empty-space skipping　**B　新規実装**

密度のない格子を飛び越して雲の部分に計算を集める。

- **構成**　視線・距離区間・濃度
- **変える値**　区画幅・密度範囲
- **見せ方**　通過した箱
- **応用**　疎らな雲
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　高い画素比での処理時間と霧の縁の段差を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/volume.glsl L199`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/volume.glsl#L199)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
