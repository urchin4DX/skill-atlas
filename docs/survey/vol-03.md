# 03　高次元・反転・数理造形

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

17件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v056"></a>

## V056　五次元時空線

Five-dimensional orbits　**B　新規実装**

五つの成分を二つの平面で回し、三方向に混ぜ直すと閉じた線がほどけるように動く。

- **構成**　閉曲線・五成分の回転・断面
- **変える値**　巻数・位相・投影比
- **見せ方**　元の成分を波形で並べる
- **応用**　発光する管の群れ
- **環境**　Three.js・頂点と面の生成・周期ごとの位置列または計算式
- **Android**　頂点数×位相数で増える変形データと式を計算し直す時間を比較
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/math.md L5`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/math.md#L5)

<a id="v057"></a>

## V057　ねじれの閉じる管

Periodic frame transport　**B　新規実装**

断面の向きを運び、一周後のずれを全区間と時間に配って継ぎ目を消す。

- **構成**　高次元の点列・投影または切断・接続情報
- **変える値**　断面角数・補正率
- **見せ方**　始端と終端の印
- **応用**　結び目の変形ループ
- **環境**　Three.js・頂点と面の生成
- **Android**　再計算時間と頂点データ量を分け、特異点付近の数値誤差も検査
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/math.md L12`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/math.md#L12)

<a id="v058"></a>

## V058　超立方体の切断

Tesseract slice　**B　新規実装**

四次元の辺と切断面が交わる点を集め、立体の面を張り直す。頂点数まで変わる。

- **構成**　16頂点・32辺・切断面・交点
- **変える値**　切断距離・傾き
- **見せ方**　元の立方体ごとに面を着色
- **応用**　断面が生まれる展示
- **環境**　Three.js・頂点と面の生成・4次元のセルと交点計算
- **Android**　頂点を通る瞬間に面が消えないか、交点の重複と更新停止を確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/math.md L39`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/math.md#L39)

<a id="v059"></a>

## V059　ホップの連環

Hopf fibration　**B　新規実装**

四次元の円を三次元へ写し、三点から再び円を求めて等間隔に並べる。

- **構成**　基点・四次元の円・投影した円
- **変える値**　緯度・方位・線径
- **見せ方**　基点と輪を同色に
- **応用**　鎖状の装飾
- **環境**　Three.js・頂点と面の生成・4成分の円と射影計算
- **Android**　投影の分母がゼロに近づく所で線の飛びを確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/math.md L33`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/math.md#L33)

<a id="v060"></a>

## V060　クラインの壺

Klein bottle　**B　新規実装**

曲線に沿う管の端を反転してつなぐ。一部が交差しても別の面として続く。

- **構成**　中心線・横断方向・反転する端
- **変える値**　管径・経路
- **見せ方**　交差部を二色に
- **応用**　曲面歩行
- **環境**　Three.js・頂点と面の生成
- **Android**　裏面の消失、継ぎ目の光の反転、拡大時の穴を確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/math.md L28`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/math.md#L28)

<a id="v061"></a>

## V061　メビウスの帯

Möbius strip　**B　新規実装**

半回転させた帯の幅方向を逆につなぎ、縁が一本になる。

- **構成**　中心線・横断方向・反転する端
- **変える値**　幅・輪の半径
- **見せ方**　縁を一周追跡
- **応用**　反転する回廊
- **環境**　Three.js・頂点と面の生成
- **Android**　裏面の消失、継ぎ目の光の反転、拡大時の穴を確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/math.md L29`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/math.md#L29)

<a id="v062"></a>

## V062　ヘキサチューブル

Hexatubel　**B　新規実装**

立方体と八面体を交互に内接させると小さい骨格が中心に重なる。

- **構成**　外形・接合点・内側の境界
- **変える値**　層数・棒径
- **見せ方**　接触点を拡大
- **応用**　透明球を重ねた模型
- **環境**　Three.js・頂点と面の生成
- **Android**　細い棒や段のちらつきと重なった面の深度差を確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/forms.md L5`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/forms.md#L5)

<a id="v063"></a>

## V063　マカバの線組

Merkaba frame　**B　新規実装**

反転した二つの四面体の辺が空間で交わる箇所だけ色をつなぐ。

- **構成**　外形・接合点・内側の境界
- **変える値**　半径・交点前後幅
- **見せ方**　投影上の交差と実交点を分離
- **応用**　金属線の組物
- **環境**　Three.js・頂点と面の生成
- **Android**　細い棒や段のちらつきと重なった面の深度差を確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/forms.md L15`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/forms.md#L15)

<a id="v064"></a>

## V064　星形の殻

Stellated shell　**B　新規実装**

外端と交点を三角面で閉じ、線組に量感を与える。

- **構成**　外形・接合点・内側の境界
- **変える値**　外径・稜幅
- **見せ方**　透かして面の向きを確認
- **応用**　結晶の反射
- **環境**　Three.js・頂点と面の生成
- **Android**　細い棒や段のちらつきと重なった面の深度差を確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/forms.md L19`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/forms.md#L19)

<a id="v065"></a>

## V065　装飾鍵の段彫り

Stepped key relief　**B　新規実装**

各辺を等距離だけ内側へ移し、歯の幅に沿って段をつなぐ。

- **構成**　外形・接合点・内側の境界
- **変える値**　縁幅・段差
- **見せ方**　一様縮小との差
- **応用**　透かし彫り
- **環境**　Three.js・頂点と面の生成
- **Android**　細い棒や段のちらつきと重なった面の深度差を確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/forms.md L21`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/forms.md#L21)

<a id="v066"></a>

## V066　蝶の開閉軸

Butterfly hinges　**B　新規実装**

前後の翅を胴から分け、初期角に左右逆の回転を足す。

- **構成**　基準座標・輪郭・部品の配置
- **変える値**　開き角・周期
- **見せ方**　支点と回転弧
- **応用**　扇の機構
- **環境**　Three.js・頂点と面の生成
- **Android**　縮小した画面で輪郭線と隣接部品が混ざらないか確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/forms.md L33`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/forms.md#L33)

<a id="v067"></a>

## V067　卵形の殻

Ovoid shell　**B　新規実装**

球の高さに応じて横幅を変え、片端だけ細くする。

- **構成**　基準座標・輪郭・部品の配置
- **変える値**　伸長率・先細り
- **見せ方**　高さ別の水平円
- **応用**　種子と器
- **環境**　Three.js・頂点と面の生成
- **Android**　縮小した画面で輪郭線と隣接部品が混ざらないか確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/forms.md L39`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/forms.md#L39)

<a id="v068"></a>

## V068　反りと切れ込みの翼

Scalloped wing　**B　新規実装**

前縁と後縁を結び、後縁だけを周期的に刻む。

- **構成**　基準座標・輪郭・部品の配置
- **変える値**　反り・厚さ・刻み数
- **見せ方**　前後縁と断面
- **応用**　鳥の翼やひれ
- **環境**　Three.js・頂点と面の生成
- **Android**　縮小した画面で輪郭線と隣接部品が混ざらないか確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/forms.md L43`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/forms.md#L43)

<a id="v069"></a>

## V069　ネッカーの立方体

Necker cube　**B　新規実装**

同じ線の配置から手前の解釈が入れ替わる。立体を回して曖昧さを解く。

- **構成**　二つの四角形・対応辺・視点
- **変える値**　投影方向・回転
- **見せ方**　線画と立体を並置
- **応用**　錯視の解説
- **環境**　Three.js・頂点と面の生成
- **Android**　縮小した画面で輪郭線と隣接部品が混ざらないか確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/outputs.md L5`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/outputs.md#L5)

<a id="v070"></a>

## V070　放射曼荼羅

Radial mandala　**B　新規実装**

扇形の境界で隣の枝と接点を共有し継ぎ目のない装飾を作る。

- **構成**　基準座標・輪郭・部品の配置
- **変える値**　扇数・波数
- **見せ方**　一扇と接点だけ表示
- **応用**　広場の床
- **環境**　Three.js・頂点と面の生成
- **Android**　縮小した画面で輪郭線と隣接部品が混ざらないか確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/math.md L21`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/math.md#L21)

<a id="v071"></a>

## V071　段状の放射建築

Radial terraces　**B　新規実装**

器形の断面を回し、円周ごとに部品数を変える。

- **構成**　基準座標・輪郭・部品の配置
- **変える値**　段高・列数
- **見せ方**　各段の弦長を表示
- **応用**　円形劇場
- **環境**　Three.js・頂点と面の生成
- **Android**　縮小した画面で輪郭線と隣接部品が混ざらないか確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)
- **根拠**　[`knowledge/geometry/10C/math.md L22`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/math.md#L22)

<a id="v072"></a>

## V072　立体街区と平面図

Linked city plan　**C　組合せ案**

同じ敷地座標から建物を立て、真上の図に差分を重ねる。

- **構成**　基準座標・輪郭・部品の配置
- **変える値**　縮尺・高さ
- **見せ方**　建物と地図に同じ番号
- **応用**　改築前後の比較
- **環境**　Three.js・頂点と面の生成
- **Android**　縮小した画面で輪郭線と隣接部品が混ざらないか確認
- **スキル**　[S39 数理造形と共通設計](skills.md#s39)、[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/geometry/10C/outputs.md L15`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/geometry/10C/outputs.md#L15)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
