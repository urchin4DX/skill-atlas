# 3D表現と関連技法の全件索引

[調査概要](README.md) ・ [スキル](skills.md) ・ [表現索引](index.md) ・ [検証課題](checks.md)

|分類|A|B|C|D|計|
|---|---:|---:|---:|---:|---:|
|[01 基本形と面の構造](vol-01.md)|26|2|0|1|**29**|
|[02 精密加工と有機造形](vol-02.md)|4|22|0|0|**26**|
|[03 高次元・反転・数理造形](vol-03.md)|0|16|1|0|**17**|
|[04 距離で描く形と空間操作](vol-04.md)|24|5|1|0|**30**|
|[05 表面の色・材質・画像](vol-05.md)|29|17|0|1|**47**|
|[06 透明・構造色・発光生物](vol-06.md)|5|10|0|1|**16**|
|[07 光源・影・反射・間接光](vol-07.md)|23|4|0|0|**27**|
|[08 模様・生成規則・錯視](vol-08.md)|8|10|8|0|**26**|
|[09 建築と反復構造](vol-09.md)|1|12|0|0|**13**|
|[10 ノイズ・地形・岩と地表](vol-10.md)|12|12|1|0|**25**|
|[11 樹木・草花・風](vol-11.md)|0|20|2|1|**23**|
|[12 水面・海岸・水中](vol-12.md)|8|17|0|1|**26**|
|[13 空・雲・降水と蓄積](vol-13.md)|9|24|0|0|**33**|
|[14 惑星・天体と曲がる光](vol-14.md)|0|15|2|0|**17**|
|[15 発光・粒子と特殊効果](vol-15.md)|1|9|0|3|**13**|
|[16 動作・変形・物理](vol-16.md)|13|14|3|5|**35**|
|[17 カメラ・操作・特殊空間](vol-17.md)|15|12|4|0|**31**|
|[18 画面合成・時間変化・撮影効果](vol-18.md)|17|15|2|0|**34**|
|全体|195|236|24|13|**468**|

A はコード等あり、B は新規実装、C は組合せ、D は追加要件あり。全件が今回未実行。表現名から詳細へ移動できます。

## 01　基本形と面の構造（29件）

- [V001 直方体](vol-01.md#v001) 〔A〕 Box　S54
- [V002 球体](vol-01.md#v002) 〔A〕 Sphere　S54
- [V003 半球と縦割り球](vol-01.md#v003) 〔A〕 Partial sphere　S54
- [V004 分割平面](vol-01.md#v004) 〔A〕 Subdivided plane　S54
- [V005 円盤と扇](vol-01.md#v005) 〔A〕 Circular sector　S54
- [V006 平たい輪](vol-01.md#v006) 〔A〕 Annulus　S54
- [V007 円柱と角柱](vol-01.md#v007) 〔A〕 Prism and cylinder　S54
- [V008 円錐](vol-01.md#v008) 〔A〕 Cone　S54
- [V009 カプセル](vol-01.md#v009) 〔A〕 Capsule　S54
- [V010 円環と弧](vol-01.md#v010) 〔A〕 Torus　S54
- [V011 トーラス結び目](vol-01.md#v011) 〔A〕 Torus knot　S54
- [V012 正四面体](vol-01.md#v012) 〔A〕 Tetrahedron　S54
- [V013 正八面体](vol-01.md#v013) 〔A〕 Octahedron　S54
- [V014 正十二面体](vol-01.md#v014) 〔A〕 Dodecahedron　S54
- [V015 正二十面体](vol-01.md#v015) 〔A〕 Icosahedron　S54
- [V016 任意の多面体](vol-01.md#v016) 〔A〕 Indexed polyhedron　S54
- [V017 ろくろ成形](vol-01.md#v017) 〔A〕 Lathe　S54
- [V018 面取り押し出し](vol-01.md#v018) 〔A〕 Extrusion　S54
- [V019 曲線の管](vol-01.md#v019) 〔A〕 Tube sweep　S54
- [V020 立体文字](vol-01.md#v020) 〔D〕 Text extrusion　S54
- [V021 稜線の抽出](vol-01.md#v021) 〔A〕 Feature edges　S54
- [V022 三角網](vol-01.md#v022) 〔A〕 Wireframe　S54
- [V023 点群](vol-01.md#v023) 〔A〕 Point cloud　S54
- [V024 独立線分](vol-01.md#v024) 〔A〕 Line segments　S54
- [V025 同形の群れ](vol-01.md#v025) 〔A〕 Instancing　S54
- [V026 異形の一括配置](vol-01.md#v026) 〔A〕 Batched meshes　S54・S62
- [V027 距離別の模型切替](vol-01.md#v027) 〔A〕 Level of detail　S62・S12
- [V028 座標表からの造形](vol-01.md#v028) 〔B〕 Mesh from data　S08・S19
- [V029 接続できる背景部品](vol-01.md#v029) 〔B〕 Modular kit　S09

## 02　精密加工と有機造形（26件）

- [V030 断面の連続変化](vol-02.md#v030) 〔B〕 Loft　S68
- [V031 角の丸い箱形](vol-02.md#v031) 〔B〕 Superelliptic hull　S68
- [V032 翼のねじり](vol-02.md#v032) 〔B〕 Airfoil loft　S68
- [V033 曲面の開口](vol-02.md#v033) 〔B〕 Fitted aperture　S68
- [V034 異形レール](vol-02.md#v034) 〔B〕 Profile rail　S68
- [V035 傾いた襟と船殻](vol-02.md#v035) 〔B〕 Tilted collar　S68
- [V036 クッション状パネル](vol-02.md#v036) 〔B〕 Pillow panel　S68
- [V037 左右対称の造形](vol-02.md#v037) 〔B〕 Mirror modeling　S15
- [V038 実体のくり抜き](vol-02.md#v038) 〔B〕 Mesh cut　S15
- [V039 角の反射帯](vol-02.md#v039) 〔B〕 Beveled edge　S15
- [V040 平面の反射補正](vol-02.md#v040) 〔B〕 Weighted normals　S15
- [V041 多段階彫刻](vol-02.md#v041) 〔B〕 Multires sculpt　S20
- [V042 均一な彫刻面](vol-02.md#v042) 〔B〕 Remeshing　S20
- [V043 関節を囲む辺](vol-02.md#v043) 〔B〕 Edge flow　S18
- [V044 展開と縫い目](vol-02.md#v044) 〔B〕 UV seams　S18
- [V045 面上散布](vol-02.md#v045) 〔A〕 Surface scatter　S13
- [V046 曲線配管ノード](vol-02.md#v046) 〔A〕 Curve to mesh　S13
- [V047 反復細分](vol-02.md#v047) 〔A〕 Iterative subdivision　S13
- [V048 属性で部分塗装](vol-02.md#v048) 〔A〕 Attribute mask　S13
- [V049 毛束の流れ](vol-02.md#v049) 〔B〕 Hair grooming　S14
- [V050 帯で描く髪](vol-02.md#v050) 〔B〕 Hair cards　S14
- [V051 体に沿う服](vol-02.md#v051) 〔B〕 Fitted shell　S07
- [V052 裾の厚み](vol-02.md#v052) 〔B〕 Garment thickness　S07
- [V053 裏返した外殻の輪郭](vol-02.md#v053) 〔B〕 Inverted hull　S22
- [V054 折れ目の描線](vol-02.md#v054) 〔B〕 Line art　S22
- [V055 体形に合わせた服](vol-02.md#v055) 〔B〕 Garment morph　S07・S11

## 03　高次元・反転・数理造形（17件）

- [V056 五次元時空線](vol-03.md#v056) 〔B〕 Five-dimensional orbits　S39
- [V057 ねじれの閉じる管](vol-03.md#v057) 〔B〕 Periodic frame transport　S39
- [V058 超立方体の切断](vol-03.md#v058) 〔B〕 Tesseract slice　S39
- [V059 ホップの連環](vol-03.md#v059) 〔B〕 Hopf fibration　S39
- [V060 クラインの壺](vol-03.md#v060) 〔B〕 Klein bottle　S39
- [V061 メビウスの帯](vol-03.md#v061) 〔B〕 Möbius strip　S39
- [V062 ヘキサチューブル](vol-03.md#v062) 〔B〕 Hexatubel　S39
- [V063 マカバの線組](vol-03.md#v063) 〔B〕 Merkaba frame　S39
- [V064 星形の殻](vol-03.md#v064) 〔B〕 Stellated shell　S39
- [V065 装飾鍵の段彫り](vol-03.md#v065) 〔B〕 Stepped key relief　S39
- [V066 蝶の開閉軸](vol-03.md#v066) 〔B〕 Butterfly hinges　S39
- [V067 卵形の殻](vol-03.md#v067) 〔B〕 Ovoid shell　S39
- [V068 反りと切れ込みの翼](vol-03.md#v068) 〔B〕 Scalloped wing　S39
- [V069 ネッカーの立方体](vol-03.md#v069) 〔B〕 Necker cube　S39
- [V070 放射曼荼羅](vol-03.md#v070) 〔B〕 Radial mandala　S39
- [V071 段状の放射建築](vol-03.md#v071) 〔B〕 Radial terraces　S39
- [V072 立体街区と平面図](vol-03.md#v072) 〔C〕 Linked city plan　S39・S66

## 04　距離で描く形と空間操作（30件）

- [V073 距離をたどる立体](vol-04.md#v073) 〔A〕 Sphere tracing　S43
- [V074 箱の骨組み](vol-04.md#v074) 〔A〕 Box frame　S43
- [V075 鎖の一環](vol-04.md#v075) 〔A〕 Chain link　S43
- [V076 切れた輪](vol-04.md#v076) 〔A〕 Capped torus　S43
- [V077 丸い先細り](vol-04.md#v077) 〔A〕 Rounded cone　S43
- [V078 薄い鉢](vol-04.md#v078) 〔A〕 Hollow sphere cut　S43
- [V079 球形のくぼみ](vol-04.md#v079) 〔A〕 Spherical cavity　S43
- [V080 ジャイロイド](vol-04.md#v080) 〔A〕 Gyroid　S43
- [V081 二次曲線の線材](vol-04.md#v081) 〔A〕 Bézier strand　S43
- [V082 形の和](vol-04.md#v082) 〔A〕 Union　S43
- [V083 共通部分](vol-04.md#v083) 〔A〕 Intersection　S43
- [V084 形の差](vol-04.md#v084) 〔A〕 Difference　S43
- [V085 滑らかな融合](vol-04.md#v085) 〔A〕 Smooth union　S43
- [V086 丸い削り跡](vol-04.md#v086) 〔A〕 Smooth subtraction　S43
- [V087 斜面での接合](vol-04.md#v087) 〔A〕 Chamfer union　S43
- [V088 階段状の接合](vol-04.md#v088) 〔A〕 Stair union　S43
- [V089 線彫り](vol-04.md#v089) 〔A〕 Engraving　S43
- [V090 中空化](vol-04.md#v090) 〔A〕 Onion shell　S43
- [V091 中央の引き伸ばし](vol-04.md#v091) 〔A〕 Elongation　S43
- [V092 有限反復](vol-04.md#v092) 〔A〕 Finite repetition　S43
- [V093 交互の鏡写し](vol-04.md#v093) 〔A〕 Mirrored tiling　S43
- [V094 放射反復](vol-04.md#v094) 〔A〕 Polar repetition　S43
- [V095 ねじり](vol-04.md#v095) 〔A〕 Twist　S43
- [V096 曲げ](vol-04.md#v096) 〔A〕 Bend　S43
- [V097 記録した立体の再構成](vol-04.md#v097) 〔B〕 SDF atlas　S43
- [V098 三角面からの内外判定](vol-04.md#v098) 〔B〕 Solid angle volume　S43
- [V099 楕円の重なりによる立体](vol-04.md#v099) 〔C〕 Gaussian splatting　S43・S54
- [V100 左右一対の有機形](vol-04.md#v100) 〔B〕 Bilobed form　S43
- [V101 円筒状の細胞列](vol-04.md#v101) 〔B〕 Cylindrical lattice　S43
- [V102 方向のある繊維束](vol-04.md#v102) 〔B〕 Strand clumps　S43

## 05　表面の色・材質・画像（47件）

- [V103 均一色](vol-05.md#v103) 〔A〕 Unlit surface　S60
- [V104 拡散面](vol-05.md#v104) 〔A〕 Lambert diffuse　S60
- [V105 鋭い光沢](vol-05.md#v105) 〔A〕 Phong highlight　S60
- [V106 金属と非金属](vol-05.md#v106) 〔A〕 Metallic workflow　S60
- [V107 粗さの違い](vol-05.md#v107) 〔A〕 Rough reflections　S60
- [V108 透明な上塗り](vol-05.md#v108) 〔A〕 Clear coat　S60
- [V109 布の縁の艶](vol-05.md#v109) 〔A〕 Fabric sheen　S60
- [V110 筋に沿う反射](vol-05.md#v110) 〔A〕 Anisotropy　S60
- [V111 再帰反射](vol-05.md#v111) 〔D〕 Retroreflection　S60
- [V112 面ごとの明暗](vol-05.md#v112) 〔A〕 Flat shading　S60
- [V113 面の向きの色](vol-05.md#v113) 〔A〕 Normal view　S60
- [V114 奥行きの濃淡](vol-05.md#v114) 〔A〕 Depth view　S60
- [V115 セル塗り](vol-05.md#v115) 〔A〕 Toon shading　S60
- [V116 切り抜き](vol-05.md#v116) 〔A〕 Cutout　S60
- [V117 半透明の積層](vol-05.md#v117) 〔A〕 Alpha blending　S60
- [V118 光の重なり](vol-05.md#v118) 〔B〕 Additive blending　S60
- [V119 色を引く重ね方](vol-05.md#v119) 〔A〕 Subtractive blend　S60
- [V120 空間の破線](vol-05.md#v120) 〔A〕 Dashed path　S60
- [V121 焼き付けた陰り](vol-05.md#v121) 〔A〕 Baked occlusion　S60
- [V122 焼き付けた照明](vol-05.md#v122) 〔B〕 Light map　S60
- [V123 高精細な凹凸の転写](vol-05.md#v123) 〔B〕 Normal bake　S23・S17
- [V124 局所ラベル](vol-05.md#v124) 〔B〕 Decal　S17・S23
- [V125 帯状の共通柄](vol-05.md#v125) 〔B〕 Trim sheet　S17・S23
- [V126 頂点で混ぜる地表](vol-05.md#v126) 〔B〕 Vertex blend　S17・S23
- [V127 模様の反復](vol-05.md#v127) 〔A〕 Tiled texture　S80
- [V128 模様の流れ](vol-05.md#v128) 〔B〕 UV scrolling　S80
- [V129 粒の立つ拡大](vol-05.md#v129) 〔A〕 Nearest sampling　S80
- [V130 遠距離の縮小模様](vol-05.md#v130) 〔A〕 Mip filtering　S80
- [V131 斜面の鮮明化](vol-05.md#v131) 〔A〕 Anisotropic filtering　S80
- [V132 書き換わる面](vol-05.md#v132) 〔A〕 Canvas texture　S80
- [V133 動画を貼る面](vol-05.md#v133) 〔A〕 Video texture　S80
- [V134 画面の中の別視点](vol-05.md#v134) 〔A〕 Render to texture　S80
- [V135 画像の詰め合わせ](vol-05.md#v135) 〔A〕 Texture atlas　S80
- [V136 視差で潜る溝](vol-05.md#v136) 〔B〕 Parallax occlusion　S61
- [V137 浮き彫りの外縁](vol-05.md#v137) 〔B〕 Relief silhouette　S61
- [V138 浮き彫りの自影](vol-05.md#v138) 〔B〕 Relief self-shadow　S61
- [V139 角の摩耗](vol-05.md#v139) 〔B〕 Edge wear　S43
- [V140 重力に沿う汚れ](vol-05.md#v140) 〔B〕 Gravity stains　S43
- [V141 型抜き窓](vol-05.md#v141) 〔A〕 Stencil portal　S60
- [V142 部位別の材質](vol-05.md#v142) 〔A〕 Material groups　S60
- [V143 頂点色の勾配](vol-05.md#v143) 〔A〕 Vertex colors　S54・S60
- [V144 高さから作る小じわ](vol-05.md#v144) 〔B〕 Bump map　S60
- [V145 高さで動く表面](vol-05.md#v145) 〔B〕 Displacement map　S60
- [V146 自発光](vol-05.md#v146) 〔A〕 Emission　S60
- [V147 個体ごとのゆらぎ](vol-05.md#v147) 〔B〕 Instance attributes　S75
- [V148 平織り](vol-05.md#v148) 〔B〕 Plain weave　S69
- [V149 三方向の画像投影](vol-05.md#v149) 〔B〕 Triplanar mapping　S69

## 06　透明・構造色・発光生物（16件）

- [V150 透明なガラス](vol-06.md#v150) 〔A〕 Glass transmission　S60
- [V151 厚みで染まるガラス](vol-06.md#v151) 〔A〕 Colored absorption　S60
- [V152 プリズムの色分かれ](vol-06.md#v152) 〔A〕 Dispersion　S60
- [V153 薄膜の虹](vol-06.md#v153) 〔A〕 Thin film　S60
- [V154 ガラス内部の出口探索](vol-06.md#v154) 〔B〕 Exit surface　S69
- [V155 多面宝石の内反射](vol-06.md#v155) 〔D〕 Gem bounces　S69
- [V156 微細な溝の回折](vol-06.md#v156) 〔B〕 Diffraction grating　S69
- [V157 シャボン玉の相互反射](vol-06.md#v157) 〔B〕 Bubble reflections　S69
- [V158 泡の形状振動](vol-06.md#v158) 〔B〕 Bubble oscillation　S69
- [V159 泡の漂流](vol-06.md#v159) 〔B〕 Bubble flight　S69
- [V160 蝶の瞬く翅](vol-06.md#v160) 〔B〕 Wing glints　S69
- [V161 発光クラゲ](vol-06.md#v161) 〔B〕 Luminous jellyfish　S69
- [V162 色で感じる卵殻の亀裂](vol-06.md#v162) 〔B〕 Painted fissures　S41
- [V163 金色の翼の脈動](vol-06.md#v163) 〔B〕 Pulsing gold　S41
- [V164 ガラス球の光路](vol-06.md#v164) 〔B〕 Sphere absorption　S41
- [V165 視線で変わる縁](vol-06.md#v165) 〔A〕 Fresnel rim　S75

## 07　光源・影・反射・間接光（27件）

- [V166 全方向の補助光](vol-07.md#v166) 〔A〕 Ambient light　S57
- [V167 天と地の光](vol-07.md#v167) 〔A〕 Hemisphere light　S57
- [V168 平行光](vol-07.md#v168) 〔A〕 Directional light　S57
- [V169 点光源](vol-07.md#v169) 〔A〕 Point light　S57
- [V170 円錐形の光](vol-07.md#v170) 〔A〕 Spotlight　S57
- [V171 面光源](vol-07.md#v171) 〔A〕 Area light　S57
- [V172 光源から見た影](vol-07.md#v172) 〔A〕 Shadow map　S57
- [V173 距離別の影](vol-07.md#v173) 〔A〕 Cascaded shadows　S57
- [V174 接地を示す薄い影](vol-07.md#v174) 〔A〕 Blob shadow　S57
- [V175 周囲の光の要約](vol-07.md#v175) 〔A〕 Light probe　S57
- [V176 六面の環境](vol-07.md#v176) 〔A〕 Cube environment　S80・S57
- [V177 全天球の映り込み](vol-07.md#v177) 〔A〕 HDR environment　S80・S57
- [V178 粗さに合う環境光](vol-07.md#v178) 〔A〕 Prefiltered reflections　S80・S57
- [V179 動く周囲の反射](vol-07.md#v179) 〔A〕 Dynamic cube reflection　S80・S57
- [V180 室内の光の格子](vol-07.md#v180) 〔A〕 Irradiance grid　S57・S58
- [V181 画面内の間接光](vol-07.md#v181) 〔B〕 Screen-space GI　S58
- [V182 太陽の二重化防止](vol-07.md#v182) 〔B〕 Sun extraction　S58
- [V183 光る器具と照らす光](vol-07.md#v183) 〔B〕 Practical lighting　S58
- [V184 三点照明](vol-07.md#v184) 〔B〕 Three-point lighting　S16
- [V185 距離による柔らかな影](vol-07.md#v185) 〔A〕 SDF penumbra　S43
- [V186 近傍の陰り](vol-07.md#v186) 〔A〕 Distance-field AO　S43
- [V187 薄い面の逆光](vol-07.md#v187) 〔A〕 Translucency　S43
- [V188 葉を抜ける環境光](vol-07.md#v188) 〔A〕 Leaf transfer　S43
- [V189 熱による発色](vol-07.md#v189) 〔A〕 Blackbody color　S43
- [V190 内部の厚さ](vol-07.md#v190) 〔A〕 SDF thickness　S43
- [V191 回り込む明るさ](vol-07.md#v191) 〔A〕 Wrapped diffuse　S43
- [V192 微細面の光沢](vol-07.md#v192) 〔A〕 Microfacet specular　S43

## 08　模様・生成規則・錯視（26件）

- [V193 市松模様](vol-08.md#v193) 〔A〕 Filtered checker　S43
- [V194 格子線](vol-08.md#v194) 〔A〕 Grid　S43
- [V195 縞模様](vol-08.md#v195) 〔A〕 Stripes　S43
- [V196 六角網](vol-08.md#v196) 〔A〕 Hex grid　S43
- [V197 円弧の迷路](vol-08.md#v197) 〔A〕 Truchet tiling　S43
- [V198 周期的な色帯](vol-08.md#v198) 〔A〕 Cosine palette　S43
- [V199 知覚に沿う色移り](vol-08.md#v199) 〔A〕 Perceptual blend　S43
- [V200 記号の立体化](vol-08.md#v200) 〔B〕 Symbol extrusion　S43
- [V201 輪郭から広がる帯](vol-08.md#v201) 〔B〕 Jump flood distance　S43
- [V202 曲面の点格子](vol-08.md#v202) 〔A〕 Surface dots　S42
- [V203 平面に追従する楕円](vol-08.md#v203) 〔B〕 Projected dots　S42
- [V204 万華鏡](vol-08.md#v204) 〔B〕 Kaleidoscope　S41
- [V205 結晶対称の遷移](vol-08.md#v205) 〔B〕 Symmetry crossfade　S41
- [V206 虹帯の位相移動](vol-08.md#v206) 〔B〕 Spectral phase drift　S41
- [V207 対称線の変位](vol-08.md#v207) 〔B〕 Symmetric line warp　S41
- [V208 中心密度を保つ模様](vol-08.md#v208) 〔B〕 Variable-density pattern　S41
- [V209 紙の彫線](vol-08.md#v209) 〔B〕 Paper engraving　S41
- [V210 距離画像の曼荼羅](vol-08.md#v210) 〔B〕 Distance mandala　S41
- [V211 波で明滅する粒子](vol-08.md#v211) 〔C〕 Phase interference　S01・S54
- [V212 力で曲がる粒子](vol-08.md#v212) 〔C〕 Vector field trails　S01・S54
- [V213 結晶の詰め合わせ](vol-08.md#v213) 〔C〕 Relaxed packing　S01・S54
- [V214 同形の色違い群](vol-08.md#v214) 〔C〕 Seeded variants　S27・S54
- [V215 一筆の立体線](vol-08.md#v215) 〔C〕 Continuous stroke tube　S36・S54
- [V216 回転紋章の浮き彫り](vol-08.md#v216) 〔C〕 Emblem relief　S38・S54
- [V217 粒状の塗り面](vol-08.md#v217) 〔C〕 Gouache surface　S31・S80
- [V218 限定色の立体図](vol-08.md#v218) 〔C〕 Spot-color model　S30・S37・S60

## 09　建築と反復構造（13件）

- [V219 複合敷地の外壁](vol-09.md#v219) 〔B〕 Compound footprint　S66
- [V220 窓割り](vol-09.md#v220) 〔B〕 Facade bays　S66
- [V221 曲面の門](vol-09.md#v221) 〔B〕 Curved gateway　S66
- [V222 柱と柱頭](vol-09.md#v222) 〔B〕 Classical order　S66
- [V223 欄干](vol-09.md#v223) 〔B〕 Balustrade　S66
- [V224 迫石アーチ](vol-09.md#v224) 〔B〕 Arch　S66
- [V225 連続天井](vol-09.md#v225) 〔B〕 Vault　S66
- [V226 放射ドーム](vol-09.md#v226) 〔B〕 Dome　S66
- [V227 屋根の稜線](vol-09.md#v227) 〔B〕 Roof planes　S66
- [V228 等段の階段](vol-09.md#v228) 〔B〕 Stair flight　S66
- [V229 金縁と浮彫](vol-09.md#v229) 〔B〕 Gilded relief　S66
- [V230 遠景の窓](vol-09.md#v230) 〔A〕 Facade mask　S43
- [V231 敷地別の街並み](vol-09.md#v231) 〔B〕 Parcel massing　S43

## 10　ノイズ・地形・岩と地表（25件）

- [V232 値の揺らぎ](vol-10.md#v232) 〔A〕 Value noise　S43
- [V233 勾配の揺らぎ](vol-10.md#v233) 〔A〕 Gradient noise　S43
- [V234 三角格子の揺らぎ](vol-10.md#v234) 〔A〕 Simplex noise　S43
- [V235 多重の起伏](vol-10.md#v235) 〔A〕 Fractal noise　S43
- [V236 尾根状の山](vol-10.md#v236) 〔A〕 Ridged noise　S43
- [V237 丸い膨らみ](vol-10.md#v237) 〔A〕 Billow noise　S43
- [V238 浸食風の斜面](vol-10.md#v238) 〔A〕 Eroded noise　S43
- [V239 座標のゆがみ](vol-10.md#v239) 〔A〕 Domain warp　S43
- [V240 渦を巻く流れ](vol-10.md#v240) 〔A〕 Curl field　S43
- [V241 細胞分割](vol-10.md#v241) 〔A〕 Voronoi cells　S43
- [V242 細胞境界の割れ目](vol-10.md#v242) 〔A〕 Cell borders　S43
- [V243 丸まる細胞](vol-10.md#v243) 〔A〕 Soft Voronoi　S43
- [V244 山地の階層](vol-10.md#v244) 〔B〕 Landform hierarchy　S79
- [V245 地層の帯](vol-10.md#v245) 〔B〕 Strata　S79
- [V246 浸食の筋](vol-10.md#v246) 〔B〕 Erosion channels　S79
- [V247 転石と崖](vol-10.md#v247) 〔B〕 Rock clusters　S79
- [V248 地形に沿う基礎](vol-10.md#v248) 〔B〕 Terrain foundations　S79
- [V249 多層の遠山](vol-10.md#v249) 〔B〕 Distant layers　S79
- [V250 土の盛り上がり](vol-10.md#v250) 〔B〕 Soil mounds　S69
- [V251 苔の付着](vol-10.md#v251) 〔B〕 Moss cover　S69
- [V252 湿り気でつながる谷](vol-10.md#v252) 〔C〕 Wet valley　S67・S79
- [V253 小区画の曲面地形](vol-10.md#v253) 〔B〕 Polynomial patches　S43
- [V254 高さをたどる地表](vol-10.md#v254) 〔B〕 Heightfield tracing　S43
- [V255 地形自身の影](vol-10.md#v255) 〔B〕 Terrain self-shadow　S43
- [V256 傾きと標高で変わる地面](vol-10.md#v256) 〔B〕 Terrain blending　S43

## 11　樹木・草花・風（23件）

- [V257 枝の太さの配分](vol-11.md#v257) 〔B〕 Pipe branching　S71
- [V258 トネリコの成長](vol-11.md#v258) 〔B〕 Ash growth　S71
- [V259 丸い広葉樹](vol-11.md#v259) 〔B〕 Broadleaf crown　S71
- [V260 柱状の広葉樹](vol-11.md#v260) 〔B〕 Columnar tree　S71
- [V261 花木](vol-11.md#v261) 〔B〕 Blossoming tree　S71
- [V262 層状の針葉樹](vol-11.md#v262) 〔B〕 Conifer whorls　S71
- [V263 傘状の松](vol-11.md#v263) 〔B〕 Umbrella pine　S71
- [V264 糸杉](vol-11.md#v264) 〔B〕 Cypress　S71
- [V265 ヤシ](vol-11.md#v265) 〔B〕 Palm　S71
- [V266 株立ち低木](vol-11.md#v266) 〔B〕 Shrub　S71
- [V267 刈り込み](vol-11.md#v267) 〔B〕 Topiary　S71
- [V268 つる植物](vol-11.md#v268) 〔B〕 Climbing vine　S71
- [V269 草の株](vol-11.md#v269) 〔B〕 Grass tuft　S71
- [V270 畝のある麦畑](vol-11.md#v270) 〔B〕 Crop rows　S71
- [V271 花弁の立体](vol-11.md#v271) 〔B〕 Flower cup　S71
- [V272 樹冠を保つ遠景化](vol-11.md#v272) 〔B〕 Canopy LOD　S71
- [V273 大規模な花畑](vol-11.md#v273) 〔D〕 GPU flower field　S71
- [V274 奥行きを持つ遠景樹](vol-11.md#v274) 〔B〕 Parallax impostor　S43・S71
- [V275 水辺の植生分布](vol-11.md#v275) 〔C〕 Habitat mosaic　S43・S71
- [V276 移る突風](vol-11.md#v276) 〔B〕 Travelling gust　S43・S71
- [V277 根を残す揺れ](vol-11.md#v277) 〔B〕 Rooted sway　S43・S71
- [V278 踏まれて戻る草](vol-11.md#v278) 〔B〕 Contact recovery　S43・S71
- [V279 再帰分岐樹](vol-11.md#v279) 〔C〕 Recursive tree　S01・S71

## 12　水面・海岸・水中（26件）

- [V280 単一方向の波](vol-12.md#v280) 〔A〕 Directional wave　S43・S82
- [V281 水深で変わる波速](vol-12.md#v281) 〔A〕 Wave dispersion　S43・S82
- [V282 水面の反射比](vol-12.md#v282) 〔A〕 Dielectric Fresnel　S43・S82
- [V283 水深による色の減衰](vol-12.md#v283) 〔A〕 Beer attenuation　S43・S82
- [V284 網状の疑似集光](vol-12.md#v284) 〔A〕 Caustic lace　S43・S82
- [V285 川底と岸の断面](vol-12.md#v285) 〔A〕 Channel profile　S43・S82
- [V286 水際の波帯](vol-12.md#v286) 〔A〕 Shoreline bands　S43・S82
- [V287 流れになびく水草](vol-12.md#v287) 〔A〕 Current bend　S43・S82
- [V288 多方向のうねり](vol-12.md#v288) 〔B〕 Multi-wave surface　S82
- [V289 細波の反射](vol-12.md#v289) 〔B〕 Normal ripples　S82
- [V290 局所波紋](vol-12.md#v290) 〔B〕 Local ripples　S82
- [V291 色の分かれる集光](vol-12.md#v291) 〔B〕 Dispersive caustics　S82
- [V292 水面のきらめき](vol-12.md#v292) 〔B〕 Sun glitter　S82
- [V293 噴水の透ける膜](vol-12.md#v293) 〔B〕 Fountain sheet　S82
- [V294 光る流れ](vol-12.md#v294) 〔B〕 Luminous flow　S82
- [V295 広域を移動する水面](vol-12.md#v295) 〔B〕 Recentered waves　S41
- [V296 水上の光輪](vol-12.md#v296) 〔B〕 Water halo　S41
- [V297 周波数から作る外洋](vol-12.md#v297) 〔D〕 Spectral ocean　S76
- [V298 白波の履歴](vol-12.md#v298) 〔B〕 Whitecap memory　S76
- [V299 巻き込む砕波](vol-12.md#v299) 〔B〕 Plunging breaker　S76
- [V300 浜の寄せ引き](vol-12.md#v300) 〔B〕 Swash and backwash　S76
- [V301 遠方の反射帯](vol-12.md#v301) 〔B〕 Slope-integrated reflection　S76
- [V302 スネルの窓](vol-12.md#v302) 〔B〕 Snell window　S76
- [V303 水中の全反射](vol-12.md#v303) 〔B〕 Total internal reflection　S76
- [V304 水中光条](vol-12.md#v304) 〔B〕 Underwater shafts　S76
- [V305 水面をまたぐ視点](vol-12.md#v305) 〔B〕 Waterline crossing　S76

## 13　空・雲・降水と蓄積（33件）

- [V306 空の勾配](vol-13.md#v306) 〔A〕 Sky gradient　S43
- [V307 太陽円盤](vol-13.md#v307) 〔A〕 Solar disc　S43
- [V308 月の満ち欠け](vol-13.md#v308) 〔A〕 Lunar phases　S43
- [V309 大気散乱の空](vol-13.md#v309) 〔A〕 Atmospheric sky　S43
- [V310 遠いほど濃い霧](vol-13.md#v310) 〔A〕 Distance fog　S43
- [V311 低くたまる霧](vol-13.md#v311) 〔A〕 Height fog　S43
- [V312 光の周りの霞](vol-13.md#v312) 〔A〕 Forward scattering　S43
- [V313 厚みのある煙](vol-13.md#v313) 〔A〕 Volume integration　S43
- [V314 空気遠近の層](vol-13.md#v314) 〔B〕 Aerial perspective　S49
- [V315 太陽周辺の光輪](vol-13.md#v315) 〔B〕 Solar aureole　S49
- [V316 惑星を包む大気](vol-13.md#v316) 〔B〕 Atmospheric shell　S49
- [V317 多層の雲](vol-13.md#v317) 〔B〕 Cloud decks　S81
- [V318 ちぎれる雲縁](vol-13.md#v318) 〔B〕 Cloud erosion　S81
- [V319 雲の内側の陰影](vol-13.md#v319) 〔B〕 Cloud lighting　S81
- [V320 流れる雲影](vol-13.md#v320) 〔B〕 Cloud shadows　S81
- [V321 少しずつ補う雲](vol-13.md#v321) 〔B〕 Temporal cloud upscale　S81
- [V322 降水の追従範囲](vol-13.md#v322) 〔B〕 Wrapped precipitation　S64・S24
- [V323 雨の線](vol-13.md#v323) 〔B〕 Rain streaks　S64・S24
- [V324 雨の跳ね返り](vol-13.md#v324) 〔B〕 Splashes　S64・S24
- [V325 舞い落ちる雪](vol-13.md#v325) 〔B〕 Snowfall　S64・S24
- [V326 地面の積雪](vol-13.md#v326) 〔B〕 Snow accumulation　S64
- [V327 物体に積もる雪](vol-13.md#v327) 〔B〕 Snow caps　S64
- [V328 濡れた路面](vol-13.md#v328) 〔B〕 Wet pavement　S64
- [V329 くぼみの水たまり](vol-13.md#v329) 〔B〕 Puddles　S64
- [V330 窓を伝う水滴](vol-13.md#v330) 〔B〕 Window rain　S78
- [V331 指で拭ける霜](vol-13.md#v331) 〔B〕 Frost clearing　S78
- [V332 青い薄暮](vol-13.md#v332) 〔B〕 Blue hour　S24
- [V333 黄金の時間](vol-13.md#v333) 〔B〕 Golden hour　S24
- [V334 稲光](vol-13.md#v334) 〔B〕 Lightning flash　S24
- [V335 漂う塵](vol-13.md#v335) 〔B〕 Airborne dust　S24
- [V336 区間を決めた霧](vol-13.md#v336) 〔A〕 Range fog　S53
- [V337 不規則な密度の霧](vol-13.md#v337) 〔B〕 Stochastic tracking　S43
- [V338 空の区画を飛ばす体積描画](vol-13.md#v338) 〔B〕 Empty-space skipping　S43

## 14　惑星・天体と曲がる光（17件）

- [V339 球面の大陸](vol-14.md#v339) 〔B〕 Spherical continents　S70
- [V340 惑星のクレーター](vol-14.md#v340) 〔B〕 Impact crater　S70
- [V341 気候帯](vol-14.md#v341) 〔B〕 Biome bands　S70
- [V342 巨大惑星の縞](vol-14.md#v342) 〔B〕 Gas giant bands　S70
- [V343 氷巨大惑星の雲の流れ](vol-14.md#v343) 〔B〕 Ice giant　S70
- [V344 軌道から地表へ](vol-14.md#v344) 〔B〕 Planetary LOD　S70
- [V345 密度を保つ星空](vol-14.md#v345) 〔B〕 Star lattice　S73
- [V346 星の色](vol-14.md#v346) 〔B〕 Stellar temperature　S73
- [V347 銀河の円盤](vol-14.md#v347) 〔B〕 Galactic disc　S73
- [V348 暗黒星雲](vol-14.md#v348) 〔B〕 Dust lanes　S73
- [V349 天体の環](vol-14.md#v349) 〔B〕 Planetary rings　S73
- [V350 重力レンズ](vol-14.md#v350) 〔B〕 Gravitational lensing　S73
- [V351 降着円盤](vol-14.md#v351) 〔B〕 Accretion disc　S73
- [V352 一定半径のワームホール](vol-14.md#v352) 〔B〕 Fixed throat　S73
- [V353 くびれの変わる通路](vol-14.md#v353) 〔B〕 Shaped throat　S73
- [V354 渦巻く発光星雲](vol-14.md#v354) 〔C〕 Nebula volume　S67・S73
- [V355 光の周回](vol-14.md#v355) 〔C〕 Photon orbit　S43・S73

## 15　発光・粒子と特殊効果（13件）

- [V356 オーロラの幕](vol-15.md#v356) 〔B〕 Aurora curtains　S72
- [V357 再突入の光殻](vol-15.md#v357) 〔B〕 Reentry plasma　S72
- [V358 後方の光跡](vol-15.md#v358) 〔B〕 Wake　S72
- [V359 ホログラム投影](vol-15.md#v359) 〔B〕 Hologram shell　S72
- [V360 飛び散る火花](vol-15.md#v360) 〔B〕 Sparks　S72
- [V361 消える破片](vol-15.md#v361) 〔B〕 Debris dissolve　S72
- [V362 流体の炎](vol-15.md#v362) 〔D〕 Fluid fire　S72
- [V363 障害物を回る炎](vol-15.md#v363) 〔D〕 Fire obstacle　S72
- [V364 レンズの副像](vol-15.md#v364) 〔B〕 Lens ghosts　S72
- [V365 七色の輪](vol-15.md#v365) 〔B〕 Pupil ring　S72
- [V366 光源の光芒](vol-15.md#v366) 〔B〕 Starburst　S72
- [V367 まだらに消える表面](vol-15.md#v367) 〔A〕 Dissolve　S75
- [V368 GPUで巡る粒子](vol-15.md#v368) 〔D〕 Compute particles　S62

## 16　動作・変形・物理（35件）

- [V369 位置の補間](vol-16.md#v369) 〔A〕 Position track　S47
- [V370 姿勢の補間](vol-16.md#v370) 〔A〕 Quaternion rotation　S47
- [V371 色の時間変化](vol-16.md#v371) 〔A〕 Color track　S47
- [V372 透明度の変化](vol-16.md#v372) 〔A〕 Opacity track　S47
- [V373 往復運動](vol-16.md#v373) 〔A〕 Ping-pong loop　S47
- [V374 動作の乗り換え](vol-16.md#v374) 〔A〕 Crossfade　S47
- [V375 動作の配合](vol-16.md#v375) 〔A〕 Weighted blend　S47
- [V376 差分動作](vol-16.md#v376) 〔A〕 Additive motion　S47
- [V377 形の連続変化](vol-16.md#v377) 〔A〕 Morph targets　S47
- [V378 保存した動作の再生](vol-16.md#v378) 〔A〕 Clip playback　S47・S59
- [V379 骨で曲がる表面](vol-16.md#v379) 〔B〕 Skinning　S06・S47
- [V380 左右別の表情](vol-16.md#v380) 〔B〕 Asymmetric face　S11
- [V381 別の骨格への動作移し](vol-16.md#v381) 〔B〕 Retargeting　S03
- [V382 剛体の落下](vol-16.md#v382) 〔B〕 Rigid bodies　S21
- [V383 固定した布のたるみ](vol-16.md#v383) 〔B〕 Draped fabric　S21
- [V384 毛の遅れ](vol-16.md#v384) 〔B〕 Hair dynamics　S21
- [V385 つまめる布](vol-16.md#v385) 〔D〕 Cloth grabbing　S69
- [V386 手でなでる毛](vol-16.md#v386) 〔D〕 Interactive fur　S69
- [V387 裂ける布](vol-16.md#v387) 〔D〕 Tearable denim　S69
- [V388 燃え進む紙](vol-16.md#v388) 〔D〕 Burning paper　S69
- [V389 弾むゼリー](vol-16.md#v389) 〔D〕 Soft jelly　S69
- [V390 段階的な発射](vol-16.md#v390) 〔B〕 Launch phases　S65
- [V391 惑星に沿う旋回](vol-16.md#v391) 〔B〕 Gravity turn　S65
- [V392 段の切り離し](vol-16.md#v392) 〔B〕 Stage separation　S65
- [V393 機体の振動と横転](vol-16.md#v393) 〔B〕 Shake and roll　S65
- [V394 回転ドッキング](vol-16.md#v394) 〔B〕 Spin docking　S65
- [V395 ばねで吸い付く接続](vol-16.md#v395) 〔B〕 Spring lock　S65
- [V396 剥がれる外板](vol-16.md#v396) 〔B〕 Peeling panels　S65
- [V397 波打つメッシュ](vol-16.md#v397) 〔A〕 Vertex displacement　S75
- [V398 継ぎ目のない周期運動](vol-16.md#v398) 〔C〕 Seamless phase loop　S27・S47
- [V399 場面と連動する光](vol-16.md#v399) 〔C〕 Scene envelope　S02・S41
- [V400 着地点からの一回の展開](vol-16.md#v400) 〔C〕 Contact trigger　S02・S41
- [V401 コマ送りの動作](vol-16.md#v401) 〔A〕 Stepped motion　S47
- [V402 部品の出現](vol-16.md#v402) 〔A〕 Visibility track　S47
- [V403 毛の生える向き](vol-16.md#v403) 〔B〕 Fur grooming　S69

## 17　カメラ・操作・特殊空間（31件）

- [V404 透視投影](vol-17.md#v404) 〔A〕 Perspective　S53
- [V405 平行投影](vol-17.md#v405) 〔A〕 Orthographic　S53
- [V406 複数視点](vol-17.md#v406) 〔A〕 Array camera　S53
- [V407 親子の回転](vol-17.md#v407) 〔A〕 Hierarchical motion　S53
- [V408 等角投影](vol-17.md#v408) 〔C〕 Isometric view　S33・S53
- [V409 部品の切断分解図](vol-17.md#v409) 〔C〕 Exploded cutaway　S34・S68
- [V410 室内の透視線](vol-17.md#v410) 〔C〕 Interior perspective　S35・S51
- [V411 外形に合わせる撮影](vol-17.md#v411) 〔B〕 Camera fitting　S05
- [V412 目印からの視点復元](vol-17.md#v412) 〔B〕 Camera matching　S51
- [V413 後方追尾](vol-17.md#v413) 〔B〕 Chase rig　S51
- [V414 慣性のある追尾](vol-17.md#v414) 〔B〕 Spring camera　S51
- [V415 視点の引き渡し](vol-17.md#v415) 〔B〕 Camera handoff　S51
- [V416 原点を移す広域移動](vol-17.md#v416) 〔B〕 Floating origin　S51
- [V417 指先での選択](vol-17.md#v417) 〔A〕 Ray picking　S56
- [V418 平面ドラッグ](vol-17.md#v418) 〔A〕 Plane drag　S56
- [V419 周回観察](vol-17.md#v419) 〔A〕 Orbit　S56
- [V420 地図移動](vol-17.md#v420) 〔A〕 Map pan　S56
- [V421 自由飛行](vol-17.md#v421) 〔A〕 Free flight　S56
- [V422 一人称視点](vol-17.md#v422) 〔A〕 First person　S56
- [V423 自由な裏返し](vol-17.md#v423) 〔A〕 Trackball　S56
- [V424 操作軸による変形](vol-17.md#v424) 〔A〕 Transform gizmo　S56
- [V425 範囲選択](vol-17.md#v425) 〔A〕 Box selection　S56
- [V426 曲面を等速で歩く](vol-17.md#v426) 〔B〕 Surface walking　S46
- [V427 反転面の追従姿勢](vol-17.md#v427) 〔B〕 Parallel transport　S46
- [V428 多重鏡空間](vol-17.md#v428) 〔B〕 Mirror lattice　S46
- [V429 鏡像の視線補正](vol-17.md#v429) 〔B〕 Reflected view vectors　S46
- [V430 身体の接触範囲](vol-17.md#v430) 〔B〕 Swept cylinder　S46
- [V431 通過できる開口](vol-17.md#v431) 〔B〕 Clearance portal　S46
- [V432 壁際の視界](vol-17.md#v432) 〔C〕 Camera clearance　S26・S46
- [V433 局所座標の表示](vol-17.md#v433) 〔A〕 Local axes　S53・S19
- [V434 薄レンズの光線](vol-17.md#v434) 〔A〕 Thin lens　S43

## 18　画面合成・時間変化・撮影効果（34件）

- [V435 光のにじみ](vol-18.md#v435) 〔A〕 Bloom　S63・S50
- [V436 選んだ物だけの発光](vol-18.md#v436) 〔A〕 Selective bloom　S63・S50
- [V437 被写界深度](vol-18.md#v437) 〔A〕 Depth of field　S63
- [V438 画面から作る陰り](vol-18.md#v438) 〔A〕 SSAO　S63
- [V439 選択輪郭](vol-18.md#v439) 〔A〕 Outline　S63
- [V440 フィルム粒](vol-18.md#v440) 〔A〕 Film grain　S63
- [V441 信号の崩れ](vol-18.md#v441) 〔A〕 Glitch　S63
- [V442 網点印刷](vol-18.md#v442) 〔A〕 Halftone　S63
- [V443 周辺減光](vol-18.md#v443) 〔A〕 Vignette　S63
- [V444 粗い画素の立体](vol-18.md#v444) 〔A〕 Pixelated rendering　S63
- [V445 画面全体の波打ち](vol-18.md#v445) 〔A〕 Screen wave　S63
- [V446 輪郭の階段の緩和](vol-18.md#v446) 〔A〕 SMAA　S63
- [V447 地平角による遮蔽](vol-18.md#v447) 〔B〕 GTAO　S74
- [V448 空いている方向](vol-18.md#v448) 〔B〕 Bent normals　S74
- [V449 明暗への順応](vol-18.md#v449) 〔B〕 Exposure adaptation　S52
- [V450 色の変換表](vol-18.md#v450) 〔B〕 Color grading LUT　S52
- [V451 明るさの圧縮](vol-18.md#v451) 〔A〕 Reinhard　S43・S52
- [V452 映画調の階調](vol-18.md#v452) 〔A〕 ACES fit　S43・S52
- [V453 高輝度の色の収束](vol-18.md#v453) 〔A〕 AgX　S43・S52
- [V454 素材色を保つ階調](vol-18.md#v454) 〔A〕 Neutral mapping　S43・S52
- [V455 色の段差を散らす](vol-18.md#v455) 〔A〕 Dithering　S43・S52
- [V456 線形光の合成](vol-18.md#v456) 〔B〕 Linear compositing　S55
- [V457 画面外の余白](vol-18.md#v457) 〔B〕 Guard bands　S55
- [V458 前の画面の再投影](vol-18.md#v458) 〔B〕 Reprojection　S77・S43
- [V459 新しく見えた面の処理](vol-18.md#v459) 〔B〕 Disocclusion　S77・S43
- [V460 履歴色の制限](vol-18.md#v460) 〔B〕 Variance clipping　S43・S77
- [V461 消えていく残像](vol-18.md#v461) 〔C〕 Feedback trails　S78・S77
- [V462 反射を介した場面転換](vol-18.md#v462) 〔B〕 Reflection transition　S25
- [V463 動きのぼけ](vol-18.md#v463) 〔B〕 Shutter blur　S25
- [V464 放射状のぼけ](vol-18.md#v464) 〔B〕 Zoom blur　S25
- [V465 速度で変わる色ずれ](vol-18.md#v465) 〔B〕 Chromatic zoom　S25
- [V466 曲面に沿う網点](vol-18.md#v466) 〔C〕 Object halftone　S32・S75
- [V467 反射像の残像補正](vol-18.md#v467) 〔B〕 Reflection reprojection　S43・S77
- [V468 時間方向の縁の補間](vol-18.md#v468) 〔B〕 Temporal antialiasing　S43
