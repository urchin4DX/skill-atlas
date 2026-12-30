# 17　カメラ・操作・特殊空間

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

31件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v404"></a>

## V404　透視投影

Perspective　**A　コード・設定例**

離れた物を小さく写し平行線を奥へ収束させる。

- **構成**　視点・投影面・対象の寸法
- **変える値**　画角・距離
- **見せ方**　視野の角錐
- **応用**　室内
- **環境**　Three.js・カメラと座標変換
- **Android**　縦横回転で余白が消えないか、画角と表示倍率を別々に確認
- **スキル**　[S53 空間と描画の基本](skills.md#s53)
- **根拠**　[`.agents/skills/threejs-fundamentals/SKILL.md L23`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-fundamentals/SKILL.md#L23)

<a id="v405"></a>

## V405　平行投影

Orthographic　**A　コード・設定例**

奥の物も同じ大きさに写す。

- **構成**　視点・投影面・対象の寸法
- **変える値**　表示幅・倍率
- **見せ方**　平行な投影線
- **応用**　部品比較
- **環境**　Three.js・カメラと座標変換
- **Android**　縦横回転で余白が消えないか、画角と表示倍率を別々に確認
- **スキル**　[S53 空間と描画の基本](skills.md#s53)
- **根拠**　[`.agents/skills/threejs-fundamentals/SKILL.md L114`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-fundamentals/SKILL.md#L114)

<a id="v406"></a>

## V406　複数視点

Array camera　**A　コード・設定例**

画面を区切り異なるカメラで同じ物を見る。

- **構成**　視点・投影面・対象の寸法
- **変える値**　視点・分割範囲
- **見せ方**　カメラ位置を俯瞰
- **応用**　三面図
- **環境**　Three.js・カメラと座標変換
- **Android**　画面分割ごとの再描画時間と視認性を比較
- **スキル**　[S53 空間と描画の基本](skills.md#s53)
- **根拠**　[`.agents/skills/threejs-fundamentals/SKILL.md L148`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-fundamentals/SKILL.md#L148)

<a id="v407"></a>

## V407　親子の回転

Hierarchical motion　**A　コード・設定例**

親の移動と子の回転を重ね、中心の異なる動きを作る。

- **構成**　視点・投影面・対象の寸法
- **変える値**　支点・角度
- **見せ方**　座標軸を親子別に
- **応用**　天体の公転
- **環境**　Three.js・カメラと座標変換
- **Android**　縦横回転で余白が消えないか、画角と表示倍率を別々に確認
- **スキル**　[S53 空間と描画の基本](skills.md#s53)
- **根拠**　[`.agents/skills/threejs-fundamentals/SKILL.md L244`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-fundamentals/SKILL.md#L244)

<a id="v408"></a>

## V408　等角投影

Isometric view　**C　組合せ案**

三軸が同じ縮尺になる向きで平行に写す。

- **構成**　視点・投影面・対象の寸法
- **変える値**　軸の向き・縮尺
- **見せ方**　三本の等長線
- **応用**　街の模型
- **環境**　Three.js・カメラと座標変換
- **Android**　縦横回転で余白が消えないか、画角と表示倍率を別々に確認
- **スキル**　[S33 単色の等角図](skills.md#s33)、[S53 空間と描画の基本](skills.md#s53)
- **根拠**　[`.agents/skills/illustration-isometric-mono/SKILL.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/illustration-isometric-mono/SKILL.md#L7)

<a id="v409"></a>

## V409　部品の切断分解図

Exploded cutaway　**C　組合せ案**

切断位置と部品の移動軸を合わせ内部の重なりを開く。

- **構成**　視点・投影面・対象の寸法
- **変える値**　切断高・間隔
- **見せ方**　元の位置を点線に
- **応用**　配管の説明
- **環境**　Three.js・カメラと座標変換
- **Android**　縦横回転で余白が消えないか、画角と表示倍率を別々に確認
- **スキル**　[S34 機構の等角分解図](skills.md#s34)、[S68 断面から作る複雑な形](skills.md#s68)
- **根拠**　[`.agents/skills/illustration-isometric-v2/SKILL.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/illustration-isometric-v2/SKILL.md#L7)

<a id="v410"></a>

## V410　室内の透視線

Interior perspective　**C　組合せ案**

壁と家具の奥行き線を共通の点へ集め隠れる線を消す。

- **構成**　視点・投影面・対象の寸法
- **変える値**　目の高さ・画角
- **見せ方**　補助線を延ばす
- **応用**　部屋の広さ比較
- **環境**　Three.js・カメラと座標変換
- **Android**　縦横回転で余白が消えないか、画角と表示倍率を別々に確認
- **スキル**　[S35 室内透視線画](skills.md#s35)、[S51 視点と撮影演出](skills.md#s51)
- **根拠**　[`.agents/skills/illustration-line-interior/SKILL.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/illustration-line-interior/SKILL.md#L7)

<a id="v411"></a>

## V411　外形に合わせる撮影

Camera fitting　**B　新規実装**

物体の投影端から余白を決めて全体を収める。

- **構成**　視点・投影面・対象の寸法
- **変える値**　余白・焦点距離
- **見せ方**　投影範囲と枠
- **応用**　回転標本
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　縦横回転で余白が消えないか、画角と表示倍率を別々に確認
- **スキル**　[S05 撮影範囲と構図](skills.md#s05)
- **根拠**　[`knowledge/blender/blender-camera-framing/original.md L27`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-camera-framing/original.md#L27)

<a id="v412"></a>

## V412　目印からの視点復元

Camera matching　**B　新規実装**

既知の寸法と画像の点が重なるようカメラを置く。

- **構成**　視点・投影面・対象の寸法
- **変える値**　焦点距離・高さ
- **見せ方**　目印の位置誤差
- **応用**　傾斜地の撮影
- **環境**　Three.js・カメラと座標変換
- **Android**　縦横回転で余白が消えないか、画角と表示倍率を別々に確認
- **スキル**　[S51 視点と撮影演出](skills.md#s51)
- **根拠**　[`knowledge/rendering/graphics/threejs-camera-direction/references/camera-solve-and-real-scale.md L66`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-camera-direction/references/camera-solve-and-real-scale.md#L66)

<a id="v413"></a>

## V413　後方追尾

Chase rig　**B　新規実装**

被写体の大きさに合わせ後方の支持点にカメラを置く。

- **構成**　対象・追尾位置・時間
- **変える値**　距離・高さ
- **見せ方**　追尾点と視線
- **応用**　飛行
- **環境**　Three.js・カメラと座標変換
- **Android**　不規則な描画間隔で酔いやすい急旋回や跳びが出ないか確認
- **スキル**　[S51 視点と撮影演出](skills.md#s51)
- **根拠**　[`knowledge/rendering/graphics/threejs-camera-direction/references/camera-rig-and-cinematic-systems.md L39`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-camera-direction/references/camera-rig-and-cinematic-systems.md#L39)

<a id="v414"></a>

## V414　慣性のある追尾

Spring camera　**B　新規実装**

加速時にばねのように遅れて視点が動く。

- **構成**　対象・追尾位置・時間
- **変える値**　応答時間・減衰
- **見せ方**　理想位置とのずれ
- **応用**　旋回
- **環境**　Three.js・カメラと座標変換
- **Android**　不規則な描画間隔で酔いやすい急旋回や跳びが出ないか確認
- **スキル**　[S51 視点と撮影演出](skills.md#s51)
- **根拠**　[`knowledge/rendering/graphics/threejs-camera-direction/references/camera-rig-and-cinematic-systems.md L69`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-camera-direction/references/camera-rig-and-cinematic-systems.md#L69)

<a id="v415"></a>

## V415　視点の引き渡し

Camera handoff　**B　新規実装**

姿勢と注目点をそろえて横から追尾へ切り替える。

- **構成**　対象・追尾位置・時間
- **変える値**　切替時刻・所要時間
- **見せ方**　両視点の軸
- **応用**　搭乗場面
- **環境**　Three.js・カメラと座標変換
- **Android**　不規則な描画間隔で酔いやすい急旋回や跳びが出ないか確認
- **スキル**　[S51 視点と撮影演出](skills.md#s51)
- **根拠**　[`knowledge/rendering/graphics/threejs-camera-direction/references/camera-rig-and-cinematic-systems.md L190`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-camera-direction/references/camera-rig-and-cinematic-systems.md#L190)

<a id="v416"></a>

## V416　原点を移す広域移動

Floating origin　**B　新規実装**

カメラ近くへ座標の基準を移し遠方の細かな震えを抑える。

- **構成**　対象・追尾位置・時間
- **変える値**　切替距離・区画幅
- **見せ方**　世界座標と局所座標
- **応用**　宇宙航行
- **環境**　Three.js・カメラと座標変換
- **Android**　不規則な描画間隔で酔いやすい急旋回や跳びが出ないか確認
- **スキル**　[S51 視点と撮影演出](skills.md#s51)
- **根拠**　[`knowledge/rendering/graphics/threejs-camera-direction/references/camera-rig-and-cinematic-systems.md L298`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-camera-direction/references/camera-rig-and-cinematic-systems.md#L298)

<a id="v417"></a>

## V417　指先での選択

Ray picking　**A　コード・設定例**

画面の点から伸ばした線で最も手前の物を見つける。

- **構成**　指の座標・操作の基準・対象
- **変える値**　指位置・判定幅
- **見せ方**　光線と交点
- **応用**　部品名表示
- **環境**　Three.js・カメラと座標変換・Raycaster
- **Android**　マウスやキー前提の例はタッチへの割当が必要。指の中断とスクロール競合を確認
- **スキル**　[S56 タッチ操作と選択](skills.md#s56)
- **根拠**　[`.agents/skills/threejs-interaction/SKILL.md L42`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-interaction/SKILL.md#L42)

<a id="v418"></a>

## V418　平面ドラッグ

Plane drag　**A　コード・設定例**

指の光線と固定平面の交点を追わせる。

- **構成**　指の座標・操作の基準・対象
- **変える値**　面の向き・ずれ
- **見せ方**　交点の軌跡
- **応用**　家具配置
- **環境**　Three.js・カメラと座標変換・Raycaster
- **Android**　マウスやキー前提の例はタッチへの割当が必要。指の中断とスクロール競合を確認
- **スキル**　[S56 タッチ操作と選択](skills.md#s56)
- **根拠**　[`.agents/skills/threejs-interaction/SKILL.md L136`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-interaction/SKILL.md#L136)

<a id="v419"></a>

## V419　周回観察

Orbit　**A　コード・設定例**

注目点の周囲を回り距離を変える。

- **構成**　指の座標・操作の基準・対象
- **変える値**　上下角・距離
- **見せ方**　カメラの球面軌道
- **応用**　彫刻観察
- **環境**　Three.js・カメラと座標変換・OrbitControls
- **Android**　マウスやキー前提の例はタッチへの割当が必要。指の中断とスクロール競合を確認
- **スキル**　[S56 タッチ操作と選択](skills.md#s56)
- **根拠**　[`.agents/skills/threejs-interaction/SKILL.md L36`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-interaction/SKILL.md#L36)

<a id="v420"></a>

## V420　地図移動

Map pan　**A　コード・設定例**

地面に沿って注目点をずらす。

- **構成**　指の座標・操作の基準・対象
- **変える値**　移動量・倍率
- **見せ方**　地面上の中心
- **応用**　地形閲覧
- **環境**　Three.js・カメラと座標変換・MapControls
- **Android**　マウスやキー前提の例はタッチへの割当が必要。指の中断とスクロール競合を確認
- **スキル**　[S56 タッチ操作と選択](skills.md#s56)
- **根拠**　[`.agents/skills/threejs-interaction/SKILL.md L188`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-interaction/SKILL.md#L188)

<a id="v421"></a>

## V421　自由飛行

Free flight　**A　コード・設定例**

視線の前後左右と回転を組み合わせて飛ぶ。

- **構成**　指の座標・操作の基準・対象
- **変える値**　移動速・横転速
- **見せ方**　局所軸を表示
- **応用**　星雲
- **環境**　Three.js・カメラと座標変換・FlyControls
- **Android**　マウスやキー前提の例はタッチへの割当が必要。指の中断とスクロール競合を確認
- **スキル**　[S56 タッチ操作と選択](skills.md#s56)
- **根拠**　[`.agents/skills/threejs-interaction/SKILL.md L197`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-interaction/SKILL.md#L197)

<a id="v422"></a>

## V422　一人称視点

First person　**A　コード・設定例**

目の向きに合わせて移動方向を変える。

- **構成**　指の座標・操作の基準・対象
- **変える値**　視線速度・移動速
- **見せ方**　俯瞰経路
- **応用**　建築巡り
- **環境**　Three.js・カメラと座標変換・FirstPersonControls
- **Android**　マウスやキー前提の例はタッチへの割当が必要。指の中断とスクロール競合を確認
- **スキル**　[S56 タッチ操作と選択](skills.md#s56)
- **根拠**　[`.agents/skills/threejs-interaction/SKILL.md L220`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-interaction/SKILL.md#L220)

<a id="v423"></a>

## V423　自由な裏返し

Trackball　**A　コード・設定例**

仮想球を転がすように上下の制限なく回す。

- **構成**　指の座標・操作の基準・対象
- **変える値**　回転感度・慣性
- **見せ方**　上方向の矢印
- **応用**　裏面観察
- **環境**　Three.js・カメラと座標変換・TrackballControls
- **Android**　マウスやキー前提の例はタッチへの割当が必要。指の中断とスクロール競合を確認
- **スキル**　[S56 タッチ操作と選択](skills.md#s56)
- **根拠**　[`.agents/skills/threejs-interaction/SKILL.md L293`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-interaction/SKILL.md#L293)

<a id="v424"></a>

## V424　操作軸による変形

Transform gizmo　**A　コード・設定例**

軸ごとのつまみで位置、回転、大きさを変える。

- **構成**　指の座標・操作の基準・対象
- **変える値**　軸・操作種
- **見せ方**　局所軸と世界軸
- **応用**　組立
- **環境**　Three.js・カメラと座標変換・TransformControls・タッチ入力の変換
- **Android**　マウスやキー前提の例はタッチへの割当が必要。指の中断とスクロール競合を確認
- **スキル**　[S56 タッチ操作と選択](skills.md#s56)
- **根拠**　[`.agents/skills/threejs-interaction/SKILL.md L316`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-interaction/SKILL.md#L316)

<a id="v425"></a>

## V425　範囲選択

Box selection　**A　コード・設定例**

画面の長方形を空間に伸ばして複数物体を拾う。

- **構成**　指の座標・操作の基準・対象
- **変える値**　始点・終点
- **見せ方**　選択領域を透過
- **応用**　群れの比較
- **環境**　Three.js・カメラと座標変換・SelectionBox・タッチ入力の変換
- **Android**　マウスやキー前提の例はタッチへの割当が必要。指の中断とスクロール競合を確認
- **スキル**　[S56 タッチ操作と選択](skills.md#s56)
- **根拠**　[`.agents/skills/threejs-interaction/SKILL.md L410`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-interaction/SKILL.md#L410)

<a id="v426"></a>

## V426　曲面を等速で歩く

Surface walking　**B　新規実装**

曲面の伸び方を測って座標上の一歩を調整する。

- **構成**　局所軸・視点・移動を許す境界
- **変える値**　歩幅・曲率
- **見せ方**　等時間ごとの足跡
- **応用**　ねじれた道
- **環境**　Three.js・カメラと座標変換
- **Android**　高速移動時にすり抜けないか、連続操作中の視点の跳びを確認
- **スキル**　[S46 特殊空間の移動](skills.md#s46)
- **根拠**　[`knowledge/production-history/10D/space.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/space.md#L7)

<a id="v427"></a>

## V427　反転面の追従姿勢

Parallel transport　**B　新規実装**

前の右方向を新しい面へ運び、継ぎ目で視界が急反転するのを防ぐ。

- **構成**　局所軸・視点・移動を許す境界
- **変える値**　回転速度・視線角
- **見せ方**　一周前後の三軸
- **応用**　壺の内外移動
- **環境**　Three.js・カメラと座標変換
- **Android**　高速移動時にすり抜けないか、連続操作中の視点の跳びを確認
- **スキル**　[S46 特殊空間の移動](skills.md#s46)
- **根拠**　[`knowledge/production-history/10D/space.md L9`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/space.md#L9)

<a id="v428"></a>

## V428　多重鏡空間

Mirror lattice　**B　新規実装**

隣の部屋を軸ごとに反転して並べ、鏡の奥に部屋を繰り返す。

- **構成**　実室・格子番号・軸別の反転
- **変える値**　反復範囲・部屋寸法
- **見せ方**　実室と反転像を別色
- **応用**　無限廊下
- **環境**　Three.js・カメラと座標変換・反転用の複製または反復描画
- **Android**　反復範囲を増やしたときの描画回数と遠方の欠けを測る
- **スキル**　[S46 特殊空間の移動](skills.md#s46)
- **根拠**　[`knowledge/production-history/10D/space.md L21`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/space.md#L21)

<a id="v429"></a>

## V429　鏡像の視線補正

Reflected view vectors　**B　新規実装**

反転した場所に合わせて視線依存の光の向きも戻す。

- **構成**　局所軸・視点・移動を許す境界
- **変える値**　反転軸・観測角
- **見せ方**　補正前後の光点
- **応用**　合わせ鏡の金属
- **環境**　Three.js・カメラと座標変換
- **Android**　高速移動時にすり抜けないか、連続操作中の視点の跳びを確認
- **スキル**　[S46 特殊空間の移動](skills.md#s46)
- **根拠**　[`knowledge/production-history/10D/space.md L30`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/space.md#L30)

<a id="v430"></a>

## V430　身体の接触範囲

Swept cylinder　**B　新規実装**

身長内にある障害面を切り出し、移動中の接触候補を調べる。

- **構成**　局所軸・視点・移動を許す境界
- **変える値**　身長・半径・速度
- **見せ方**　移動前後の円柱
- **応用**　彫刻回廊
- **環境**　Three.js・カメラと座標変換
- **Android**　高速移動時にすり抜けないか、連続操作中の視点の跳びを確認
- **スキル**　[S46 特殊空間の移動](skills.md#s46)
- **根拠**　[`knowledge/production-history/10D/space.md L17`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/space.md#L17)

<a id="v431"></a>

## V431　通過できる開口

Clearance portal　**B　新規実装**

穴の内側から身体半径と余白を引き、中心が通れる範囲を示す。

- **構成**　局所軸・視点・移動を許す境界
- **変える値**　辺数・半径・余白
- **見せ方**　外形と有効域
- **応用**　大きさが変わる扉
- **環境**　Three.js・カメラと座標変換
- **Android**　高速移動時にすり抜けないか、連続操作中の視点の跳びを確認
- **スキル**　[S46 特殊空間の移動](skills.md#s46)
- **根拠**　[`knowledge/production-history/10D/space.md L19`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/space.md#L19)

<a id="v432"></a>

## V432　壁際の視界

Camera clearance　**C　組合せ案**

カメラ中心と撮影範囲の手前の面を壁と照合し、欠ける場所を特定する。

- **構成**　壁の三角面・カメラ中心・投影の近面
- **変える値**　壁距離・近面位置
- **見せ方**　交差三角形を着色
- **応用**　狭い通路の検査
- **環境**　Three.js・カメラと座標変換
- **Android**　高速移動時にすり抜けないか、連続操作中の視点の跳びを確認
- **スキル**　[S26 ゲームの不具合診断](skills.md#s26)、[S46 特殊空間の移動](skills.md#s46)
- **根拠**　[`knowledge/production-history/10D/decisions.md L12`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/decisions.md#L12)

<a id="v433"></a>

## V433　局所座標の表示

Local axes　**A　コード・設定例**

物体と一緒に三色の軸を動かし、回転や原点を見せる。

- **構成**　軸・視線・観察対象
- **変える値**　軸長・親の姿勢
- **見せ方**　空間全体の軸と比較
- **応用**　蝶の支点
- **環境**　Three.js・カメラと座標変換
- **Android**　狭い画面で線が重なる位置と表示の倍率を確認
- **スキル**　[S53 空間と描画の基本](skills.md#s53)、[S19 立体シーンの整理](skills.md#s19)
- **根拠**　[`.agents/skills/threejs-fundamentals/SKILL.md L274`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-fundamentals/SKILL.md#L274)

<a id="v434"></a>

## V434　薄レンズの光線

Thin lens　**A　GLSL関数**

レンズ上の異なる点から焦点へ光線を飛ばし、焦点外でずれを作る。

- **構成**　軸・視線・観察対象
- **変える値**　開口径・ピント位置
- **見せ方**　光線の束
- **応用**　小物の接写
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・カメラ行列・レンズ上の標本と光線の積算
- **Android**　開口内の標本数とざらつき、描画時間の関係を測る
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/camera.glsl L28`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/camera.glsl#L28)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
