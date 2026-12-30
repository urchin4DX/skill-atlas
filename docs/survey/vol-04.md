# 04　距離で描く形と空間操作

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

30件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v073"></a>

## V073　距離をたどる立体

Sphere tracing　**A　GLSL関数**

視線上で近い表面までの安全な距離だけ進み、形に届く点を描く。

- **構成**　視点・光線・形までの距離
- **変える値**　歩数・終了距離
- **見せ方**　歩幅の円を並べる
- **応用**　数式の彫刻
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　歩数と画面占有率を同時に測り、細い形の飛び越しを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/raymarch.glsl L19`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/raymarch.glsl#L19)

<a id="v074"></a>

## V074　箱の骨組み

Box frame　**A　GLSL関数**

各軸の端からの距離で縁だけ残し中を空ける。

- **構成**　視線・距離式・表面の判定
- **変える値**　箱寸法・縁幅
- **見せ方**　断面の等距離線
- **応用**　入れ子の塔
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　歩数と画面占有率を同時に測り、細い形の飛び越しを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L34`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L34)

<a id="v075"></a>

## V075　鎖の一環

Chain link　**A　GLSL関数**

曲がった両端と直線部から等距離の管を作る。

- **構成**　視線・距離式・表面の判定
- **変える値**　直線長・管径
- **見せ方**　中心線を表示
- **応用**　交互に回した鎖
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　歩数と画面占有率を同時に測り、細い形の飛び越しを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L64`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L64)

<a id="v076"></a>

## V076　切れた輪

Capped torus　**A　GLSL関数**

角度範囲の端を丸く閉じた弧にする。

- **構成**　視線・距離式・表面の判定
- **変える値**　角度・太さ
- **見せ方**　端だけ拡大
- **応用**　腕輪
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　歩数と画面占有率を同時に測り、細い形の飛び越しを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L55`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L55)

<a id="v077"></a>

## V077　丸い先細り

Rounded cone　**A　GLSL関数**

異なる大きさの丸い端を滑らかに結ぶ。

- **構成**　視線・距離式・表面の判定
- **変える値**　両端径・高さ
- **見せ方**　球と接線
- **応用**　枝先や指
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　歩数と画面占有率を同時に測り、細い形の飛び越しを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L123`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L123)

<a id="v078"></a>

## V078　薄い鉢

Hollow sphere cut　**A　GLSL関数**

球の薄い層を一定の高さで切る。

- **構成**　視線・距離式・表面の判定
- **変える値**　切断高・肉厚
- **見せ方**　中心断面
- **応用**　陶器
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　歩数と画面占有率を同時に測り、細い形の飛び越しを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L148`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L148)

<a id="v079"></a>

## V079　球形のくぼみ

Spherical cavity　**A　GLSL関数**

別の球が重なる側に丸い凹みを作る。

- **構成**　視線・距離式・表面の判定
- **変える値**　二球の径・距離
- **見せ方**　両球の輪郭
- **応用**　クレーター
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　歩数と画面占有率を同時に測り、細い形の飛び越しを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L199`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L199)

<a id="v080"></a>

## V080　ジャイロイド

Gyroid　**A　GLSL関数**

三方向の波の組合せが一定値になる所に連続した迷路ができる。

- **構成**　視線・距離式・表面の判定
- **変える値**　周期・厚さ
- **見せ方**　平行断面を送る
- **応用**　多孔質の殻
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　壁の薄さに対し歩幅が大きすぎて穴が開かないか検査
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L178`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L178)

<a id="v081"></a>

## V081　二次曲線の線材

Bézier strand　**A　GLSL関数**

三点で曲がりを指定し曲線までの距離で太さを与える。

- **構成**　視線・距離式・表面の判定
- **変える値**　制御点・線径
- **見せ方**　制御多角形
- **応用**　曲面の溝
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　歩数と画面占有率を同時に測り、細い形の飛び越しを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L211`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L211)

<a id="v082"></a>

## V082　形の和

Union　**A　GLSL関数**

二つの表面までの符号付き距離の小さい側を残す。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　間隔・大きさ
- **見せ方**　採用した形で色分け
- **応用**　複合部材
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L14`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L14)

<a id="v083"></a>

## V083　共通部分

Intersection　**A　GLSL関数**

両方の内側にある部分だけを残す。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　角度・重なり
- **見せ方**　二つの外形を透過
- **応用**　レンズ形
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L24`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L24)

<a id="v084"></a>

## V084　形の差

Difference　**A　GLSL関数**

刃の内外を反転して元の形から引く。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　刃の位置・幅
- **見せ方**　削られた領域
- **応用**　透かし模様
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L19`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L19)

<a id="v085"></a>

## V085　滑らかな融合

Smooth union　**A　GLSL関数**

境目で距離を徐々に混ぜ、塊同士が溶け合う。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　混合幅・間隔
- **見せ方**　硬い和と比較
- **応用**　粘る液滴
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L30`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L30)

<a id="v086"></a>

## V086　丸い削り跡

Smooth subtraction　**A　GLSL関数**

くり抜く境界だけ滑らかに接続する。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　削り幅・丸み
- **見せ方**　境界断面
- **応用**　生物のくぼみ
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L43`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L43)

<a id="v087"></a>

## V087　斜面での接合

Chamfer union　**A　GLSL関数**

二つの面の間を斜めの平面で埋める。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　斜面幅
- **見せ方**　交点の拡大
- **応用**　機械の継手
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L68`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L68)

<a id="v088"></a>

## V088　階段状の接合

Stair union　**A　GLSL関数**

距離の境目を一定幅ごとに折って段にする。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　段数・幅
- **見せ方**　横断面
- **応用**　段状の台座
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L76`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L76)

<a id="v089"></a>

## V089　線彫り

Engraving　**A　GLSL関数**

模様までの距離で表面に細い溝を切る。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　深さ・位置
- **見せ方**　溝の断面
- **応用**　紋章の刻印
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L86`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L86)

<a id="v090"></a>

## V090　中空化

Onion shell　**A　GLSL関数**

表面の内外に同じ厚みを残す。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　厚み
- **見せ方**　殻を半分に切る
- **応用**　薄膜の模型
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L98`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L98)

<a id="v091"></a>

## V091　中央の引き伸ばし

Elongation　**A　GLSL関数**

中央の座標を一定範囲まとめ、端の丸みを残したまま延ばす。

- **構成**　元の距離・加工境界・合成後の距離
- **変える値**　軸別の長さ
- **見せ方**　元形と端を重ねる
- **応用**　長穴の部品
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　接合部の穴、極小幅の精度、距離計算の回数を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/operators.glsl L117`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/operators.glsl#L117)

<a id="v092"></a>

## V092　有限反復

Finite repetition　**A　GLSL関数**

空間を区切り、指定した数の区画だけ同じ形を参照する。

- **構成**　区画または変形軸・元座標・写した座標
- **変える値**　間隔・区画数
- **見せ方**　格子番号
- **応用**　柱廊
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　変形で歩幅が大きすぎる場合の欠けと反復端の明滅を検査
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/domain.glsl L22`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/domain.glsl#L22)

<a id="v093"></a>

## V093　交互の鏡写し

Mirrored tiling　**A　GLSL関数**

隣の区画で座標を反転し境界で柄をつなぐ。

- **構成**　区画または変形軸・元座標・写した座標
- **変える値**　区画幅・向き
- **見せ方**　奇偶で二色
- **応用**　鏡回廊
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　変形で歩幅が大きすぎる場合の欠けと反復端の明滅を検査
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/domain.glsl L27`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/domain.glsl#L27)

<a id="v094"></a>

## V094　放射反復

Polar repetition　**A　GLSL関数**

角度を一扇に戻して同じ部品を円周に並べる。

- **構成**　区画または変形軸・元座標・写した座標
- **変える値**　分割数・半径
- **見せ方**　元の一片
- **応用**　歯車の歯
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　変形で歩幅が大きすぎる場合の欠けと反復端の明滅を検査
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/domain.glsl L37`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/domain.glsl#L37)

<a id="v095"></a>

## V095　ねじり

Twist　**A　GLSL関数**

高さによって断面を回す。

- **構成**　区画または変形軸・元座標・写した座標
- **変える値**　ねじり率
- **見せ方**　水平輪の印
- **応用**　螺旋柱
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　変形で歩幅が大きすぎる場合の欠けと反復端の明滅を検査
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/domain.glsl L77`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/domain.glsl#L77)

<a id="v096"></a>

## V096　曲げ

Bend　**A　GLSL関数**

場所に応じて局所の方向を回し棒をしならせる。

- **構成**　区画または変形軸・元座標・写した座標
- **変える値**　曲率・軸
- **見せ方**　格子の変形
- **応用**　曲がる触手
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・距離を返す場面定義
- **Android**　変形で歩幅が大きすぎる場合の欠けと反復端の明滅を検査
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/domain.glsl L84`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/domain.glsl#L84)

<a id="v097"></a>

## V097　記録した立体の再構成

SDF atlas　**B　新規実装**

輪切りの距離画像を一枚に並べ、隣の層を補間して形を戻す。

- **構成**　距離の切片・格子・層間の補間
- **変える値**　格子幅・層数
- **見せ方**　切片と復元面
- **応用**　複雑な接触判定
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・格子化した距離データ
- **Android**　標本密度とメモリ使用量を記録し、斜めの視点で欠けを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L346`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L346)

<a id="v098"></a>

## V098　三角面からの内外判定

Solid angle volume　**B　新規実装**

閉じた面が観測点を包む度合いを足し内部を塗り分ける。

- **構成**　向きをそろえた面・観測点・包む角度
- **変える値**　面の向き・しきい値
- **見せ方**　判定点を断面上で移動
- **応用**　殻の穴探し
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　標本密度とメモリ使用量を記録し、斜めの視点で欠けを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/sdf3d.glsl L305`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/sdf3d.glsl#L305)

<a id="v099"></a>

## V099　楕円の重なりによる立体

Gaussian splatting　**C　組合せ案**

三次元のぼかした粒を画面の楕円に写し、手前から色を重ねる。

- **構成**　粒の中心・三軸の広がり・透明度
- **変える値**　軸長・濃度
- **見せ方**　粒の楕円と深度順
- **応用**　霧状の点群
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理・楕円の向き・大きさと奥行き順の管理
- **Android**　重なる楕円の面積と並べ替え時間を測る
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S54 形状と頂点の生成](skills.md#s54)
- **根拠**　[`tools/shader-skills/glsl/splat.glsl L82`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/splat.glsl#L82)

<a id="v100"></a>

## V100　左右一対の有機形

Bilobed form　**B　新規実装**

二つの丸い塊を滑らかに接ぎ左右のくぼみを作る。

- **構成**　標本・空間での分布・画面への投影
- **変える値**　間隔・混ざる幅
- **見せ方**　左右の距離を二色に
- **応用**　種の殻
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　標本密度とメモリ使用量を記録し、斜めの視点で欠けを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/references/formula-cookbook.md L232`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/formula-cookbook.md#L232)

<a id="v101"></a>

## V101　円筒状の細胞列

Cylindrical lattice　**B　新規実装**

円周と高さを区切り列ごとに小さな形を繰り返す。

- **構成**　標本・空間での分布・画面への投影
- **変える値**　列数・角度差
- **見せ方**　円筒を開いた図
- **応用**　塔の外皮
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　標本密度とメモリ使用量を記録し、斜めの視点で欠けを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/references/formula-code-couples-sdf.md L418`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/formula-code-couples-sdf.md#L418)

<a id="v102"></a>

## V102　方向のある繊維束

Strand clumps　**B　新規実装**

細い管を束ねて長さ方向に沿って揺らぎを伸ばす。

- **構成**　標本・空間での分布・画面への投影
- **変える値**　太さ・束の密度
- **見せ方**　一本と束を比較
- **応用**　毛のある表面
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　標本密度とメモリ使用量を記録し、斜めの視点で欠けを確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/references/formula-code-couples-sdf.md L688`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/formula-code-couples-sdf.md#L688)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
