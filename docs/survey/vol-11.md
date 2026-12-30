# 11　樹木・草花・風

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

23件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v257"></a>

## V257　枝の太さの配分

Pipe branching　**B　新規実装**

親の断面積を子の枝へ振り分け、先ほど細くする。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　分岐数・半径比
- **見せ方**　断面積を円で比較
- **応用**　樹木の骨格
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L35`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L35)

<a id="v258"></a>

## V258　トネリコの成長

Ash growth　**B　新規実装**

節から伸びる主軸と側枝を分け、断面を変えながら樹皮をつなぐ。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　節長・分岐角
- **見せ方**　成長段階を表示
- **応用**　並木
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/structured-ash-growth-system.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/structured-ash-growth-system.md#L1)

<a id="v259"></a>

## V259　丸い広葉樹

Broadleaf crown　**B　新規実装**

横に開く枝の先へ葉を集め空の抜ける隙間を残す。

- **構成**　主枝・小枝・葉の束
- **変える値**　枝角・葉密度
- **見せ方**　幹から順に表示
- **応用**　森
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L22`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L22)

<a id="v260"></a>

## V260　柱状の広葉樹

Columnar tree　**B　新規実装**

短い枝を上向きにして細長い樹冠を作る。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　枝長・仰角
- **見せ方**　高さごとの枝幅
- **応用**　並木道
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L23`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L23)

<a id="v261"></a>

## V261　花木

Blossoming tree　**B　新規実装**

水平に伸びる枝の節に花弁とつぼみを集める。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　花径・開花率
- **見せ方**　一節を拡大
- **応用**　春の庭
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L24`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L24)

<a id="v262"></a>

## V262　層状の針葉樹

Conifer whorls　**B　新規実装**

一定の高さごとに枝を放射し先を垂らす。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　段間隔・垂れ角
- **見せ方**　輪ごとの色分け
- **応用**　雪景色
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L25`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L25)

<a id="v263"></a>

## V263　傘状の松

Umbrella pine　**B　新規実装**

長い裸の幹の上で枝を広げ小枝の先に針葉を束ねる。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　幹高・枝幅
- **見せ方**　葉束を外す
- **応用**　海岸林
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L26`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L26)

<a id="v264"></a>

## V264　糸杉

Cypress　**B　新規実装**

急角度の短い枝に密な葉をつけ先を絞る。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　高さ比・枝角
- **見せ方**　輪郭比較
- **応用**　庭園
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L27`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L27)

<a id="v265"></a>

## V265　ヤシ

Palm　**B　新規実装**

節のある幹の頂点から細葉のついた長い葉軸を曲げる。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　葉数・垂れ
- **見せ方**　一枚の葉を分解
- **応用**　南国の浜
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L28`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L28)

<a id="v266"></a>

## V266　株立ち低木

Shrub　**B　新規実装**

一つの根元から複数の茎を立てて低く広げる。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　茎数・広がり
- **見せ方**　根元を透視
- **応用**　下草
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L29`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L29)

<a id="v267"></a>

## V267　刈り込み

Topiary　**B　新規実装**

枝の骨組みの外側を一定の形にそろえる。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　外形・葉密度
- **見せ方**　外形と内部を比較
- **応用**　幾何学庭園
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L30`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L30)

<a id="v268"></a>

## V268　つる植物

Climbing vine　**B　新規実装**

支持面に沿う茎から葉柄を出し葉を重ねる。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　節間・面からの距離
- **見せ方**　茎の経路
- **応用**　壁のツタ
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L31`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L31)

<a id="v269"></a>

## V269　草の株

Grass tuft　**B　新規実装**

細くなる帯を根から扇状に曲げる。

- **構成**　根元・細い帯・先端色
- **変える値**　丈・開き
- **見せ方**　根から先へ色分け
- **応用**　逆光の草地
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L32`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L32)

<a id="v270"></a>

## V270　畝のある麦畑

Crop rows　**B　新規実装**

並んだ畝に茎、葉、穂を配り遠くにも列を残す。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　列間・丈
- **見せ方**　穂と畝を分離
- **応用**　風の波
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L78`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L78)

<a id="v271"></a>

## V271　花弁の立体

Flower cup　**B　新規実装**

花の付け根の周りに反った花弁を並べる。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　枚数・反り
- **見せ方**　横から花を分解
- **応用**　開花
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L24`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L24)

<a id="v272"></a>

## V272　樹冠を保つ遠景化

Canopy LOD　**B　新規実装**

遠い枝をまとめつつ葉の覆う面積を保つ。

- **構成**　生長の軸・枝や茎・葉や花の配置
- **変える値**　距離・集約率
- **見せ方**　空の隙間を比較
- **応用**　遠くの森
- **環境**　Three.js・反復配置または粒の更新
- **Android**　葉の透明な余白の重ね描きと遠景の輪郭の変化を確認
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/botanical-archetypes-lod-and-wind.md#L1)

<a id="v273"></a>

## V273　大規模な花畑

GPU flower field　**D　追加要件あり**

同じ場所に同じ花を生成し、視界に入る群だけを集めて描く。

- **構成**　個体の配置・周囲の条件・時刻
- **変える値**　範囲・距離段階
- **見せ方**　選ばれた区画
- **応用**　草原の移動
- **環境**　追加のGPU計算環境。WebGPUの対応・上限を確認・WebGPU・可視判定と配置バッファ
- **Android**　WebGPUの有無と保存容量の上限を確認。非対応時の表示は別設計
- **スキル**　[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/rendering/graphics/threejs-procedural-vegetation/references/gpu-culled-flower-field.md L69`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-procedural-vegetation/references/gpu-culled-flower-field.md#L69)

<a id="v274"></a>

## V274　奥行きを持つ遠景樹

Parallax impostor　**B　新規実装**

少ない面と深さの探索で視点移動時の枝のずれを残す。

- **構成**　個体の配置・周囲の条件・時刻
- **変える値**　切替距離・歩数
- **見せ方**　近景と横移動比較
- **応用**　遠い林
- **環境**　Three.js・反復配置または粒の更新
- **Android**　視界外の計算、風で広がる表示範囲、近景の頂点更新量を計測
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`tools/shader-skills/references/forest-lod-temporal.md L23`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/forest-lod-temporal.md#L23)

<a id="v275"></a>

## V275　水辺の植生分布

Habitat mosaic　**C　組合せ案**

水分と樹冠の覆いを共有し、シダ、低木、花の生える場所を分ける。

- **構成**　個体の配置・周囲の条件・時刻
- **変える値**　岸幅・空地半径
- **見せ方**　適地を三色に
- **応用**　森の開けた場所
- **環境**　Three.js・反復配置または粒の更新
- **Android**　視界外の計算、風で広がる表示範囲、近景の頂点更新量を計測
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`tools/shader-skills/references/vegetation-habitats.md L5`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/references/vegetation-habitats.md#L5)

<a id="v276"></a>

## V276　移る突風

Travelling gust　**B　新規実装**

地点ごとに風の周期をずらし強弱が移るようにする。

- **構成**　個体の配置・周囲の条件・時刻
- **変える値**　周期・強度
- **見せ方**　風の強さを帯で表示
- **応用**　草と枝の同期
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　視界外の計算、風で広がる表示範囲、近景の頂点更新量を計測
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`tools/shader-skills/glsl/foliage.glsl L35`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/foliage.glsl#L35)

<a id="v277"></a>

## V277　根を残す揺れ

Rooted sway　**B　新規実装**

根からの距離に応じて先を大きく曲げ、陰影の向きも合わせる。

- **構成**　個体の配置・周囲の条件・時刻
- **変える値**　強度・丈
- **見せ方**　静止位置と重ねる
- **応用**　風の花畑
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　視界外の計算、風で広がる表示範囲、近景の頂点更新量を計測
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`tools/shader-skills/glsl/foliage.glsl L68`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/foliage.glsl#L68)

<a id="v278"></a>

## V278　踏まれて戻る草

Contact recovery　**B　新規実装**

接触で倒れた量と戻る速度を記録し徐々に起こす。

- **構成**　個体の配置・周囲の条件・時刻
- **変える値**　範囲・復元速度
- **見せ方**　倒れた領域
- **応用**　通った跡
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　視界外の計算、風で広がる表示範囲、近景の頂点更新量を計測
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`tools/shader-skills/glsl/foliage.glsl L176`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/foliage.glsl#L176)

<a id="v279"></a>

## V279　再帰分岐樹

Recursive tree　**C　組合せ案**

枝の先に縮小した分岐規則を繰り返し左右に少し差を作る。

- **構成**　個体の配置・周囲の条件・時刻
- **変える値**　深さ・縮小比
- **見せ方**　世代別の色
- **応用**　珊瑚の構造
- **環境**　Three.js・反復配置または粒の更新
- **Android**　視界外の計算、風で広がる表示範囲、近景の頂点更新量を計測
- **スキル**　[S01 生成規則で描くアート](skills.md#s01)、[S71 枝葉・花畑の生成](skills.md#s71)
- **根拠**　[`knowledge/procedural-art/algorithmic-art.md L15`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/algorithmic-art.md#L15)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
