# 01　基本形と面の構造

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

29件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v001"></a>

## V001　直方体

Box　**A　コード・設定例**

六つの面を直角につなぎ、辺の比で板から柱まで変わる。

- **構成**　中心・断面・頂点・面
- **変える値**　幅・高さ・奥行き
- **見せ方**　三方向の寸法線
- **応用**　階層配置で街区
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L42`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L42)

<a id="v002"></a>

## V002　球体

Sphere　**A　コード・設定例**

緯線を経度方向につなぎ、極ほど網目が集まる。

- **構成**　中心・断面・頂点・面
- **変える値**　半径・緯度分割
- **見せ方**　極の三角形を拡大
- **応用**　環境反射の見本球
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L43`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L43)

<a id="v003"></a>

## V003　半球と縦割り球

Partial sphere　**A　コード・設定例**

緯度か経度の生成範囲を狭めて開いた縁を作る。

- **構成**　中心・断面・頂点・面
- **変える値**　始角・掃引角
- **見せ方**　切り口を並べる
- **応用**　透過ドーム
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L44`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L44)

<a id="v004"></a>

## V004　分割平面

Subdivided plane　**A　コード・設定例**

格子を三角形に分け、動かせる点を増やす。

- **構成**　中心・断面・頂点・面
- **変える値**　縦横の分割
- **見せ方**　対角線を表示
- **応用**　波面の土台
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L46`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L46)

<a id="v005"></a>

## V005　円盤と扇

Circular sector　**A　コード・設定例**

中心から縁へ三角形を張り、角度で扇が開く。

- **構成**　中心・断面・頂点・面
- **変える値**　半径・角度
- **見せ方**　扇の骨
- **応用**　回転ゲージ
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L47`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L47)

<a id="v006"></a>

## V006　平たい輪

Annulus　**A　コード・設定例**

内外の円を面で渡し、中心を空ける。

- **構成**　中心・断面・頂点・面
- **変える値**　内径・外径
- **見せ方**　二つの境界線
- **応用**　惑星の環
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L54`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L54)

<a id="v007"></a>

## V007　円柱と角柱

Prism and cylinder　**A　コード・設定例**

上下の多角形を結ぶ。辺を増やすと丸柱に近づく。

- **構成**　中心・断面・頂点・面
- **変える値**　辺数・上下径
- **見せ方**　上面を比較
- **応用**　列柱と塔
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L48`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L48)

<a id="v008"></a>

## V008　円錐

Cone　**A　コード・設定例**

底の縁を一点に集めて尖らせる。

- **構成**　中心・断面・頂点・面
- **変える値**　高さ・底径
- **見せ方**　母線を表示
- **応用**　屋根と光の範囲
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L50`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L50)

<a id="v009"></a>

## V009　カプセル

Capsule　**A　コード・設定例**

筒の両端を半球で閉じる。

- **構成**　中心・断面・頂点・面
- **変える値**　直線部長・半径
- **見せ方**　端と胴を別色
- **応用**　身体の衝突範囲
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L60`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L60)

<a id="v010"></a>

## V010　円環と弧

Torus　**A　コード・設定例**

円形の断面を軸の周りに運ぶ。

- **構成**　中心・断面・頂点・面
- **変える値**　主半径・管径・周角
- **見せ方**　断面を数枚表示
- **応用**　アーチの骨組み
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L51`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L51)

<a id="v011"></a>

## V011　トーラス結び目

Torus knot　**A　コード・設定例**

輪を縦横に異なる回数巻く曲線が絡んで見える。

- **構成**　中心・断面・頂点・面
- **変える値**　二つの巻数・管径
- **見せ方**　進行距離で着色
- **応用**　発光する結び紐
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L53`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L53)

<a id="v012"></a>

## V012　正四面体

Tetrahedron　**A　コード・設定例**

四つの正三角形で尖った塊を閉じる。

- **構成**　中心・断面・頂点・面
- **変える値**　半径・細分
- **見せ方**　頂点と対面
- **応用**　反転して星形に
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L66`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L66)

<a id="v013"></a>

## V013　正八面体

Octahedron　**A　コード・設定例**

上下の角錐が底を共有する。

- **構成**　中心・断面・頂点・面
- **変える値**　半径・細分
- **見せ方**　赤道の四辺
- **応用**　入れ子の骨格
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L65`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L65)

<a id="v014"></a>

## V014　正十二面体

Dodecahedron　**A　コード・設定例**

五角形の面が並ぶ立体を三角形で描く。

- **構成**　中心・断面・頂点・面
- **変える値**　半径・細分
- **見せ方**　本来の稜と分割線
- **応用**　模様入りの照明
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L64`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L64)

<a id="v015"></a>

## V015　正二十面体

Icosahedron　**A　コード・設定例**

二十の三角面を細分して球に近づける。

- **構成**　中心・断面・頂点・面
- **変える値**　半径・詳細度
- **見せ方**　段階別の面数
- **応用**　惑星の素体
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L63`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L63)

<a id="v016"></a>

## V016　任意の多面体

Indexed polyhedron　**A　コード・設定例**

頂点の番号を三つずつ指定して面を張る。

- **構成**　中心・断面・頂点・面
- **変える値**　頂点位置・面順
- **見せ方**　裏向きの面を別色
- **応用**　結晶の造形
- **環境**　Three.js・頂点と面の生成
- **Android**　分割を増やした際の面数と、小画面で輪郭が変わる境目を比較
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L71`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L71)

<a id="v017"></a>

## V017　ろくろ成形

Lathe　**A　コード・設定例**

縦の輪郭を軸の周りで回すと器になる。

- **構成**　輪郭線・軸または経路・側面
- **変える値**　断面点・回転角
- **見せ方**　元の線と途中の面
- **応用**　花瓶と建築の柱
- **環境**　Three.js・頂点と面の生成
- **Android**　曲線の分割数と、細い縁が欠ける倍率を確認
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L81`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L81)

<a id="v018"></a>

## V018　面取り押し出し

Extrusion　**A　コード・設定例**

平面の輪郭を奥へ複製して側面を張り、縁を丸める。

- **構成**　輪郭線・軸または経路・側面
- **変える値**　奥行き・面取り幅
- **見せ方**　段ごとの輪郭
- **応用**　浮き出た紋章
- **環境**　Three.js・頂点と面の生成
- **Android**　曲線の分割数と、細い縁が欠ける倍率を確認
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L89`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L89)

<a id="v019"></a>

## V019　曲線の管

Tube sweep　**A　コード・設定例**

曲線に沿って円を並べ、曲がる管にする。

- **構成**　輪郭線・軸または経路・側面
- **変える値**　制御点・管径
- **見せ方**　中心線と輪切り
- **応用**　配線と枝
- **環境**　Three.js・頂点と面の生成
- **Android**　曲線の分割数と、細い縁が欠ける倍率を確認
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L98`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L98)

<a id="v020"></a>

## V020　立体文字

Text extrusion　**D　追加要件あり**

書体の輪郭を押し出し、側面にも光が当たる。

- **構成**　輪郭線・軸または経路・側面
- **変える値**　書体・深さ
- **見せ方**　文字穴の断面
- **応用**　建築の看板＋利用可能なフォント
- **環境**　Three.js・頂点と面の生成・FontLoader・TextGeometry・利用可能な書体データ
- **Android**　漢字を含む字形があるか確認し、書体データ量と生成面数を測る
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L105`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L105)

<a id="v021"></a>

## V021　稜線の抽出

Feature edges　**A　コード・設定例**

隣り合う面の角度から折れ線を拾う。

- **構成**　頂点列・描画する辺や点
- **変える値**　角度のしきい値
- **見せ方**　全辺と抽出辺
- **応用**　製図風表示
- **環境**　Three.js・頂点と面の生成
- **Android**　端末の点サイズ上限と1画素の線の視認性を確認
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L201`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L201)

<a id="v022"></a>

## V022　三角網

Wireframe　**A　コード・設定例**

面を消して各三角形の辺を見せる。

- **構成**　頂点列・描画する辺や点
- **変える値**　分割・線色
- **見せ方**　表面と重ねる
- **応用**　変形密度の観察
- **環境**　Three.js・頂点と面の生成
- **Android**　端末の点サイズ上限と1画素の線の視認性を確認
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L204`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L204)

<a id="v023"></a>

## V023　点群

Point cloud　**A　コード・設定例**

頂点だけを粒として描き輪郭を浮かばせる。

- **構成**　頂点列・描画する辺や点
- **変える値**　粒径・色
- **見せ方**　点と面の切替
- **応用**　走査映像
- **環境**　Three.js・頂点と面の生成
- **Android**　端末の点サイズ上限と1画素の線の視認性を確認
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L217`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L217)

<a id="v024"></a>

## V024　独立線分

Line segments　**A　コード・設定例**

点を二つずつ組にして離れた線を引く。

- **構成**　頂点列・描画する辺や点
- **変える値**　端点・組数
- **見せ方**　点番号を表示
- **応用**　力の向き
- **環境**　Three.js・頂点と面の生成
- **Android**　端末の点サイズ上限と1画素の線の視認性を確認
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L202`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L202)

<a id="v025"></a>

## V025　同形の群れ

Instancing　**A　コード・設定例**

一つの形に多数の位置と向きを渡す。

- **構成**　原形・配置情報・表示範囲
- **変える値**　個数・間隔
- **見せ方**　個体番号で色分け
- **応用**　森林と群集
- **環境**　Three.js・頂点と面の生成
- **Android**　まとめ描きの命令数と見えない部品の描画量を分けて測る
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L254`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L254)

<a id="v026"></a>

## V026　異形の一括配置

Batched meshes　**A　コード・設定例**

異なる形を同じ材質でまとめて描く。

- **構成**　原形・配置情報・表示範囲
- **変える値**　形の種類・配置
- **見せ方**　元の形ごとに分離
- **応用**　複数形状の街並み
- **環境**　Three.js・頂点と面の生成・BatchedMesh対応版
- **Android**　WEBGL_multi_draw の有無で実際の描画回数を比べる
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)、[S62 描画負荷の計測](skills.md#s62)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L321`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L321)

<a id="v027"></a>

## V027　距離別の模型切替

Level of detail　**A　コード・設定例**

近距離は精細な模型、遠距離は少ない面の模型を同じ位置に出す。

- **構成**　原形・配置情報・表示範囲
- **変える値**　切替距離・面数
- **見せ方**　切替区間を色分け
- **応用**　密集する街
- **環境**　Three.js・頂点と面の生成
- **Android**　まとめ描きの命令数と見えない部品の描画量を分けて測る
- **スキル**　[S62 描画負荷の計測](skills.md#s62)、[S12 ゲーム向け軽量化](skills.md#s12)
- **根拠**　[`.agents/skills/threejs-performance/SKILL.md L176`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-performance/SKILL.md#L176)

<a id="v028"></a>

## V028　座標表からの造形

Mesh from data　**B　新規実装**

頂点の位置と面を構成する番号を別の表から組み立てる。

- **構成**　頂点表・面番号・原点
- **変える値**　点座標・原点
- **見せ方**　頂点に番号
- **応用**　寸法模型
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　まとめ描きの命令数と見えない部品の描画量を分けて測る
- **スキル**　[S08 立体制作の基本操作](skills.md#s08)、[S19 立体シーンの整理](skills.md#s19)
- **根拠**　[`knowledge/blender/blender-core/references/bpy-patterns.md L8`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-core/references/bpy-patterns.md#L8)

<a id="v029"></a>

## V029　接続できる背景部品

Modular kit　**B　新規実装**

共通の格子と端に合わせて壁、床、角をつなぐ。

- **構成**　床や壁の単位部品・接続端・格子
- **変える値**　基準寸法・繰返し数
- **見せ方**　接合面を表示
- **応用**　部屋の組み替え
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　まとめ描きの命令数と見えない部品の描画量を分けて測る
- **スキル**　[S09 組み替え式背景](skills.md#s09)
- **根拠**　[`knowledge/blender/blender-environment-kits/original.md L10`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-environment-kits/original.md#L10)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
