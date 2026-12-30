# 16　動作・変形・物理

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

35件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v369"></a>

## V369　位置の補間

Position track　**A　コード・設定例**

指定した時刻の点を結び物体を移動させる。

- **構成**　対象・時刻・変化する属性
- **変える値**　時刻・座標
- **見せ方**　軌跡と通過点
- **応用**　跳ねる模型
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L73`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L73)

<a id="v370"></a>

## V370　姿勢の補間

Quaternion rotation　**A　コード・設定例**

回転した姿勢の間を滑らかにつなぐ。

- **構成**　対象・時刻・変化する属性
- **変える値**　軸・終角
- **見せ方**　姿勢軸の列
- **応用**　扉の開閉
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L77`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L77)

<a id="v371"></a>

## V371　色の時間変化

Color track　**A　コード・設定例**

二つの色の間を時刻で移る。

- **構成**　対象・時刻・変化する属性
- **変える値**　色・所要時間
- **見せ方**　色の時間帯
- **応用**　警告灯
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L84`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L84)

<a id="v372"></a>

## V372　透明度の変化

Opacity track　**A　コード・設定例**

見える割合を連続して減らし消す。透明設定も必要。

- **構成**　対象・時刻・変化する属性
- **変える値**　開始値・尺
- **見せ方**　背景と重ねる
- **応用**　場面の入替
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L70`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L70)

<a id="v373"></a>

## V373　往復運動

Ping-pong loop　**A　コード・設定例**

端に来た動きを逆向きにたどる。

- **構成**　対象・時刻・変化する属性
- **変える値**　回数・再生速度
- **見せ方**　往路と復路を別色
- **応用**　振り子
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L161`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L161)

<a id="v374"></a>

## V374　動作の乗り換え

Crossfade　**A　コード・設定例**

一つの姿勢を弱めつつ次を強める。

- **構成**　対象・時刻・変化する属性
- **変える値**　移行時間・速度
- **見せ方**　二動作の比率
- **応用**　静止から歩行
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L181`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L181)

<a id="v375"></a>

## V375　動作の配合

Weighted blend　**A　コード・設定例**

複数の動作の影響を同時に足し合わせる。

- **構成**　対象・時刻・変化する属性
- **変える値**　重み・時刻
- **見せ方**　単独と混合を比較
- **応用**　歩きと走りの中間
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L351`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L351)

<a id="v376"></a>

## V376　差分動作

Additive motion　**A　コード・設定例**

基準姿勢からのずれだけを別の動きに加える。

- **構成**　対象・時刻・変化する属性
- **変える値**　基準時刻・強度
- **見せ方**　差分の骨だけ
- **応用**　歩きながら上を向く
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L370`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L370)

<a id="v377"></a>

## V377　形の連続変化

Morph targets　**A　コード・設定例**

同じ番号の頂点を目標位置に近づけて輪郭を変える。

- **構成**　対象・時刻・変化する属性
- **変える値**　変形比・対象
- **見せ方**　対応点を線で結ぶ
- **応用**　つぼみの開花
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L106`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L106)

<a id="v378"></a>

## V378　保存した動作の再生

Clip playback　**A　コード・設定例**

モデルに収めた時間変化を対応する部品に割り当てる。

- **構成**　対象・時刻・変化する属性
- **変える値**　動作番号・速度
- **見せ方**　対象の階層を表示
- **応用**　機械の組立
- **環境**　Three.js・時間更新と対象の姿勢または材質・GLTFLoaderと動作付きデータ
- **Android**　表示復帰時に経過時間が飛ばないか、更新処理の時間と併せて確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)、[S59 外部モデルと画像の読込](skills.md#s59)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L204`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L204)

<a id="v379"></a>

## V379　骨で曲がる表面

Skinning　**B　新規実装**

近くの複数の骨への追従率で頂点を動かす。

- **構成**　初期姿勢・変形の拘束・結果の記録
- **変える値**　骨角度・追従比
- **見せ方**　骨と重みの分布
- **応用**　肘の曲げ伸ばし
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　再生データの転送量と読み戻し後の関節や布のずれを確認
- **スキル**　[S06 骨格と関節の設定](skills.md#s06)、[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`knowledge/blender/blender-character-rigging/original.md L30`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-character-rigging/original.md#L30)

<a id="v380"></a>

## V380　左右別の表情

Asymmetric face　**B　新規実装**

変形量を顔の左右で分け片側だけ動かす。

- **構成**　初期姿勢・変形の拘束・結果の記録
- **変える値**　左右の量・境界
- **見せ方**　左右別の差分
- **応用**　片目を閉じる
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　再生データの転送量と読み戻し後の関節や布のずれを確認
- **スキル**　[S11 顔の変形差分](skills.md#s11)
- **根拠**　[`knowledge/blender/blender-facial-shapekeys/original.md L27`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-facial-shapekeys/original.md#L27)

<a id="v381"></a>

## V381　別の骨格への動作移し

Retargeting　**B　新規実装**

対応する骨の初期姿勢を合わせて動きを移す。

- **構成**　初期姿勢・変形の拘束・結果の記録
- **変える値**　対応骨・体格比
- **見せ方**　二つの骨格を重ねる
- **応用**　異なる体格の歩行
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　再生データの転送量と読み戻し後の関節や布のずれを確認
- **スキル**　[S03 動きの設計と固定](skills.md#s03)
- **根拠**　[`knowledge/blender/blender-animation/original.md L37`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-animation/original.md#L37)

<a id="v382"></a>

## V382　剛体の落下

Rigid bodies　**B　新規実装**

形を保つ物体の重さと衝突で軌道を変える。

- **構成**　剛体・衝突形・重力
- **変える値**　質量・弾み・刻み
- **見せ方**　衝突形状を表示
- **応用**　積み木の崩れ
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　再生データの転送量と読み戻し後の関節や布のずれを確認
- **スキル**　[S21 物理運動の事前計算](skills.md#s21)
- **根拠**　[`knowledge/blender/blender-simulation/original.md L32`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-simulation/original.md#L32)

<a id="v383"></a>

## V383　固定した布のたるみ

Draped fabric　**B　新規実装**

固定点以外を重力で動かし伸びや曲げに抵抗させる。

- **構成**　初期姿勢・変形の拘束・結果の記録
- **変える値**　固定箇所・硬さ
- **見せ方**　計算用の網
- **応用**　カーテン
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　再生データの転送量と読み戻し後の関節や布のずれを確認
- **スキル**　[S21 物理運動の事前計算](skills.md#s21)
- **根拠**　[`knowledge/blender/blender-simulation/original.md L39`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-simulation/original.md#L39)

<a id="v384"></a>

## V384　毛の遅れ

Hair dynamics　**B　新規実装**

根元を固定し先が少し遅れて追う。

- **構成**　初期姿勢・変形の拘束・結果の記録
- **変える値**　曲げ抵抗・減衰
- **見せ方**　根と先の軌跡
- **応用**　なびく髪
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　再生データの転送量と読み戻し後の関節や布のずれを確認
- **スキル**　[S21 物理運動の事前計算](skills.md#s21)
- **根拠**　[`knowledge/blender/blender-simulation/original.md L39`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-simulation/original.md#L39)

<a id="v385"></a>

## V385　つまめる布

Cloth grabbing　**D　追加要件あり**

近くの点を引き周囲の長さ制約を解き直す。

- **構成**　計算用の点や格子・相互作用・描画面
- **変える値**　把持半径・伸び
- **見せ方**　固定点と張力
- **応用**　引かれる旗
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認・布の拘束計算と指位置の変換
- **Android**　入力遅延と計算の反復回数を測り、端末の機能上限を照合
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-cloth-system.md L142`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-cloth-system.md#L142)

<a id="v386"></a>

## V386　手でなでる毛

Interactive fur　**D　追加要件あり**

前の位置と根の拘束から毛の動きを求め手の接触で倒す。

- **構成**　計算用の点や格子・相互作用・描画面
- **変える値**　毛長・反発
- **見せ方**　案内毛と接触球
- **応用**　毛皮
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認・WebGPU専用の毛の計算と接触判定
- **Android**　入力遅延と計算の反復回数を測り、端末の機能上限を照合
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-fur-system.md L62`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-fur-system.md#L62)

<a id="v387"></a>

## V387　裂ける布

Tearable denim　**D　追加要件あり**

力が限界を超えたつながりを外し繊維を残す。

- **構成**　計算用の点や格子・相互作用・描画面
- **変える値**　破断強度・把持点
- **見せ方**　切れた辺を表示
- **応用**　ほつれ
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認・破断を扱う力学計算と専用描画
- **Android**　入力遅延と計算の反復回数を測り、端末の機能上限を照合
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-tearable-denim.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-tearable-denim.md#L1)

<a id="v388"></a>

## V388　燃え進む紙

Burning paper　**D　追加要件あり**

格子上で熱と燃料の変化を追い縁の巻きと炎を連動させる。

- **構成**　計算用の点や格子・相互作用・描画面
- **変える値**　着火点・燃焼速度
- **見せ方**　燃料と熱の分布
- **応用**　焦げ跡
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認・資料の方式ではシェーダー段ごとに記憶バッファ10本
- **Android**　必要なバッファ数が端末の上限を超えないか実行前に照合
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-paper-burning.md L28`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-paper-burning.md#L28)

<a id="v389"></a>

## V389　弾むゼリー

Soft jelly　**D　追加要件あり**

内部の体積と形を保つ制約で押した後の揺れを解く。

- **構成**　計算用の点や格子・相互作用・描画面
- **変える値**　弾性・減衰
- **見せ方**　内部格子
- **応用**　透ける弾性体
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認・CPU側の弾性体と光線計算、WebGPU・TSL材質
- **Android**　CPUの物理計算とGPUの透過処理を分けて測定
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/softbody-jelly.md L55`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/softbody-jelly.md#L55)

<a id="v390"></a>

## V390　段階的な発射

Launch phases　**B　新規実装**

離床から上昇へ時間区間ごとに加速度を変える。

- **構成**　基準軸・運動の段階・速度
- **変える値**　区間長・加速
- **見せ方**　速度グラフ
- **応用**　ロケット
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　フレーム間隔が伸びた時の接続誤差と振動を確認
- **スキル**　[S65 数式で動かす機構](skills.md#s65)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md L40`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md#L40)

<a id="v391"></a>

## V391　惑星に沿う旋回

Gravity turn　**B　新規実装**

惑星中心からの上向きを基準に進行方向を傾ける。

- **構成**　基準軸・運動の段階・速度
- **変える値**　半径・旋回時刻
- **見せ方**　接線と進路
- **応用**　軌道投入
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　フレーム間隔が伸びた時の接続誤差と振動を確認
- **スキル**　[S65 数式で動かす機構](skills.md#s65)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md L87`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md#L87)

<a id="v392"></a>

## V392　段の切り離し

Stage separation　**B　新規実装**

親の移動を受け継ぎ分離方向の速度を足す。

- **構成**　基準軸・運動の段階・速度
- **変える値**　時刻・押出速度
- **見せ方**　親子の軌跡
- **応用**　分離カプセル
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　フレーム間隔が伸びた時の接続誤差と振動を確認
- **スキル**　[S65 数式で動かす機構](skills.md#s65)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md L151`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md#L151)

<a id="v393"></a>

## V393　機体の振動と横転

Shake and roll　**B　新規実装**

進行の座標に細かな振れと回転を加える。

- **構成**　基準軸・運動の段階・速度
- **変える値**　振幅・回転率
- **見せ方**　カメラ固定で比較
- **応用**　乱気流
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　フレーム間隔が伸びた時の接続誤差と振動を確認
- **スキル**　[S65 数式で動かす機構](skills.md#s65)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md L129`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md#L129)

<a id="v394"></a>

## V394　回転ドッキング

Spin docking　**B　新規実装**

相手の回転を基準に正面と横のずれを別々に縮める。

- **構成**　基準軸・運動の段階・速度
- **変える値**　角速度・接近距離
- **見せ方**　二つの接続軸
- **応用**　回転ステーション
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　フレーム間隔が伸びた時の接続誤差と振動を確認
- **スキル**　[S65 数式で動かす機構](skills.md#s65)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md#L1)

<a id="v395"></a>

## V395　ばねで吸い付く接続

Spring lock　**B　新規実装**

距離に応じて引き戻し速度を減衰させ最後に固定する。

- **構成**　基準軸・運動の段階・速度
- **変える値**　ばね強度・減衰
- **見せ方**　誤差の時間曲線
- **応用**　磁石式組立
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　フレーム間隔が伸びた時の接続誤差と振動を確認
- **スキル**　[S65 数式で動かす機構](skills.md#s65)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md L251`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md#L251)

<a id="v396"></a>

## V396　剥がれる外板

Peeling panels　**B　新規実装**

一端から時間差で拘束を解いて部品を飛ばす。

- **構成**　基準軸・運動の段階・速度
- **変える値**　解放順・角速度
- **見せ方**　残る支点
- **応用**　分解演出
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　フレーム間隔が伸びた時の接続誤差と振動を確認
- **スキル**　[S65 数式で動かす機構](skills.md#s65)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md L280`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-animation/references/procedural-motion-and-docking-systems.md#L280)

<a id="v397"></a>

## V397　波打つメッシュ

Vertex displacement　**A　コード・設定例**

時刻と位置で頂点をずらし輪郭そのものを変える。

- **構成**　形と属性・時間や姿勢の指定
- **変える値**　振幅・波長
- **見せ方**　元の網を重ねる
- **応用**　旗の波
- **環境**　Three.js・時間更新と対象の姿勢または材質・頂点シェーダーと分割面
- **Android**　停止と再開でずれる時刻、変形後に画面端で消える面を確認
- **スキル**　[S75 シェーダーの組み込み](skills.md#s75)
- **根拠**　[`.agents/skills/threejs-shaders/SKILL.md L183`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-shaders/SKILL.md#L183)

<a id="v398"></a>

## V398　継ぎ目のない周期運動

Seamless phase loop　**C　組合せ案**

共通の進行率で整数回の振動を重ね始点へ戻す。

- **構成**　形と属性・時間や姿勢の指定
- **変える値**　周期・振動数比
- **見せ方**　開始と終端を重ねる
- **応用**　呼吸する建築
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　停止と再開でずれる時刻、変形後に画面端で消える面を確認
- **スキル**　[S27 再現できる生成アート](skills.md#s27)、[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`knowledge/procedural-art/genart.md L205`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/genart.md#L205)

<a id="v399"></a>

## V399　場面と連動する光

Scene envelope　**C　組合せ案**

場面の進行率で光の出入りを決める。音との関係は文章のみ。

- **構成**　場面表・進行率・光量
- **変える値**　尺・光の立ち上がり
- **見せ方**　無音の時間図
- **応用**　門の開放
- **環境**　Three.js・時間更新と対象の姿勢または材質・映像用の時刻表のみ
- **Android**　復帰時に場面時計が飛ばないか確認。音の再生は範囲外
- **スキル**　[S02 映像と音の時間設計](skills.md#s02)、[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/audio.md L17`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/audio.md#L17)

<a id="v400"></a>

## V400　着地点からの一回の展開

Contact trigger　**C　組合せ案**

接地と領域進入で一度だけ展開し外へ出て解除する。

- **構成**　床の範囲・接地状態・一度だけ発火する印
- **変える値**　有効半径・展開時間
- **見せ方**　接地範囲と時刻
- **応用**　床の切替。同期発火は未採否
- **環境**　Three.js・時間更新と対象の姿勢または材質・接地イベントのみ
- **Android**　連続した接触で展開が重複しないか確認。音は扱わない
- **スキル**　[S02 映像と音の時間設計](skills.md#s02)、[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/audio.md L12`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/audio.md#L12)

<a id="v401"></a>

## V401　コマ送りの動作

Stepped motion　**A　コード・設定例**

次の指定時刻まで同じ値を保ち、瞬時に切り替える。

- **構成**　形と属性・時間や姿勢の指定
- **変える値**　間隔・姿勢
- **見せ方**　時間軸に段差を表示
- **応用**　人形アニメ
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　停止と再開でずれる時刻、変形後に画面端で消える面を確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L101`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L101)

<a id="v402"></a>

## V402　部品の出現

Visibility track　**A　コード・設定例**

指定時刻に表示と非表示を切り替える。

- **構成**　形と属性・時間や姿勢の指定
- **変える値**　時刻・順番
- **見せ方**　時間ごとの部品表
- **応用**　組立手順
- **環境**　Three.js・時間更新と対象の姿勢または材質
- **Android**　停止と再開でずれる時刻、変形後に画面端で消える面を確認
- **スキル**　[S47 動きの再生と合成](skills.md#s47)
- **根拠**　[`.agents/skills/threejs-animation/SKILL.md L87`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-animation/SKILL.md#L87)

<a id="v403"></a>

## V403　毛の生える向き

Fur grooming　**B　新規実装**

面に根を散布し一定の流れに沿って先細りの帯を向ける。

- **構成**　形と属性・時間や姿勢の指定
- **変える値**　毛の密度・長さ
- **見せ方**　根と方向を表示
- **応用**　短毛
- **環境**　Three.js・頂点と面の生成
- **Android**　停止と再開でずれる時刻、変形後に画面端で消える面を確認
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-fur-system.md L39`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-fur-system.md#L39)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
