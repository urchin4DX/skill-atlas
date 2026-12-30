# 05　表面の色・材質・画像

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

47件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v103"></a>

## V103　均一色

Unlit surface　**A　コード・設定例**

光源の方向を無視して面の色をそのまま見せる。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　色・画像
- **見せ方**　消灯して比較
- **応用**　案内標識
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L72`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L72)

<a id="v104"></a>

## V104　拡散面

Lambert diffuse　**A　コード・設定例**

光を向く面ほど明るくなり白い光点が出ない。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　光の角度・色
- **見せ方**　傾き別の明度
- **応用**　素焼き
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L87`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L87)

<a id="v105"></a>

## V105　鋭い光沢

Phong highlight　**A　コード・設定例**

反射の向きと視線が合う場所に光点を作る。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　光沢指数・反射色
- **見せ方**　光点の幅を比較
- **応用**　樹脂玩具
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L93`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L93)

<a id="v106"></a>

## V106　金属と非金属

Metallic workflow　**A　コード・設定例**

金属度に応じて地色が拡散色から反射色へ移る。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　金属度・地色
- **見せ方**　同じ環境で球を横並び
- **応用**　金と陶磁器
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L26`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L26)

<a id="v107"></a>

## V107　粗さの違い

Rough reflections　**A　コード・設定例**

微小な面の向きが散るほど映り込みが広がる。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　粗さ・環境輝度
- **見せ方**　反射像の輪郭を比較
- **応用**　磨き跡
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L28`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L28)

<a id="v108"></a>

## V108　透明な上塗り

Clear coat　**A　コード・設定例**

下の色とは別の反射層を重ね、二段の光沢を作る。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　被覆量・上塗り粗さ
- **見せ方**　上層だけ解除
- **応用**　車の塗装
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L153`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L153)

<a id="v109"></a>

## V109　布の縁の艶

Fabric sheen　**A　コード・設定例**

繊維に似たやわらかな反射を斜めから見せる。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　艶色・粗さ
- **見せ方**　正面と縁を拡大
- **応用**　ビロード
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L162`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L162)

<a id="v110"></a>

## V110　筋に沿う反射

Anisotropy　**A　コード・設定例**

一方向の粗さを変えて光点を引き延ばす。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　方向・強さ
- **見せ方**　筋と光点の軸
- **応用**　ヘアライン金属
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L170`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L170)

<a id="v111"></a>

## V111　再帰反射

Retroreflection　**D　追加要件あり**

光が来た方向へ強く返るため光源に近い視点で目立つ。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　強度・視点差
- **見せ方**　光源と視線を分離
- **応用**　道路標識。対応版を要確認
- **環境**　Three.js・材質と必要な画像や頂点属性・retroreflectivity 対応版または専用シェーダー
- **Android**　反射設定が使える版か確かめ、光源の近くで明部が飽和しないか検査
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L171`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L171)

<a id="v112"></a>

## V112　面ごとの明暗

Flat shading　**A　コード・設定例**

隣の面と向きを混ぜず角張った面を強調する。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　面数・補間の有無
- **見せ方**　面法線を立てる
- **応用**　低面数の宝石
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L97`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L97)

<a id="v113"></a>

## V113　面の向きの色

Normal view　**A　コード・設定例**

向きの三成分を色に割り当て回転で色が変わる。

- **構成**　面の向き・色への変換
- **変える値**　面向き・視点
- **見せ方**　向きの凡例
- **応用**　継ぎ目調査
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L210`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L210)

<a id="v114"></a>

## V114　奥行きの濃淡

Depth view　**A　コード・設定例**

手前と奥の距離を明暗へ置き換える。

- **構成**　カメラ・奥行きの記録・濃淡
- **変える値**　近端・遠端
- **見せ方**　同じ間隔で板を並べる
- **応用**　霧の調整
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L213`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L213)

<a id="v115"></a>

## V115　セル塗り

Toon shading　**A　コード・設定例**

明るさを段階表に通してくっきりした境界を作る。

- **構成**　形・面の向き・色や反射の指定
- **変える値**　段数・境界
- **見せ方**　連続階調と比較
- **応用**　輪郭線と漫画調の人物
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　細い反射のちらつきと材質変更後の初回停止を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L203`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L203)

<a id="v116"></a>

## V116　切り抜き

Cutout　**A　コード・設定例**

不透明度が基準より低い画素を捨てて穴にする。

- **構成**　手前と奥の色・透明度・深度
- **変える値**　しきい値・形
- **見せ方**　元画像の濃淡
- **応用**　葉の輪郭
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　重なり順を入れ替え、重ね描きによる発熱と色の破綻を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L228`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L228)

<a id="v117"></a>

## V117　半透明の積層

Alpha blending　**A　コード・設定例**

手前と奥の色を割合で混ぜる。重なる順で色が変わる。

- **構成**　手前と奥の色・透明度・深度
- **変える値**　不透明度・深度書込
- **見せ方**　前後順を交換
- **応用**　色板の重ね合わせ
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　重なり順を入れ替え、重ね描きによる発熱と色の破綻を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L76`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L76)

<a id="v118"></a>

## V118　光の重なり

Additive blending　**B　新規実装**

背景に粒の色を足し、密な所ほど明るくする。

- **構成**　手前と奥の色・透明度・深度
- **変える値**　粒の明度・密度
- **見せ方**　粒数を増減
- **応用**　火花
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　重なり順を入れ替え、重ね描きによる発熱と色の破綻を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L328`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L328)

<a id="v119"></a>

## V119　色を引く重ね方

Subtractive blend　**A　コード・設定例**

重なる場所で背景の特定の色を弱める。

- **構成**　手前と奥の色・透明度・深度
- **変える値**　色・透明度
- **見せ方**　色別の減衰
- **応用**　フィルターの表現
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　重なり順を入れ替え、重ね描きによる発熱と色の破綻を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L340`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L340)

<a id="v120"></a>

## V120　空間の破線

Dashed path　**A　コード・設定例**

線に沿った長さで表示と空白を繰り返す。

- **構成**　線上の距離・実線・空白
- **変える値**　線長・空白
- **見せ方**　距離目盛り
- **応用**　飛行経路
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　遠方と拡大で継ぎ目を比較し、画像の展開後容量を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L245`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L245)

<a id="v121"></a>

## V121　焼き付けた陰り

Baked occlusion　**A　コード・設定例**

隙間の暗さを画像から読み間接光を抑える。

- **構成**　面や線の座標・濃淡情報・材質
- **変える値**　濃さ・参照座標
- **見せ方**　白黒画像のみ
- **応用**　彫刻の溝
- **環境**　Three.js・材質と必要な画像や頂点属性・陰りの画像
- **Android**　遠方と拡大で継ぎ目を比較し、画像の展開後容量を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L120`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L120)

<a id="v122"></a>

## V122　焼き付けた照明

Light map　**B　新規実装**

固定された光の分布を別の展開図から読む。

- **構成**　面や線の座標・濃淡情報・材質
- **変える値**　強度・展開位置
- **見せ方**　色と照明を分離
- **応用**　室内の反射光
- **環境**　Three.js・材質と必要な画像や頂点属性・静的照明画像
- **Android**　遠方と拡大で継ぎ目を比較し、画像の展開後容量を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L132`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L132)

<a id="v123"></a>

## V123　高精細な凹凸の転写

Normal bake　**B　新規実装**

精細な面の向きを画像化して軽い模型の陰影を曲げる。

- **構成**　面や線の座標・濃淡情報・材質
- **変える値**　投影距離・解像度
- **見せ方**　元模型と輪郭比較
- **応用**　皮革の縫い目
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　遠方と拡大で継ぎ目を比較し、画像の展開後容量を確認
- **スキル**　[S23 質感の画像への焼き付け](skills.md#s23)、[S17 物理に基づく表面作り](skills.md#s17)
- **根拠**　[`knowledge/blender/blender-texture-baking/original.md L19`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-texture-baking/original.md#L19)

<a id="v124"></a>

## V124　局所ラベル

Decal　**B　新規実装**

本体の上に限られた範囲だけ別画像を載せる。

- **構成**　面や線の座標・濃淡情報・材質
- **変える値**　位置・向き
- **見せ方**　貼付範囲を表示
- **応用**　機体番号
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　遠方と拡大で継ぎ目を比較し、画像の展開後容量を確認
- **スキル**　[S17 物理に基づく表面作り](skills.md#s17)、[S23 質感の画像への焼き付け](skills.md#s23)
- **根拠**　[`knowledge/blender/blender-pbr-materials/references/surface-detail.md L31`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-pbr-materials/references/surface-detail.md#L31)

<a id="v125"></a>

## V125　帯状の共通柄

Trim sheet　**B　新規実装**

細長く分けた画像領域に複数部品の縁を割り当てる。

- **構成**　面や線の座標・濃淡情報・材質
- **変える値**　帯幅・反復率
- **見せ方**　展開図と帯の対応
- **応用**　建築の縁飾り
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　遠方と拡大で継ぎ目を比較し、画像の展開後容量を確認
- **スキル**　[S17 物理に基づく表面作り](skills.md#s17)、[S23 質感の画像への焼き付け](skills.md#s23)
- **根拠**　[`knowledge/blender/blender-pbr-materials/references/trims-tiling-painting.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-pbr-materials/references/trims-tiling-painting.md#L1)

<a id="v126"></a>

## V126　頂点で混ぜる地表

Vertex blend　**B　新規実装**

頂点の色を混合比として二種の質感をつなぐ。

- **構成**　面や線の座標・濃淡情報・材質
- **変える値**　重み・境界
- **見せ方**　頂点色だけ表示
- **応用**　草から土への移行
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　遠方と拡大で継ぎ目を比較し、画像の展開後容量を確認
- **スキル**　[S17 物理に基づく表面作り](skills.md#s17)、[S23 質感の画像への焼き付け](skills.md#s23)
- **根拠**　[`knowledge/blender/blender-pbr-materials/references/trims-tiling-painting.md L16`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-pbr-materials/references/trims-tiling-painting.md#L16)

<a id="v127"></a>

## V127　模様の反復

Tiled texture　**A　コード・設定例**

画像の外側を先頭に戻し模様を敷き詰める。

- **構成**　画像・面上の座標・画像の読み方
- **変える値**　縦横回数・回転
- **見せ方**　一枚分の枠
- **応用**　石畳
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　表示倍率と画像解像度を独立に変え、画像用メモリを測る
- **スキル**　[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L85`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L85)

<a id="v128"></a>

## V128　模様の流れ

UV scrolling　**B　新規実装**

画像を読む位置を順にずらし表面だけを滑らせる。

- **構成**　画像・面上の座標・画像の読み方
- **変える値**　ずれ・方向
- **見せ方**　固定した格子と比較
- **応用**　ベルトコンベア
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　表示倍率と画像解像度を独立に変え、画像用メモリを測る
- **スキル**　[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L89`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L89)

<a id="v129"></a>

## V129　粒の立つ拡大

Nearest sampling　**A　コード・設定例**

最寄りの画素をそのまま拡大して四角く見せる。

- **構成**　画像・面上の座標・画像の読み方
- **変える値**　倍率・補間
- **見せ方**　境界を拡大
- **応用**　ドット絵の壁
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　表示倍率と画像解像度を独立に変え、画像用メモリを測る
- **スキル**　[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L103`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L103)

<a id="v130"></a>

## V130　遠距離の縮小模様

Mip filtering　**A　コード・設定例**

小さい画像を段階的に用意して遠方の縞を抑える。

- **構成**　画像・面上の座標・画像の読み方
- **変える値**　縮小方式・距離
- **見せ方**　縮小段別に色付け
- **応用**　道路
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　表示倍率と画像解像度を独立に変え、画像用メモリを測る
- **スキル**　[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L102`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L102)

<a id="v131"></a>

## V131　斜面の鮮明化

Anisotropic filtering　**A　コード・設定例**

斜めに長い画素の範囲を複数点で読む。

- **構成**　画像・面上の座標・画像の読み方
- **変える値**　参照回数・角度
- **見せ方**　斜めの方眼を比較
- **応用**　長い廊下
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　端末の異方性フィルター上限を確認し斜めで参照負荷を計測
- **スキル**　[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L115`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L115)

<a id="v132"></a>

## V132　書き換わる面

Canvas texture　**A　コード・設定例**

描いた文字や図を立体に貼り直す。

- **構成**　描画用の平面・文字や図・貼付面
- **変える値**　文字・更新間隔
- **見せ方**　元の平面図を併記
- **応用**　計器
- **環境**　Three.js・材質と必要な画像や頂点属性・Canvas 2D
- **Android**　毎回の画像転送量と文字の実画素サイズを確認
- **スキル**　[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L162`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L162)

<a id="v133"></a>

## V133　動画を貼る面

Video texture　**A　コード・設定例**

映像の各コマを面の色にする。

- **構成**　画像・面上の座標・画像の読み方
- **変える値**　再生時刻・縦横比
- **見せ方**　元映像と同時表示
- **応用**　劇場のスクリーン
- **環境**　Three.js・材質と必要な画像や頂点属性・ブラウザで復号可能な動画
- **Android**　自動再生制限・復号器・発熱・復帰後の更新を確認
- **スキル**　[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L178`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L178)

<a id="v134"></a>

## V134　画面の中の別視点

Render to texture　**A　コード・設定例**

別の場面を一度画像に描き、それを面に貼る。

- **構成**　画像・面上の座標・画像の読み方
- **変える値**　解像度・視点
- **見せ方**　元カメラの位置
- **応用**　監視モニター
- **環境**　Three.js・材質と必要な画像や頂点属性・別の描画先とカメラ
- **Android**　画面と別視点の二重描画にかかる時間を測る
- **スキル**　[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L272`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L272)

<a id="v135"></a>

## V135　画像の詰め合わせ

Texture atlas　**A　コード・設定例**

大きな一枚から部品ごとに異なる区画を切り出す。

- **構成**　画像・面上の座標・画像の読み方
- **変える値**　区画・余白
- **見せ方**　参照枠の表示
- **応用**　多数の看板
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　表示倍率と画像解像度を独立に変え、画像用メモリを測る
- **スキル**　[S80 画像の貼り方](skills.md#s80)
- **根拠**　[`.agents/skills/threejs-textures/SKILL.md L350`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-textures/SKILL.md#L350)

<a id="v136"></a>

## V136　視差で潜る溝

Parallax occlusion　**B　新規実装**

視線を高さ画像の奥へ進めて最初の表面を探す。斜めで奥が隠れる。

- **構成**　高さ画像・面に沿う座標・探索線
- **変える値**　探索数・高さ
- **見せ方**　側面に探索点
- **応用**　石壁
- **環境**　Three.js・中間画像と画面合成
- **Android**　ほぼ真横の角度で探索回数と輪郭の穴を検査
- **スキル**　[S61 視差による浮き彫り](skills.md#s61)
- **根拠**　[`knowledge/rendering/graphics/threejs-parallax-occlusion-mapping/references/silhouette-relief-contract.md L25`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-parallax-occlusion-mapping/references/silhouette-relief-contract.md#L25)

<a id="v137"></a>

## V137　浮き彫りの外縁

Relief silhouette　**B　新規実装**

膨らませた外殻の範囲で表面を探して輪郭も欠けさせる。

- **構成**　高さ画像・面に沿う座標・探索線
- **変える値**　外殻厚・傾き
- **見せ方**　外殻と実効輪郭
- **応用**　彫刻柱
- **環境**　Three.js・中間画像と画面合成
- **Android**　ほぼ真横の角度で探索回数と輪郭の穴を検査
- **スキル**　[S61 視差による浮き彫り](skills.md#s61)
- **根拠**　[`knowledge/rendering/graphics/threejs-parallax-occlusion-mapping/references/silhouette-relief-contract.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-parallax-occlusion-mapping/references/silhouette-relief-contract.md#L1)

<a id="v138"></a>

## V138　浮き彫りの自影

Relief self-shadow　**B　新規実装**

表面から光側へ進み、近くの高まりで光が遮られる所を暗くする。

- **構成**　高さ画像・面に沿う座標・探索線
- **変える値**　光角・探索幅
- **見せ方**　遮った点を印す
- **応用**　瓦の重なり
- **環境**　Three.js・中間画像と画面合成
- **Android**　ほぼ真横の角度で探索回数と輪郭の穴を検査
- **スキル**　[S61 視差による浮き彫り](skills.md#s61)
- **根拠**　[`knowledge/rendering/graphics/threejs-parallax-occlusion-mapping/references/silhouette-relief-contract.md L56`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-parallax-occlusion-mapping/references/silhouette-relief-contract.md#L56)

<a id="v139"></a>

## V139　角の摩耗

Edge wear　**B　新規実装**

縁に近い帯で下地の色と粗さを露出する。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　帯幅・剥離量
- **見せ方**　摩耗領域だけ
- **応用**　古い塗装
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/references/formula-code-couples-materials.md L403`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/formula-code-couples-materials.md#L403)

<a id="v140"></a>

## V140　重力に沿う汚れ

Gravity stains　**B　新規実装**

面の傾きと乱れで汚れを下へ偏らせる。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　下向きの重み・粒度
- **見せ方**　付着量を表示
- **応用**　外壁の雨だれ
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/references/formula-code-couples-materials.md L428`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/formula-code-couples-materials.md#L428)

<a id="v141"></a>

## V141　型抜き窓

Stencil portal　**A　コード・設定例**

先に印を付けた画素にだけ別の形を描く。

- **構成**　型・印を記録する領域・中に描く物
- **変える値**　窓形・参照値
- **見せ方**　印の領域を可視化
- **応用**　異空間ののぞき穴
- **環境**　Three.js・材質と必要な画像や頂点属性・ステンシル付き描画先
- **Android**　ステンシル領域の確保と重ねる順序を確認
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L349`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L349)

<a id="v142"></a>

## V142　部位別の材質

Material groups　**A　コード・設定例**

三角形を範囲で分け同じ物体の面ごとに色を替える。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　面範囲・材質番号
- **見せ方**　区分を原色に
- **応用**　サイコロ
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L365`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L365)

<a id="v143"></a>

## V143　頂点色の勾配

Vertex colors　**A　コード・設定例**

頂点に記録した色を面の中でつなぐ。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　各頂点色・分割数
- **見せ方**　色のついた頂点
- **応用**　葉先の色
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S54 形状と頂点の生成](skills.md#s54)、[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-geometry/SKILL.md L150`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-geometry/SKILL.md#L150)

<a id="v144"></a>

## V144　高さから作る小じわ

Bump map　**B　新規実装**

隣り合う画素の高さの差で光の向きを変える。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　強度・画像尺度
- **見せ方**　輪郭と陰影を比較
- **応用**　革のしわ
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L101`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L101)

<a id="v145"></a>

## V145　高さで動く表面

Displacement map　**B　新規実装**

画像の値で頂点を押し出し輪郭まで変える。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　変位量・頂点密度
- **見せ方**　網と高さ画像
- **応用**　岩の彫り
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L101`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L101)

<a id="v146"></a>

## V146　自発光

Emission　**A　コード・設定例**

照明に関わらず材質の色へ光を足す。周囲の照明とは別に働く。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　発光色・強度
- **見せ方**　消灯して比較
- **応用**　看板
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S60 物体の材質](skills.md#s60)
- **根拠**　[`.agents/skills/threejs-materials/SKILL.md L90`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-materials/SKILL.md#L90)

<a id="v147"></a>

## V147　個体ごとのゆらぎ

Instance attributes　**B　新規実装**

反復した形に別々の値を渡し同時に動く規則をずらす。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　個体の位相・振幅
- **見せ方**　属性値を着色
- **応用**　群れの呼吸
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S75 シェーダーの組み込み](skills.md#s75)
- **根拠**　[`.agents/skills/threejs-shaders/SKILL.md L260`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-shaders/SKILL.md#L260)

<a id="v148"></a>

## V148　平織り

Plain weave　**B　新規実装**

縦糸と横糸の上下を交互に替え、色と起伏をそろえる。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　糸幅・密度
- **見せ方**　拡大して糸を分離
- **応用**　布地
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-cloth-system.md L64`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/simulated-cloth-system.md#L64)

<a id="v149"></a>

## V149　三方向の画像投影

Triplanar mapping　**B　新規実装**

面の向きで三方向から貼る画像の割合を混ぜる。

- **構成**　表面座標・領域分け・色または凹凸
- **変える値**　縮尺・混合の鋭さ
- **見せ方**　投影軸別に着色
- **応用**　岩の模様
- **環境**　Three.js・材質と必要な画像や頂点属性
- **Android**　小さな境界のちらつきと画像参照回数を測る
- **スキル**　[S69 光学素材と変形する物質](skills.md#s69)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-materials/references/pbr-scans-projection-and-ranges.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-materials/references/pbr-scans-projection-and-ranges.md#L1)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
