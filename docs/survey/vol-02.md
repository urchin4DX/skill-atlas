# 02　精密加工と有機造形

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

26件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v030"></a>

## V030　断面の連続変化

Loft　**B　新規実装**

太さの違う断面の対応点を縫い、滑らかな胴を作る。

- **構成**　基準軸・断面列・外板
- **変える値**　断面幅・間隔
- **見せ方**　輪切り列
- **応用**　船体と胴体
- **環境**　Three.js・頂点と面の生成
- **Android**　回転時の輪郭の角張りと開口周辺の面数を確認
- **スキル**　[S68 断面から作る複雑な形](skills.md#s68)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-geometry/references/procedural-optimus-humanoid-assembly.md L70`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-geometry/references/procedural-optimus-humanoid-assembly.md#L70)

<a id="v031"></a>

## V031　角の丸い箱形

Superelliptic hull　**B　新規実装**

指数で楕円と角形の間を変え、断面を並べる。

- **構成**　基準軸・断面列・外板
- **変える値**　指数・縦横比
- **見せ方**　同じ外径で断面比較
- **応用**　流線型の車体
- **環境**　Three.js・頂点と面の生成
- **Android**　回転時の輪郭の角張りと開口周辺の面数を確認
- **スキル**　[S68 断面から作る複雑な形](skills.md#s68)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-geometry/references/vehicle-loft-and-projector-contract.md L91`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-geometry/references/vehicle-loft-and-projector-contract.md#L91)

<a id="v032"></a>

## V032　翼のねじり

Airfoil loft　**B　新規実装**

翼形を先へ細くしながら回す。

- **構成**　基準軸・断面列・外板
- **変える値**　迎角・先端幅
- **見せ方**　前縁と後縁を結ぶ
- **応用**　飛行機の翼
- **環境**　Three.js・頂点と面の生成
- **Android**　回転時の輪郭の角張りと開口周辺の面数を確認
- **スキル**　[S68 断面から作る複雑な形](skills.md#s68)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-geometry/references/vehicle-loft-and-projector-contract.md L123`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-geometry/references/vehicle-loft-and-projector-contract.md#L123)

<a id="v033"></a>

## V033　曲面の開口

Fitted aperture　**B　新規実装**

外板と穴の縁を同じ曲面座標で決めて隙間を防ぐ。

- **構成**　基準軸・断面列・外板
- **変える値**　位置・奥行き
- **見せ方**　枠を引き離す
- **応用**　船窓と扉
- **環境**　Three.js・頂点と面の生成
- **Android**　回転時の輪郭の角張りと開口周辺の面数を確認
- **スキル**　[S68 断面から作る複雑な形](skills.md#s68)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-geometry/references/complete-submarine-assembly.md L99`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-geometry/references/complete-submarine-assembly.md#L99)

<a id="v034"></a>

## V034　異形レール

Profile rail　**B　新規実装**

円以外の断面を案内線に沿って運ぶ。

- **構成**　基準軸・断面列・外板
- **変える値**　断面・傾き
- **見せ方**　姿勢の軸を表示
- **応用**　装飾額縁
- **環境**　Three.js・頂点と面の生成
- **Android**　回転時の輪郭の角張りと開口周辺の面数を確認
- **スキル**　[S68 断面から作る複雑な形](skills.md#s68)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-geometry/references/profile-sweeps-and-mesh-writers.md L52`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-geometry/references/profile-sweeps-and-mesh-writers.md#L52)

<a id="v035"></a>

## V035　傾いた襟と船殻

Tilted collar　**B　新規実装**

斜めの輪と胴の接続線を合わせる。

- **構成**　基準軸・断面列・外板
- **変える値**　傾き・径
- **見せ方**　交わる境界
- **応用**　ハッチ機構
- **環境**　Three.js・頂点と面の生成
- **Android**　回転時の輪郭の角張りと開口周辺の面数を確認
- **スキル**　[S68 断面から作る複雑な形](skills.md#s68)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-geometry/references/complete-submarine-assembly.md L20`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-geometry/references/complete-submarine-assembly.md#L20)

<a id="v036"></a>

## V036　クッション状パネル

Pillow panel　**B　新規実装**

周辺から中央にかけて厚みを変え、膨らませる。

- **構成**　基準軸・断面列・外板
- **変える値**　厚さ・縁幅
- **見せ方**　中央断面
- **応用**　装甲板の起伏
- **環境**　Three.js・頂点と面の生成
- **Android**　回転時の輪郭の角張りと開口周辺の面数を確認
- **スキル**　[S68 断面から作る複雑な形](skills.md#s68)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-geometry/references/procedural-optimus-humanoid-assembly.md L70`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-geometry/references/procedural-optimus-humanoid-assembly.md#L70)

<a id="v037"></a>

## V037　左右対称の造形

Mirror modeling　**B　新規実装**

片側を面で折り返し中央でつなぐ。

- **構成**　元の面・加工後の辺・面の向き
- **変える値**　対称軸・接続幅
- **見せ方**　片側だけ表示
- **応用**　機体の左右
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　書き出し後の三角形数と継ぎ目の陰影を比較
- **スキル**　[S15 機械・硬質部品の造形](skills.md#s15)
- **根拠**　[`knowledge/blender/blender-hardsurface-modeling/original.md L30`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-hardsurface-modeling/original.md#L30)

<a id="v038"></a>

## V038　実体のくり抜き

Mesh cut　**B　新規実装**

二つの立体が重なる部分を削り穴にする。

- **構成**　元の面・加工後の辺・面の向き
- **変える値**　刃の形・位置
- **見せ方**　刃と切断面
- **応用**　機械の通気口
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　書き出し後の三角形数と継ぎ目の陰影を比較
- **スキル**　[S15 機械・硬質部品の造形](skills.md#s15)
- **根拠**　[`knowledge/blender/blender-hardsurface-modeling/original.md L18`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-hardsurface-modeling/original.md#L18)

<a id="v039"></a>

## V039　角の反射帯

Beveled edge　**B　新規実装**

角に細い面を増やして光が走る縁を作る。

- **構成**　元の面・加工後の辺・面の向き
- **変える値**　幅・段数
- **見せ方**　断面と光沢を比較
- **応用**　金属フレーム
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　書き出し後の三角形数と継ぎ目の陰影を比較
- **スキル**　[S15 機械・硬質部品の造形](skills.md#s15)
- **根拠**　[`knowledge/blender/blender-hardsurface-modeling/original.md L31`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-hardsurface-modeling/original.md#L31)

<a id="v040"></a>

## V040　平面の反射補正

Weighted normals　**B　新規実装**

大きな面へ陰影の向きを寄せて平面のうねりを抑える。

- **構成**　元の面・加工後の辺・面の向き
- **変える値**　重み・角度
- **見せ方**　面の向きを矢印に
- **応用**　硬い塗装
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　書き出し後の三角形数と継ぎ目の陰影を比較
- **スキル**　[S15 機械・硬質部品の造形](skills.md#s15)
- **根拠**　[`knowledge/blender/blender-hardsurface-modeling/original.md L18`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-hardsurface-modeling/original.md#L18)

<a id="v041"></a>

## V041　多段階彫刻

Multires sculpt　**B　新規実装**

粗い塊に細かな面を足してしわを彫る。

- **構成**　元の面・加工後の辺・面の向き
- **変える値**　分割段階・強度
- **見せ方**　段階ごとの輪郭
- **応用**　皮膚の焼き付け
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　書き出し後の三角形数と継ぎ目の陰影を比較
- **スキル**　[S20 彫刻と有機曲面](skills.md#s20)
- **根拠**　[`knowledge/blender/blender-sculpting/references/forms-and-bake-sources.md L28`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-sculpting/references/forms-and-bake-sources.md#L28)

<a id="v042"></a>

## V042　均一な彫刻面

Remeshing　**B　新規実装**

伸びた面を細かな格子に沿って作り直す。

- **構成**　元の面・加工後の辺・面の向き
- **変える値**　格子幅
- **見せ方**　薄い部分の断面
- **応用**　有機的な塊の融合
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　書き出し後の三角形数と継ぎ目の陰影を比較
- **スキル**　[S20 彫刻と有機曲面](skills.md#s20)
- **根拠**　[`knowledge/blender/blender-sculpting/references/forms-and-bake-sources.md L25`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-sculpting/references/forms-and-bake-sources.md#L25)

<a id="v043"></a>

## V043　関節を囲む辺

Edge flow　**B　新規実装**

曲がる場所を環状の辺で囲み、折れを分散する。

- **構成**　元の面・加工後の辺・面の向き
- **変える値**　辺の本数・間隔
- **見せ方**　屈曲前後の網
- **応用**　膝とまぶた
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　書き出し後の三角形数と継ぎ目の陰影を比較
- **スキル**　[S18 面の張り直しと展開図](skills.md#s18)
- **根拠**　[`knowledge/blender/blender-retopology-uv/original.md L29`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-retopology-uv/original.md#L29)

<a id="v044"></a>

## V044　展開と縫い目

UV seams　**B　新規実装**

立体を切り開いて平面と対応させる。

- **構成**　切れ目・展開した面・方眼
- **変える値**　切れ目・島の縮尺
- **見せ方**　方眼を貼る
- **応用**　衣服の柄合わせ
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　書き出し後の三角形数と継ぎ目の陰影を比較
- **スキル**　[S18 面の張り直しと展開図](skills.md#s18)
- **根拠**　[`knowledge/blender/blender-retopology-uv/original.md L31`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-retopology-uv/original.md#L31)

<a id="v045"></a>

## V045　面上散布

Surface scatter　**A　ノード仕様例**

表面に置いた点に同じ部品を生やす。

- **構成**　入力形状・ノード・出力属性
- **変える値**　密度・回転
- **見せ方**　配置点だけ表示
- **応用**　地形の小石
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換・gn_builder・配置する原形
- **Android**　散布した物を全て面に変換した場合の容量増加を確認
- **スキル**　[S13 規則で作る立体](skills.md#s13)
- **根拠**　[`knowledge/blender/blender-geometry-nodes/references/recipes.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-geometry-nodes/references/recipes.md#L7)

<a id="v046"></a>

## V046　曲線配管ノード

Curve to mesh　**A　ノード仕様例**

道筋と断面の入力を別々に差し替えて管を作る。

- **構成**　入力形状・ノード・出力属性
- **変える値**　断面・半径
- **見せ方**　二つの入力線
- **応用**　ケーブル束
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換・gn_builder・曲線入力
- **Android**　ノードの実体化で増える頂点数と属性の欠落を確認
- **スキル**　[S13 規則で作る立体](skills.md#s13)
- **根拠**　[`knowledge/blender/blender-geometry-nodes/references/recipes.md L27`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-geometry-nodes/references/recipes.md#L27)

<a id="v047"></a>

## V047　反復細分

Iterative subdivision　**A　ノード仕様例**

処理の出力を次の入力にして網目を細かくする。

- **構成**　入力形状・ノード・出力属性
- **変える値**　反復数
- **見せ方**　各周の網
- **応用**　曲面の密度比較
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換・gn_builder・反復ゾーン
- **Android**　ノードの実体化で増える頂点数と属性の欠落を確認
- **スキル**　[S13 規則で作る立体](skills.md#s13)
- **根拠**　[`knowledge/blender/blender-geometry-nodes/references/recipes.md L41`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-geometry-nodes/references/recipes.md#L41)

<a id="v048"></a>

## V048　属性で部分塗装

Attribute mask　**A　ノード仕様例**

点や面に保存した値を色の境に使う。

- **構成**　入力形状・ノード・出力属性
- **変える値**　属性・境界値
- **見せ方**　数値を白黒化
- **応用**　雪の付着
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換・gn_builder・属性を読む材質
- **Android**　ノードの実体化で増える頂点数と属性の欠落を確認
- **スキル**　[S13 規則で作る立体](skills.md#s13)
- **根拠**　[`knowledge/blender/blender-geometry-nodes/references/recipes.md L52`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-geometry-nodes/references/recipes.md#L52)

<a id="v049"></a>

## V049　毛束の流れ

Hair grooming　**B　新規実装**

根を頭皮に固定し案内線に沿って束を曲げる。

- **構成**　元の形・追従する表面や線
- **変える値**　長さ・束幅
- **見せ方**　根と毛先を別色
- **応用**　風で揺れる髪
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　輪郭のちらつきと二重に描く面の負荷を近景で確認
- **スキル**　[S14 髪と毛束の造形](skills.md#s14)
- **根拠**　[`knowledge/blender/blender-hair-grooming/original.md L14`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-hair-grooming/original.md#L14)

<a id="v050"></a>

## V050　帯で描く髪

Hair cards　**B　新規実装**

毛の束を透ける細い面に置き換える。

- **構成**　元の形・追従する表面や線
- **変える値**　帯幅・枚数
- **見せ方**　横から帯を見る
- **応用**　遠景の毛並み
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　輪郭のちらつきと二重に描く面の負荷を近景で確認
- **スキル**　[S14 髪と毛束の造形](skills.md#s14)
- **根拠**　[`knowledge/blender/blender-hair-grooming/original.md L10`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-hair-grooming/original.md#L10)

<a id="v051"></a>

## V051　体に沿う服

Fitted shell　**B　新規実装**

体表に寄せた面を少し離して包む。

- **構成**　元の形・追従する表面や線
- **変える値**　ゆとり・追従率
- **見せ方**　体との隙間
- **応用**　上着の着せ替え
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　輪郭のちらつきと二重に描く面の負荷を近景で確認
- **スキル**　[S07 衣服の立体設計](skills.md#s07)
- **根拠**　[`knowledge/blender/blender-clothing/original.md L21`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-clothing/original.md#L21)

<a id="v052"></a>

## V052　裾の厚み

Garment thickness　**B　新規実装**

表裏の面を縁でつなぎ薄布の断面を見せる。

- **構成**　元の形・追従する表面や線
- **変える値**　厚さ・内外比
- **見せ方**　裾の拡大
- **応用**　襟の重なり
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　輪郭のちらつきと二重に描く面の負荷を近景で確認
- **スキル**　[S07 衣服の立体設計](skills.md#s07)
- **根拠**　[`knowledge/blender/blender-clothing/original.md L21`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-clothing/original.md#L21)

<a id="v053"></a>

## V053　裏返した外殻の輪郭

Inverted hull　**B　新規実装**

少し膨らませた裏向きの殻を重ねて外側に線を残す。

- **構成**　元の形・追従する表面や線
- **変える値**　厚み・部位別の重み
- **見せ方**　殻を引き離す
- **応用**　漫画風の立体
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　輪郭のちらつきと二重に描く面の負荷を近景で確認
- **スキル**　[S22 イラスト調の立体描画](skills.md#s22)
- **根拠**　[`knowledge/blender/blender-stylized-npr/original.md L31`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-stylized-npr/original.md#L31)

<a id="v054"></a>

## V054　折れ目の描線

Line art　**B　新規実装**

撮影位置から見た折れや交差を検出し線で描く。

- **構成**　元の形・追従する表面や線
- **変える値**　線幅・角度
- **見せ方**　線だけを残す
- **応用**　部品の説明図
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　輪郭のちらつきと二重に描く面の負荷を近景で確認
- **スキル**　[S22 イラスト調の立体描画](skills.md#s22)
- **根拠**　[`knowledge/blender/blender-stylized-npr/original.md L32`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-stylized-npr/original.md#L32)

<a id="v055"></a>

## V055　体形に合わせた服

Garment morph　**B　新規実装**

体の差分を衣服にも移し同じ比率で追従させる。

- **構成**　元の形・追従する表面や線
- **変える値**　体形比・余裕
- **見せ方**　肌との隙間
- **応用**　着せ替え
- **環境**　制作側で Blender 5.3.0 と内蔵Python。Webへは別途変換
- **Android**　輪郭のちらつきと二重に描く面の負荷を近景で確認
- **スキル**　[S07 衣服の立体設計](skills.md#s07)、[S11 顔の変形差分](skills.md#s11)
- **根拠**　[`knowledge/blender/blender-clothing/original.md L17`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/blender/blender-clothing/original.md#L17)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
