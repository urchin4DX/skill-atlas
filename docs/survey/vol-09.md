# 09　建築と反復構造

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

13件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v219"></a>

## V219　複合敷地の外壁

Compound footprint　**B　新規実装**

重なる長方形の内部辺を消し外側だけに壁を立てる。

- **構成**　基準寸法・部材・接合位置
- **変える値**　棟の幅・ずれ
- **見せ方**　内部辺を破線に
- **応用**　入り組む都市
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/grammar-and-mesh-compiler.md L132`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/grammar-and-mesh-compiler.md#L132)

<a id="v220"></a>

## V220　窓割り

Facade bays　**B　新規実装**

端の余白を残し壁の長さを整数個の窓に配る。

- **構成**　基準寸法・部材・接合位置
- **変える値**　基準幅・階高
- **見せ方**　区切り線を表示
- **応用**　街路の反復
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/grammar-and-mesh-compiler.md L207`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/grammar-and-mesh-compiler.md#L207)

<a id="v221"></a>

## V221　曲面の門

Curved gateway　**B　新規実装**

壁の曲がりに合わせて扉枠と開口の向きを変える。

- **構成**　基準寸法・部材・接合位置
- **変える値**　曲率・門幅
- **見せ方**　平面図を重ねる
- **応用**　円形の城壁
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md L16`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md#L16)

<a id="v222"></a>

## V222　柱と柱頭

Classical order　**B　新規実装**

台、軸、頂部を共通の直径比で積み重ねる。

- **構成**　基準寸法・部材・接合位置
- **変える値**　柱径・高さ比
- **見せ方**　部材を分離
- **応用**　神殿
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md L24`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md#L24)

<a id="v223"></a>

## V223　欄干

Balustrade　**B　新規実装**

両端の支柱の間に小柱を均等配置し笠を通す。

- **構成**　基準寸法・部材・接合位置
- **変える値**　間隔・手すり高
- **見せ方**　接触点を印す
- **応用**　曲線階段
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md L24`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md#L24)

<a id="v224"></a>

## V224　迫石アーチ

Arch　**B　新規実装**

扇形の石を左右から積んで中央で閉じる。

- **構成**　基準寸法・部材・接合位置
- **変える値**　内径・石数
- **見せ方**　一石を抜き出す
- **応用**　橋
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md L33`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md#L33)

<a id="v225"></a>

## V225　連続天井

Vault　**B　新規実装**

アーチの断面を奥へ延ばして空間を覆う。

- **構成**　基準寸法・部材・接合位置
- **変える値**　長さ・高さ
- **見せ方**　一定間隔で断面表示
- **応用**　回廊
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md L33`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md#L33)

<a id="v226"></a>

## V226　放射ドーム

Dome　**B　新規実装**

回転曲面に沿って頂部にリブを集める。

- **構成**　基準寸法・部材・接合位置
- **変える値**　起伏・リブ数
- **見せ方**　外皮を外す
- **応用**　天文台
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md L33`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md#L33)

<a id="v227"></a>

## V227　屋根の稜線

Roof planes　**B　新規実装**

傾いた面を棟で合わせ軒を外へ延ばす。

- **構成**　基準寸法・部材・接合位置
- **変える値**　勾配・軒幅
- **見せ方**　棟と端を表示
- **応用**　街並み
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/grammar-and-mesh-compiler.md L299`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/grammar-and-mesh-compiler.md#L299)

<a id="v228"></a>

## V228　等段の階段

Stair flight　**B　新規実装**

階高と水平距離を同じ段数で分ける。

- **構成**　基準寸法・部材・接合位置
- **変える値**　段数・奥行き
- **見せ方**　側面に歩幅
- **応用**　高低差のある広場
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md L33`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/architectural-construction-and-junctions.md#L33)

<a id="v229"></a>

## V229　金縁と浮彫

Gilded relief　**B　新規実装**

地から出る装飾と彫り込む模様を区別し高い縁に金を配る。

- **構成**　基準寸法・部材・接合位置
- **変える値**　彫り高・金幅
- **見せ方**　高さと材質を別表示
- **応用**　門の装飾
- **環境**　Three.js・頂点と面の生成
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S66 規則から作る建築](skills.md#s66)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-architecture/references/ornament-and-relief-systems.md L50`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-architecture/references/ornament-and-relief-systems.md#L50)

<a id="v230"></a>

## V230　遠景の窓

Facade mask　**A　GLSL関数**

壁を区画に分け開口部分だけ明暗を変える。

- **構成**　基準寸法・部材・接合位置
- **変える値**　窓幅・列数
- **見せ方**　区画番号を表示
- **応用**　夜景
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/architecture.glsl L21`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/architecture.glsl#L21)

<a id="v231"></a>

## V231　敷地別の街並み

Parcel massing　**B　新規実装**

敷地番号から棟の幅と高さと屋根種を一定の規則で選び箱を立てる。

- **構成**　基準寸法・部材・接合位置
- **変える値**　寸法範囲・区画番号
- **見せ方**　区画と棟の対応
- **応用**　スカイライン
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　反復数、描画命令、近接する面のちらつきを遠近で比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/architecture.glsl L8`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/architecture.glsl#L8)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
