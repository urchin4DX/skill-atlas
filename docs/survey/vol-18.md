# 18　画面合成・時間変化・撮影効果

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

34件。すべて静的調査に基づく候補で、今回は動作未確認です。構造の見せ方、変更する値、応用、端末での確認点は調査からの提案です。

<a id="v435"></a>

## V435　光のにじみ

Bloom　**A　コード・設定例**

明るい部分を取り出してぼかし元の画面へ足す。

- **構成**　入力画像・処理対象・合成先
- **変える値**　強さ・半径・しきい値
- **見せ方**　ぼけだけ表示
- **応用**　ネオン
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)、[S50 高輝度のにじみ](skills.md#s50)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L39`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L39)

<a id="v436"></a>

## V436　選んだ物だけの発光

Selective bloom　**A　コード・設定例**

対象外を暗くした画像でにじみを作り元へ戻す。

- **構成**　入力画像・処理対象・合成先
- **変える値**　所属層・強さ
- **見せ方**　発光対象を白黒化
- **応用**　魔法の道具
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)、[S50 高輝度のにじみ](skills.md#s50)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L108`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L108)

<a id="v437"></a>

## V437　被写界深度

Depth of field　**A　コード・設定例**

焦点面から離れるほど像をぼかす。

- **構成**　入力画像・処理対象・合成先
- **変える値**　焦点位置・絞り
- **見せ方**　焦点面を線で表示
- **応用**　ミニチュア
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L192`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L192)

<a id="v438"></a>

## V438　画面から作る陰り

SSAO　**A　コード・設定例**

近くの奥行きの差から塞がった所を暗くする。

- **構成**　入力画像・処理対象・合成先
- **変える値**　半径・距離範囲
- **見せ方**　陰り成分
- **応用**　家具の接地
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L217`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L217)

<a id="v439"></a>

## V439　選択輪郭

Outline　**A　コード・設定例**

選んだ物の境界を探し、隠れた辺と見える辺を区別する。

- **構成**　入力画像・処理対象・合成先
- **変える値**　線幅・色
- **見せ方**　選択マスク
- **応用**　部品の位置
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L239`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L239)

<a id="v440"></a>

## V440　フィルム粒

Film grain　**A　コード・設定例**

明暗に細かなゆらぎを重ねる。

- **構成**　入力画像・処理対象・合成先
- **変える値**　強度・白黒化
- **見せ方**　静止画像との差
- **応用**　古い映像
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L265`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L265)

<a id="v441"></a>

## V441　信号の崩れ

Glitch　**A　コード・設定例**

画像の一部がずれて瞬間的に乱れる。

- **構成**　入力画像・処理対象・合成先
- **変える値**　発生間隔・強さ
- **見せ方**　一コマずつ比較
- **応用**　通信障害
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　強い点滅を避け、静止コマで色と位置の乱れを調べる
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L268`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L268)

<a id="v442"></a>

## V442　網点印刷

Halftone　**A　コード・設定例**

画面の明暗を印刷風の点に変える。

- **構成**　入力画像・処理対象・合成先
- **変える値**　点径・散らばり
- **見せ方**　原画を拡大比較
- **応用**　漫画風
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L272`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L272)

<a id="v443"></a>

## V443　周辺減光

Vignette　**A　コード・設定例**

画面中心から離れるほど暗くする。

- **構成**　入力画像・処理対象・合成先
- **変える値**　範囲・暗さ
- **見せ方**　明るさの同心円
- **応用**　注目点の誘導
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L275`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L275)

<a id="v444"></a>

## V444　粗い画素の立体

Pixelated rendering　**A　コード・設定例**

低い解像度の格子に合わせ立体を階段状に見せる。

- **構成**　入力画像・処理対象・合成先
- **変える値**　画素幅・輪郭強度
- **見せ方**　拡大格子
- **応用**　レトロな街
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L291`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L291)

<a id="v445"></a>

## V445　画面全体の波打ち

Screen wave　**A　コード・設定例**

波で元の画像を読む位置を時間変化させる。

- **構成**　入力画像・処理対象・合成先
- **変える値**　振幅・速度
- **見せ方**　読み出し格子
- **応用**　水中の揺らぎ
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L309`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L309)

<a id="v446"></a>

## V446　輪郭の階段の緩和

SMAA　**A　コード・設定例**

画面上の縁の形を見つけ隣接色を混ぜる。

- **構成**　入力画像・処理対象・合成先
- **変える値**　解像度・有無
- **見せ方**　斜線を拡大
- **応用**　細い手すり
- **環境**　Three.js・中間画像と画面合成・EffectComposerと該当パス
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S63 描画後の画像効果](skills.md#s63)
- **根拠**　[`.agents/skills/threejs-postprocessing/SKILL.md L68`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/threejs-postprocessing/SKILL.md#L68)

<a id="v447"></a>

## V447　地平角による遮蔽

GTAO　**B　新規実装**

画素から周囲を見上げる角度で光の入る範囲を測る。

- **構成**　入力画像・処理対象・合成先
- **変える値**　半径・方向数
- **見せ方**　角度と深度を表示
- **応用**　角の陰りの診断。将来資料
- **環境**　Three.js・中間画像と画面合成・深度と法線。TSL版はWebGPU対応を別途確認
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S74 奥まった場所の陰り](skills.md#s74)
- **根拠**　[`knowledge/rendering/graphics/threejs-screen-space-ambient-occlusion/references/gtao-bent-normal-pipeline.md L113`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-screen-space-ambient-occlusion/references/gtao-bent-normal-pipeline.md#L113)

<a id="v448"></a>

## V448　空いている方向

Bent normals　**B　新規実装**

光を遮られにくい方向を求め間接光の向きを補う。

- **構成**　入力画像・処理対象・合成先
- **変える値**　探索半径・重み
- **見せ方**　方向の矢印
- **応用**　くぼみの明るさ。将来資料
- **環境**　Three.js・中間画像と画面合成・深度と法線・深度と法線、遮蔽の方向推定
- **Android**　全画面処理の回数と中間画像の容量を記録し、深度境界のにじみを確認
- **スキル**　[S74 奥まった場所の陰り](skills.md#s74)
- **根拠**　[`knowledge/rendering/graphics/threejs-screen-space-ambient-occlusion/references/gtao-bent-normal-pipeline.md L1`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-screen-space-ambient-occlusion/references/gtao-bent-normal-pipeline.md#L1)

<a id="v449"></a>

## V449　明暗への順応

Exposure adaptation　**B　新規実装**

画面の輝度分布から目標を求め露出をゆっくり追従させる。

- **構成**　入力色・変換の規則・表示色
- **変える値**　応答時間・基準明度
- **見せ方**　輝度分布と時間線
- **応用**　屋外から洞窟
- **環境**　Three.js・中間画像と画面合成・線形色の入力
- **Android**　画面輝度をそろえ、白飛びと暗い階調の段差を比較
- **スキル**　[S52 露出と色調整](skills.md#s52)
- **根拠**　[`knowledge/rendering/graphics/threejs-exposure-color-grading/references/scene-referred-color-pipeline.md L61`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-exposure-color-grading/references/scene-referred-color-pipeline.md#L61)

<a id="v450"></a>

## V450　色の変換表

Color grading LUT　**B　新規実装**

入力色を三軸の表から引き直し画面全体の色調を変える。

- **構成**　入力色・三次元の色表・出力色
- **変える値**　変換表・混合率
- **見せ方**　色見本の変化
- **応用**　季節の違い
- **環境**　Three.js・中間画像と画面合成・線形色の入力・色変換表
- **Android**　画面輝度をそろえ、白飛びと暗い階調の段差を比較
- **スキル**　[S52 露出と色調整](skills.md#s52)
- **根拠**　[`knowledge/rendering/graphics/threejs-exposure-color-grading/references/scene-referred-color-pipeline.md L96`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-exposure-color-grading/references/scene-referred-color-pipeline.md#L96)

<a id="v451"></a>

## V451　明るさの圧縮

Reinhard　**A　GLSL関数**

指定した明るさを白として強い光の幅を圧縮する。

- **構成**　入力色・変換の規則・表示色
- **変える値**　白の基準・入力倍率
- **見せ方**　明るさ曲線
- **応用**　白い空
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　画面輝度をそろえ、白飛びと暗い階調の段差を比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S52 露出と色調整](skills.md#s52)
- **根拠**　[`tools/shader-skills/glsl/tonemap.glsl L84`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/tonemap.glsl#L84)

<a id="v452"></a>

## V452　映画調の階調

ACES fit　**A　GLSL関数**

近似曲線で暗部、中間、明部の差を調整する。

- **構成**　入力色・変換の規則・表示色
- **変える値**　露出
- **見せ方**　灰色の階段
- **応用**　炎
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　画面輝度をそろえ、白飛びと暗い階調の段差を比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S52 露出と色調整](skills.md#s52)
- **根拠**　[`tools/shader-skills/glsl/tonemap.glsl L71`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/tonemap.glsl#L71)

<a id="v453"></a>

## V453　高輝度の色の収束

AgX　**A　GLSL関数**

広い明るさを圧縮し強い色を白へ近づける。

- **構成**　入力色・変換の規則・表示色
- **変える値**　入力強度・コントラスト
- **見せ方**　色付きの光の階段
- **応用**　ネオン
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　画面輝度をそろえ、白飛びと暗い階調の段差を比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S52 露出と色調整](skills.md#s52)
- **根拠**　[`tools/shader-skills/glsl/tonemap.glsl L11`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/tonemap.glsl#L11)

<a id="v454"></a>

## V454　素材色を保つ階調

Neutral mapping　**A　GLSL関数**

明るい部分をなだらかに抑える。

- **構成**　入力色・変換の規則・表示色
- **変える値**　入力強度
- **見せ方**　色票を前後比較
- **応用**　商品展示
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　画面輝度をそろえ、白飛びと暗い階調の段差を比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S52 露出と色調整](skills.md#s52)
- **根拠**　[`tools/shader-skills/glsl/tonemap.glsl L51`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/tonemap.glsl#L51)

<a id="v455"></a>

## V455　色の段差を散らす

Dithering　**A　GLSL関数**

微細な乱れを足し階調の境界を目立ちにくくする。

- **構成**　入力色・変換の規則・表示色
- **変える値**　雑音幅・出力精度
- **見せ方**　暗部の拡大
- **応用**　夕空
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　画面輝度をそろえ、白飛びと暗い階調の段差を比較
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S52 露出と色調整](skills.md#s52)
- **根拠**　[`tools/shader-skills/glsl/post.glsl L46`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/post.glsl#L46)

<a id="v456"></a>

## V456　線形光の合成

Linear compositing　**B　新規実装**

光量として重ねてから一度だけ表示用の色に戻す。

- **構成**　入力色・変換の規則・表示色
- **変える値**　露出・処理順
- **見せ方**　変換の前後を比較
- **応用**　半透明の縁
- **環境**　Three.js・中間画像と画面合成
- **Android**　画面輝度をそろえ、白飛びと暗い階調の段差を比較
- **スキル**　[S55 画像合成の順序](skills.md#s55)
- **根拠**　[`knowledge/rendering/graphics/threejs-image-pipeline/references/production-image-pipeline.md L54`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-image-pipeline/references/production-image-pipeline.md#L54)

<a id="v457"></a>

## V457　画面外の余白

Guard bands　**B　新規実装**

画面より広く描いてぼかしの端に必要な色を確保する。

- **構成**　入力色・変換の規則・表示色
- **変える値**　余白・ぼけ半径
- **見せ方**　切り出し枠
- **応用**　画面端の発光
- **環境**　Three.js・中間画像と画面合成
- **Android**　画面輝度をそろえ、白飛びと暗い階調の段差を比較
- **スキル**　[S55 画像合成の順序](skills.md#s55)
- **根拠**　[`knowledge/rendering/graphics/threejs-image-pipeline/references/production-image-pipeline.md L54`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-image-pipeline/references/production-image-pipeline.md#L54)

<a id="v458"></a>

## V458　前の画面の再投影

Reprojection　**B　新規実装**

同じ地点が前に映った位置を探して色を混ぜる。

- **構成**　前の画像・現在の画像・混合条件
- **変える値**　履歴比・深度許容値
- **見せ方**　参照先を矢印に
- **応用**　遠景の安定化
- **環境**　Three.js・中間画像と画面合成
- **Android**　回転・復帰直後の履歴の取り違えと記録面の容量を確認
- **スキル**　[S77 動いた時の画質安定](skills.md#s77)、[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`knowledge/rendering/graphics/threejs-temporal-stability/references/temporal-stability-and-aa.md L3`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-temporal-stability/references/temporal-stability-and-aa.md#L3)

<a id="v459"></a>

## V459　新しく見えた面の処理

Disocclusion　**B　新規実装**

奥行きが変わった部分は以前の色を捨てて残像を抑える。

- **構成**　前の画像・現在の画像・混合条件
- **変える値**　深度差・速度
- **見せ方**　破棄領域
- **応用**　移動する人物
- **環境**　Three.js・中間画像と画面合成
- **Android**　回転・復帰直後の履歴の取り違えと記録面の容量を確認
- **スキル**　[S77 動いた時の画質安定](skills.md#s77)、[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`knowledge/rendering/graphics/threejs-temporal-stability/references/motion-bisection-and-plausibility.md L20`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-temporal-stability/references/motion-bisection-and-plausibility.md#L20)

<a id="v460"></a>

## V460　履歴色の制限

Variance clipping　**B　新規実装**

近くの色から外れすぎた過去の色を戻す。

- **構成**　前の画像・現在の画像・混合条件
- **変える値**　許容幅・履歴長
- **見せ方**　補正箇所を強調
- **応用**　細い枝
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　回転・復帰直後の履歴の取り違えと記録面の容量を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S77 動いた時の画質安定](skills.md#s77)
- **根拠**　[`tools/shader-skills/glsl/temporal.glsl L134`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/temporal.glsl#L134)

<a id="v461"></a>

## V461　消えていく残像

Feedback trails　**C　組合せ案**

前の画像を薄めながら新しい軌跡を足す。

- **構成**　前の画像・現在の画像・混合条件
- **変える値**　減衰・更新間隔
- **見せ方**　履歴だけ表示
- **応用**　光の筆
- **環境**　Three.js・中間画像と画面合成・交互に読み書きする二枚の画像
- **Android**　回転・復帰直後の履歴の取り違えと記録面の容量を確認
- **スキル**　[S78 時間が残る表面](skills.md#s78)、[S77 動いた時の画質安定](skills.md#s77)
- **根拠**　[`knowledge/rendering/graphics/threejs-temporal-surfaces/references/ping-pong-accumulation.md L107`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/rendering/graphics/threejs-temporal-surfaces/references/ping-pong-accumulation.md#L107)

<a id="v462"></a>

## V462　反射を介した場面転換

Reflection transition　**B　新規実装**

次の映像を鏡面の枠に写し手前の輪郭を残して接続する。

- **構成**　元画像・投影位置・変化量
- **変える値**　枠の位置・反射量
- **見せ方**　重なる四隅
- **応用**　窓を抜ける場面
- **環境**　Three.js・中間画像と画面合成
- **Android**　動きの速い場面と停止時を比較し、余分な画面合成の負荷を測る
- **スキル**　[S25 動きでつなぐ場面転換](skills.md#s25)
- **根拠**　[`knowledge/procedural-art/design-motion-for-shot-transitions.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/design-motion-for-shot-transitions.md#L7)

<a id="v463"></a>

## V463　動きのぼけ

Shutter blur　**B　新規実装**

短い時間の複数の姿勢を光量で平均する。

- **構成**　元画像・投影位置・変化量
- **変える値**　露光時間・標本数
- **見せ方**　時刻別の像
- **応用**　素早い移動
- **環境**　Three.js・中間画像と画面合成
- **Android**　動きの速い場面と停止時を比較し、余分な画面合成の負荷を測る
- **スキル**　[S25 動きでつなぐ場面転換](skills.md#s25)
- **根拠**　[`knowledge/procedural-art/design-motion-for-shot-transitions.md L13`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/design-motion-for-shot-transitions.md#L13)

<a id="v464"></a>

## V464　放射状のぼけ

Zoom blur　**B　新規実装**

注目点を中心に倍率の異なる画像を重ねる。

- **構成**　元画像・投影位置・変化量
- **変える値**　中心・範囲
- **見せ方**　重ねた枠
- **応用**　急接近
- **環境**　Three.js・中間画像と画面合成
- **Android**　動きの速い場面と停止時を比較し、余分な画面合成の負荷を測る
- **スキル**　[S25 動きでつなぐ場面転換](skills.md#s25)
- **根拠**　[`knowledge/procedural-art/design-motion-for-shot-transitions.md L13`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/design-motion-for-shot-transitions.md#L13)

<a id="v465"></a>

## V465　速度で変わる色ずれ

Chromatic zoom　**B　新規実装**

接近速度と中心からの距離で色別の位置をずらす。

- **構成**　元画像・投影位置・変化量
- **変える値**　速度・分離量
- **見せ方**　三色の輪郭
- **応用**　場面の切替
- **環境**　Three.js・中間画像と画面合成
- **Android**　動きの速い場面と停止時を比較し、余分な画面合成の負荷を測る
- **スキル**　[S25 動きでつなぐ場面転換](skills.md#s25)
- **根拠**　[`knowledge/procedural-art/design-motion-for-shot-transitions.md L14`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/knowledge/procedural-art/design-motion-for-shot-transitions.md#L14)

<a id="v466"></a>

## V466　曲面に沿う網点

Object halftone　**C　組合せ案**

線画の濃淡を点の径に置き換え物体座標に固定する。

- **構成**　元画像・投影位置・変化量
- **変える値**　線幅・点径
- **見せ方**　画面固定と比較
- **応用**　版画調の彫刻
- **環境**　WebGL2・GLSL ES 3.00と描画用の接続
- **Android**　動きの速い場面と停止時を比較し、余分な画面合成の負荷を測る
- **スキル**　[S32 網点と線画](skills.md#s32)、[S75 シェーダーの組み込み](skills.md#s75)
- **根拠**　[`.agents/skills/illustration-halftone-line/SKILL.md L7`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/.agents/skills/illustration-halftone-line/SKILL.md#L7)

<a id="v467"></a>

## V467　反射像の残像補正

Reflection reprojection　**B　新規実装**

表面の奥に仮想の反射点を置き前の像を探す。

- **構成**　過去の座標・現在の色・履歴の重み
- **変える値**　反射距離・履歴比
- **見せ方**　表面と仮想点を表示
- **応用**　鏡面の移動
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　履歴を消した状態と比べ、視点切替直後の二重像を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)、[S77 動いた時の画質安定](skills.md#s77)
- **根拠**　[`tools/shader-skills/glsl/temporal.glsl L42`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/temporal.glsl#L42)

<a id="v468"></a>

## V468　時間方向の縁の補間

Temporal antialiasing　**B　新規実装**

わずかにずれた位置で繰り返し描き、位置合わせして階段を減らす。

- **構成**　過去の座標・現在の色・履歴の重み
- **変える値**　ずれ幅・履歴比
- **見せ方**　標本位置を並べる
- **応用**　細い電線
- **環境**　WebGL2・GLSL ES 3.00。関数の呼び出しと表示処理
- **Android**　履歴を消した状態と比べ、視点切替直後の二重像を確認
- **スキル**　[S43 数式によるシェーダー表現](skills.md#s43)
- **根拠**　[`tools/shader-skills/glsl/temporal.glsl L8`](https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/tools/shader-skills/glsl/temporal.glsl#L8)

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)
