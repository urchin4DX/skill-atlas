# 12　水面・海岸・水中

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

26件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v280"></a>

## V280　単一方向の波

Directional wave　**A　GLSL関数**

進む波から高さと傾きを一緒に求めて光の動きをそろえる。

- **構成**　水面位置・傾き・流れや光
- **変える値**　波長・振幅・向き
- **見せ方**　山と傾きの矢印
- **応用**　運河
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`tools/shader-skills/glsl/water.glsl L18`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/water.glsl#L18)

<a id="v281"></a>

## V281　水深で変わる波速

Wave dispersion　**A　GLSL関数**

波長と深さで周期が変わり波の山がずれていく。

- **構成**　水面位置・傾き・流れや光
- **変える値**　水深・重力
- **見せ方**　同時に出た山を追う
- **応用**　浅瀬
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`tools/shader-skills/glsl/water.glsl L8`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/water.glsl#L8)

<a id="v282"></a>

## V282　水面の反射比

Dielectric Fresnel　**A　GLSL関数**

斜めに見るほど底より空が強く見える。

- **構成**　空気と水の屈折率・視線・面の向き
- **変える値**　入射角・屈折率
- **見せ方**　反射と透過の比
- **応用**　湖
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`tools/shader-skills/glsl/water.glsl L34`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/water.glsl#L34)

<a id="v283"></a>

## V283　水深による色の減衰

Beer attenuation　**A　GLSL関数**

水中を長く進むほど色ごとの光量が指数的に減る。

- **構成**　水面位置・傾き・流れや光
- **変える値**　吸収係数・経路長
- **見せ方**　色別の減衰曲線
- **応用**　深い淵
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`tools/shader-skills/glsl/water.glsl L51`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/water.glsl#L51)

<a id="v284"></a>

## V284　網状の疑似集光

Caustic lace　**A　GLSL関数**

動く明線の網で水底に揺れる光を近似する。

- **構成**　水面位置・傾き・流れや光
- **変える値**　時間・座標尺度
- **見せ方**　網だけ表示
- **応用**　プール
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`tools/shader-skills/glsl/water.glsl L67`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/water.glsl#L67)

<a id="v285"></a>

## V285　川底と岸の断面

Channel profile　**A　GLSL関数**

中心からの距離で底の平坦部と岸の傾斜をつなぐ。

- **構成**　中心線・川底・岸
- **変える値**　底幅・水深・岸高
- **見せ方**　横断図
- **応用**　渓流
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`tools/shader-skills/glsl/water.glsl L79`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/water.glsl#L79)

<a id="v286"></a>

## V286　水際の波帯

Shoreline bands　**A　GLSL関数**

岸までの距離と深さから波の届く帯を決める。

- **構成**　水面位置・傾き・流れや光
- **変える値**　波長・時刻
- **見せ方**　帯を白黒化
- **応用**　砂浜の縁
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`tools/shader-skills/glsl/water.glsl L96`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/water.glsl#L96)

<a id="v287"></a>

## V287　流れになびく水草

Current bend　**A　GLSL関数**

根からの高さで流れによる曲がりを変える。

- **構成**　根・高さ・流れの位相
- **変える値**　振幅・位相
- **見せ方**　元の軸と比較
- **応用**　水底の藻
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`tools/shader-skills/glsl/water.glsl L59`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/water.glsl#L59)

<a id="v288"></a>

## V288　多方向のうねり

Multi-wave surface　**B　新規実装**

方向の違う波を足して峰と谷の交差を作る。

- **構成**　水面位置・傾き・流れや光
- **変える値**　方向差・周期比
- **見せ方**　波を一本ずつ表示
- **応用**　湖面
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`knowledge/rendering/graphics/threejs-water-optics/references/water-surface-system.md L21`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-water-optics/references/water-surface-system.md#L21)

<a id="v289"></a>

## V289　細波の反射

Normal ripples　**B　新規実装**

形を増やさず面の向きだけを細かく変える。

- **構成**　水面位置・傾き・流れや光
- **変える値**　波密度・傾き
- **見せ方**　横の輪郭を固定
- **応用**　遠くの海
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　遠方の細波の明滅と長時間経過後の座標の精度を確認
- **スキル**　[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`knowledge/rendering/graphics/threejs-water-optics/references/water-surface-system.md L72`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-water-optics/references/water-surface-system.md#L72)

<a id="v290"></a>

## V290　局所波紋

Local ripples　**B　新規実装**

波源からの距離で到達時刻をずらし輪が広がる。

- **構成**　波源・波面・光や水底の像
- **変える値**　発生点・減衰
- **見せ方**　複数波源を別色
- **応用**　雨滴の干渉
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　背景を取り直す回数と水面が画面を覆う割合を測る
- **スキル**　[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`knowledge/rendering/graphics/threejs-water-optics/references/photoreal-water.md L60`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-water-optics/references/photoreal-water.md#L60)

<a id="v291"></a>

## V291　色の分かれる集光

Dispersive caustics　**B　新規実装**

水面で曲がった色ごとの光が底で密集して色縁を作る。

- **構成**　波源・波面・光や水底の像
- **変える値**　光方向・水深
- **見せ方**　水面からの光線
- **応用**　浅い水槽
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　背景を取り直す回数と水面が画面を覆う割合を測る
- **スキル**　[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`knowledge/rendering/graphics/threejs-water-optics/references/photoreal-water.md L76`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-water-optics/references/photoreal-water.md#L76)

<a id="v292"></a>

## V292　水面のきらめき

Sun glitter　**B　新規実装**

太陽を反射する向きの小波だけが瞬く。

- **構成**　波源・波面・光や水底の像
- **変える値**　太陽高度・傾斜分布
- **見せ方**　輝点の位置を抽出
- **応用**　夕日の光の道
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　背景を取り直す回数と水面が画面を覆う割合を測る
- **スキル**　[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`knowledge/rendering/graphics/threejs-water-optics/references/photoreal-water.md L91`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-water-optics/references/photoreal-water.md#L91)

<a id="v293"></a>

## V293　噴水の透ける膜

Fountain sheet　**B　新規実装**

曲がった水膜の表裏で背景の読み方を変える。

- **構成**　波源・波面・光や水底の像
- **変える値**　膜厚・法線
- **見せ方**　裏面のみ表示
- **応用**　水のアーチ
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　背景を取り直す回数と水面が画面を覆う割合を測る
- **スキル**　[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`knowledge/rendering/graphics/threejs-water-optics/references/water-surface-system.md L114`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-water-optics/references/water-surface-system.md#L114)

<a id="v294"></a>

## V294　光る流れ

Luminous flow　**B　新規実装**

流れに沿う発光分布を水面と周囲の面へ渡す。

- **構成**　波源・波面・光や水底の像
- **変える値**　発光幅・速度
- **見せ方**　発光源と受け面
- **応用**　夜光の水路
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　背景を取り直す回数と水面が画面を覆う割合を測る
- **スキル**　[S82 水と光のふるまい](skills.md#s82)
- **根拠**　[`knowledge/rendering/graphics/threejs-water-optics/references/luminescent-water.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-water-optics/references/luminescent-water.md#L1)

<a id="v295"></a>

## V295　広域を移動する水面

Recentered waves　**B　新規実装**

足元の区画を移し波の進み具合を引き継いで継ぎ目をなくす。

- **構成**　波源・波面・光や水底の像
- **変える値**　区画幅・周期
- **見せ方**　固定した岸の波を追う
- **応用**　航行
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　背景を取り直す回数と水面が画面を覆う割合を測る
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L14`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L14)

<a id="v296"></a>

## V296　水上の光輪

Water halo　**B　新規実装**

輪の面と視線で縁の強さを変え遠くで弱める。

- **構成**　波源・波面・光や水底の像
- **変える値**　半径・減衰距離
- **見せ方**　輪だけ分離
- **応用**　浮かぶ目印
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　背景を取り直す回数と水面が画面を覆う割合を測る
- **スキル**　[S41 光学と動く数理模様](skills.md#s41)
- **根拠**　[`knowledge/production-history/10D/visual.md L16`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/production-history/10D/visual.md#L16)

<a id="v297"></a>

## V297　周波数から作る外洋

Spectral ocean　**D　追加要件あり**

風向別の波の強さを大小の帯に分け、逆変換して海面に戻す。

- **構成**　風・波長帯・逆変換・変位面
- **変える値**　風向・格子数・帯域
- **見せ方**　帯ごとの変位
- **応用**　航海。GPU逆FFT
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認・WebGPU・複数の逆FFT計算面
- **Android**　GPU機能と浮動小数点の対応、変換用画像の総量と発熱を確認
- **スキル**　[S76 外洋から波打ち際まで](skills.md#s76)
- **根拠**　[`knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md L192`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md#L192)

<a id="v298"></a>

## V298　白波の履歴

Whitecap memory　**B　新規実装**

波の押し縮む場所に泡を作り徐々に消す。

- **構成**　外洋の波・局所の傾き・泡や反射
- **変える値**　圧縮しきい値・寿命
- **見せ方**　圧縮と泡を別表示
- **応用**　荒海
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　地平線付近のちらつきと履歴用の画像容量を測る
- **スキル**　[S76 外洋から波打ち際まで](skills.md#s76)
- **根拠**　[`knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md L283`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md#L283)

<a id="v299"></a>

## V299　巻き込む砕波

Plunging breaker　**B　新規実装**

浅瀬でせり上がった波頭が前へ巻き込み崩れる。

- **構成**　外洋の波・局所の傾き・泡や反射
- **変える値**　波高・砕け始め
- **見せ方**　側方の連続断面
- **応用**　磯の波
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　地平線付近のちらつきと履歴用の画像容量を測る
- **スキル**　[S76 外洋から波打ち際まで](skills.md#s76)
- **根拠**　[`knowledge/rendering/graphics/threejs-spectral-ocean/references/coastal-breaker-and-swash-ocean.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-spectral-ocean/references/coastal-breaker-and-swash-ocean.md#L1)

<a id="v300"></a>

## V300　浜の寄せ引き

Swash and backwash　**B　新規実装**

浅い水の厚さと流れを更新して砂浜を上り戻る。

- **構成**　外洋の波・局所の傾き・泡や反射
- **変える値**　浜勾配・抵抗
- **見せ方**　濡れた端を追う
- **応用**　引き波の筋
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　地平線付近のちらつきと履歴用の画像容量を測る
- **スキル**　[S76 外洋から波打ち際まで](skills.md#s76)
- **根拠**　[`knowledge/rendering/graphics/threejs-spectral-ocean/references/coastal-breaker-and-swash-ocean.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-spectral-ocean/references/coastal-breaker-and-swash-ocean.md#L1)

<a id="v301"></a>

## V301　遠方の反射帯

Slope-integrated reflection　**B　新規実装**

細波の傾きの分布をまとめて空と物体の反射をぼかす。

- **構成**　外洋の波・局所の傾き・泡や反射
- **変える値**　傾きの分散・距離
- **見せ方**　近景との切替
- **応用**　地平線
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　地平線付近のちらつきと履歴用の画像容量を測る
- **スキル**　[S76 外洋から波打ち際まで](skills.md#s76)
- **根拠**　[`knowledge/rendering/graphics/threejs-spectral-ocean/references/horizon-and-slope-optics.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-spectral-ocean/references/horizon-and-slope-optics.md#L1)

<a id="v302"></a>

## V302　スネルの窓

Snell window　**B　新規実装**

水中から見る空を屈折で円内に圧縮する。

- **構成**　水面・水中の視点・空の円
- **変える値**　屈折率・波面
- **見せ方**　見える角度の円錐
- **応用**　潜水視点
- **環境**　WebGL2・波や光路を計算するGLSL・水面の向きと環境画像
- **Android**　境界角の精度と水面を横切るときの色の跳びを確認
- **スキル**　[S76 外洋から波打ち際まで](skills.md#s76)
- **根拠**　[`knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md L385`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md#L385)

<a id="v303"></a>

## V303　水中の全反射

Total internal reflection　**B　新規実装**

限界角の外では水面が水底を映す鏡になる。

- **構成**　空気と水の境界・視線・水中の光
- **変える値**　入射角・屈折率
- **見せ方**　境界内外を二色に
- **応用**　水中洞窟
- **環境**　WebGL2・波や光路を計算するGLSL・水面の向きと環境画像
- **Android**　境界角の精度と水面を横切るときの色の跳びを確認
- **スキル**　[S76 外洋から波打ち際まで](skills.md#s76)
- **根拠**　[`knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md L389`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md#L389)

<a id="v304"></a>

## V304　水中光条

Underwater shafts　**B　新規実装**

水面から入る光の濃淡を水中で散乱させ筋にする。

- **構成**　空気と水の境界・視線・水中の光
- **変える値**　濁り・太陽高度
- **見せ方**　経路の断面
- **応用**　潜水するカメラ
- **環境**　WebGL2・波や光路を計算するGLSL
- **Android**　境界角の精度と水面を横切るときの色の跳びを確認
- **スキル**　[S76 外洋から波打ち際まで](skills.md#s76)
- **根拠**　[`knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md L518`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md#L518)

<a id="v305"></a>

## V305　水面をまたぐ視点

Waterline crossing　**B　新規実装**

視点が水面を越えた時に空気と水の境界処理を入れ替える。

- **構成**　空気と水の境界・視線・水中の光
- **変える値**　視点高・波高
- **見せ方**　上下の光路を比較
- **応用**　船から海中へ
- **環境**　WebGL2・波や光路を計算するGLSL・水面の向きと環境画像
- **Android**　境界角の精度と水面を横切るときの色の跳びを確認
- **スキル**　[S76 外洋から波打ち際まで](skills.md#s76)
- **根拠**　[`knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md L382`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-spectral-ocean/references/spectral-cascade-ocean-system.md#L382)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
