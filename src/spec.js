// A parameter is declared once for rendering, editing, import and safe randomization.
const n = (key, label, val, min, max, step, hint, unit = '', animate = true) => ({
  key,
  label,
  val,
  min,
  max,
  step,
  hint,
  unit,
  animate,
})
const color = (key, label, val, hint) => ({ key, label, val, hint, color: true, animate: true })
const flag = (key, label, val = false, hint = '') => ({ key, label, val, hint, flag: true })
const select = (key, label, val, options, hint = '') => ({ key, label, val, options, hint })
const count = (k, l, v, a, b, h) => n(k, l, v, a, b, 1, h, '', false)
const body = (v = '#66e5df') => color('body', '本体色', v, '光を当てる前の表面色')
const ink = (v = '#ac70ff') => color('ink', 'グラデーション終点', v, '反対側の色')
const seed = count('seed', '乱数シード', 42, 1, 999, '同じ番号なら同じ初期配置')
const glow = n('glow', '発光強度', 1, 0, 2, 0.05, '周囲の光によらず輝く強さ')
const emit = color('emit', '発光色', '#ffbb56', '光る粒の色')
const opacity = n('opacity', '不透明度', 1, 0.15, 1, 0.01, '小さいほど後ろが透ける')
const film = n('film', '膜厚', 370, 100, 800, 5, '反射光のずれを変える', 'nm')
const ior = n('ior', '膜の屈折率', 1.42, 1.05, 2, 0.01, '膜の中での光の進み方')
const rough = n('rough', '粗さ', 0.22, 0.05, 1, 0.01, '大きいほど反射像が広がる')
const metal = n('metal', '金属感', 0.42, 0, 1, 0.01, '本体色が反射に移る割合')
const coating = select('coat', '表面の材質', '標準', ['標準', '薄膜干渉', 'マット', '金属'])
const mix = [coating, rough, metal, opacity, film, ior, flag('sparks', '発光粒子を重ねる'), emit, glow]
const mesh = [
  flag('wire', 'ワイヤーフレーム'),
  flag('dots', '頂点を表示'),
  flag('normals', '法線を表示'),
]
const axis = flag('axes', '座標軸を表示')
const span = (key, label, val) => n(key, label, val, 0.4, 3, 0.05, '各方向の辺の長さ', ' u')
const shape = select('shape', '形状', '球体', ['球体', '円環', '結び目'])
const defs = {
  V001: {
    topic: '基本立体',
    title: '形状',
    fields: [
      span('width', '幅', 2),
      span('height', '高さ', 1.65),
      span('depth', '奥行き', 1.65),
      count('div', '面の分割数', 3, 1, 10, '外寸を保ち、各辺を分割'),
      body(),
      ink(),
    ],
    mix,
    inspect: [...mesh, flag('faces', '面を隠す'), flag('edges', '外周の辺', true)],
    presets: {
      薄い板: { height: 0.45, width: 2.7 },
      金属の柱: { width: 0.95, height: 2.7, depth: 0.9, coat: '金属' },
    },
    learn:
      '面の分割数だけを変え、ワイヤーを重ねてみましょう。輪郭を保ったまま、ひとつの面が小さな三角形に分かれます。',
  },
  V058: {
    topic: '四次元超立方体',
    title: '切断面',
    fields: [
      n('slice', '切断位置', 0.38, -2, 2, 0.01, '中心が0。両端では体積がなくなる'),
      n('explode', '面の分解', 0, 0, 0.65, 0.01, '切り口を元の立方体別に離す'),
      body(),
      ink('#ff8dba'),
    ],
    mix,
    inspect: [...mesh, flag('edges', '断面の辺', true), flag('cells', '元の立方体で色分け', true)],
    presets: { 正八面体: { slice: 0 }, 四面体: { slice: 1.5 }, 分解図: { explode: 0.37, slice: 0.5 } },
    learn:
      '四次元で各座標が±1の16頂点を32辺で結び、四軸に等しく傾いた面で切ります。位置を0、0.5、1.5へ動かすと、切り口の頂点が6、12、4個へ変わります。',
  },
  V059: {
    topic: 'ホップファイブレーション',
    title: '形状',
    fields: [
      count('rings', 'リング数', 36, 3, 72, '同じ緯度に置く基点の数'),
      n('latitude', '緯度', 52, 12, 74, 1, '輪の傾きと中心の穴が変わる', '°'),
      n('tube', '線の太さ', 0.036, 0.008, 0.085, 0.001, '輪の管の半径', ' u'),
      n('spread', '展開角', 360, 30, 360, 1, '方位を広げて輪を並べる', '°'),
      n('hue', '色相', 174, 0, 360, 1, '色の並びを回す', '°'),
      n('palette', '色の幅', 235, 0, 360, 1, '隣り合う輪の色の差', '°'),
    ],
    mix,
    inspect: [flag('solo', '二本だけを見る'), flag('base', '基点の球を表示'), ...mesh.slice(0, 2)],
    presets: {
      二本の連環: { rings: 3, solo: true, tube: 0.065 },
      オーロラ: { rings: 52, palette: 130, hue: 153, latitude: 63, tube: 0.021 },
      金色の螺旋: { rings: 23, hue: 27, palette: 30, tube: 0.053, spread: 280, coat: '金属' },
    },
    learn:
      '球面上の一点に対し、四次元では円が一つ対応します。それを三次元に写すと、別々の円が一度ずつ鎖のように絡みます。「二本だけを見る」で穴を通る輪を追い、基点と同じ色を探してください。',
  },
  V073: {
    topic: 'レイマーチング',
    title: '距離場',
    fields: [
      n('blend', '融合の幅', 0.47, 0.01, 0.85, 0.01, '近い面の境界を丸める'),
      n('lobes', '中心からの距離', 0.94, 0.4, 1.2, 0.01, '周囲の球を遠ざける'),
      count('steps', '最大歩数', 58, 6, 80, '少ないと輪郭まで届かない'),
      n('epsilon', '終了距離', 0.003, 0.001, 0.05, 0.001, '面に届いたとみなす距離'),
      body('#7fffe0'),
      ink(),
    ],
    inspect: [
      flag('heat', '歩数を色で表示'),
      flag('cut', '半分を切り取る'),
      flag('single', '中心球だけにする'),
    ],
    shader: true,
    presets: { 接着前: { blend: 0.02, lobes: 1.18 }, 歩数分布: { heat: true, steps: 30 } },
    learn:
      '視線に沿い、いちばん近い表面までの距離を歩幅にします。輪郭ほど歩数が増える様子を色で確認できます。最大歩数を下げると、届かなかった場所に穴が開きます。',
  },
  V155: {
    topic: '宝石',
    title: '内部の光',
    fields: [
      n('index', '屈折率', 2.42, 1.1, 2.8, 0.01, '大きいほど光が曲がり、内部に残りやすい'),
      count('bounces', '反射上限', 5, 1, 8, '内部で光を追う回数'),
      n('crown', '冠の高さ', 0.58, 0.2, 0.95, 0.01, '上面と側面の角度を変える'),
      n('disp', '色の分散', 0.045, 0, 0.14, 0.005, '色による屈折率の差'),
      body('#bdedff'),
    ],
    inspect: [flag('heat', '反射回数を色で表示'), flag('single', '分散を無効化')],
    shader: true,
    presets: { ルビー: { body: '#ff4673', index: 1.76 }, 翡翠: { body: '#60ffaa', disp: 0.01 } },
    note: '凸形状の面と光線の交点を直接計算。任意の宝石モデル用の探索機構は含みません。',
    learn:
      '上の面から入った光が、底の斜面で跳ね返って再び外へ出ます。冠の高さを変えて、どこで反射回数が切り替わるかを観察してください。',
  },
  V153: {
    topic: '薄膜干渉',
    title: '薄膜',
    fields: [
      film,
      ior,
      n('strength', '干渉の強さ', 1, 0, 1, 0.01, '0で膜の色だけを消す'),
      body('#a3a5bb'),
      rough,
      metal,
    ],
    mix: [shape, flag('sparks', '発光粒子を重ねる'), emit, glow],
    inspect: [flag('off', '干渉を無効化'), ...mesh],
    presets: {
      青い真珠: { film: 470, metal: 0.24 },
      結び目: { shape: '結び目', film: 620, rough: 0.13 },
    },
    learn:
      '薄い膜の表と裏で反射した光が、少しずれて戻ります。強め合う色は厚さと角度で変化します。視点を固定して膜厚を変えた後、膜厚を固定して向きを変えてください。',
  },
  V273: {
    topic: '花畑',
    title: '花の配置',
    time: true,
    fields: [
      count('count', '本数', 620, 40, 1300, '同じ種の花を順番に加える'),
      n('size', '花の大きさ', 1, 0.45, 1.6, 0.01, '花弁の広がり'),
      n('wind', '風の強さ', 0.43, 0, 1, 0.01, '根元を残して穂先を傾ける'),
      seed,
      body('#ff6d92'),
      ink('#ffe9bb'),
    ],
    inspect: [flag('tiles', '区画の境界'), flag('still', '風を止める'), flag('stems', '茎だけを見る')],
    presets: {
      春風: { wind: 0.87, count: 860 },
      青の庭: { body: '#698aff', ink: '#e9c9ff', seed: 142 },
    },
    note: '区画ごとに視界を判定するWebGL2の小規模版。原資料のGPU間接描画は未実装です。',
    learn:
      '位置を決める乱数と風による動きを分けています。シードを固定し、風だけを変えても根は移動しません。区画を表示し、拡大して描画回数の変化も調べられます。',
  },
  V282: {
    topic: '透明な水',
    title: '水と光',
    time: true,
    input: '水面をタップして波紋',
    fields: [
      n('index', '水の屈折率', 1.33, 1.01, 1.8, 0.01, '水面で反射する割合を変える'),
      n('wave', '波の高さ', 0.075, 0, 0.19, 0.005, '水面の傾きと映り込みが変わる'),
      n('absorb', '吸収の強さ', 0.55, 0.1, 2, 0.01, '底へ進む光に色がつく'),
      n('ripple', '波紋の強さ', 0.65, 0, 1, 0.05, '触れた位置からの波'),
      body('#40d8df'),
    ],
    inspect: [
      flag('heat', '反射率だけを表示'),
      flag('flat', '水面を平らにする'),
      flag('wire', '水面の網目'),
    ],
    presets: { 鏡の池: { flat: true, index: 1.56 }, 浅瀬: { wave: 0.03, absorb: 0.23 } },
    learn:
      '水底がよく見える上方から、水面すれすれまで視点を下げます。入射角が浅くなるほど空の反射が強まります。反射率表示は白いほど反射が強く、底の屈折と空は近似です。',
  },
  V317: {
    topic: '立体雲',
    title: '雲の層',
    time: true,
    shader: true,
    fields: [
      n('density', '雲の濃さ', 1.7, 0.3, 3, 0.05, '通過する光を弱める'),
      n('coverage', '被覆率', 0.55, 0.25, 0.84, 0.01, '雲になる場所を増やす'),
      n('height', '層の間隔', 0.6, 0.2, 1, 0.01, '上と下の雲を離す'),
      n('wind', '流れる速さ', 0.15, 0, 0.48, 0.01, '異なる速さで流す'),
      body('#f8f3ff'),
    ],
    inspect: [flag('upper', '上層を隠す'), flag('lower', '下層を隠す'), flag('cut', '中央断面を開く')],
    presets: { ちぎれ雲: { coverage: 0.4, height: 0.85 }, 厚い雲: { density: 2.4, coverage: 0.69 } },
    note: '二層の密度を視線方向に積算する縮小モデル。天気場全体の再現は対象外です。',
    learn:
      '粒の密度を高さで分け、手前から奥へ、粒が散らす光を足します。層を一枚ずつ隠すと、同じ空間に見える雲の奥行きが分かります。',
  },
  V360: {
    topic: '発光粒子',
    title: '火花',
    time: true,
    input: 'タップした所から放つ',
    fields: [
      count('count', '粒子数', 780, 60, 1800, '同時に用意する粒の数'),
      n('speed', '初速', 1.65, 0.5, 2.3, 0.01, '広がる速さ'),
      n('life', '寿命', 1.6, 0.5, 2, 0.01, '光が消えるまで', '秒'),
      emit,
      glow,
      seed,
    ],
    inspect: [flag('paths', '軌跡線を追加'), flag('freeze', '減衰を無効化')],
    presets: { 彗星: { emit: '#63eeff', life: 1.85 }, 線香花火: { speed: 0.8, count: 340, life: 0.93 } },
    learn:
      '速度に沿って細い光を伸ばし、寿命が尽きると暗くします。同じ乱数で初速だけ変え、どこまで届くかを観察してください。',
  },
  V385: {
    topic: '布の変形',
    title: '布の性質',
    time: true,
    live: true,
    input: '布をつまんでドラッグ',
    fields: [
      n('gravity', '重力', 9, 1, 16, 0.5, '下へ引く力'),
      n('wind', '風の強さ', 0.52, 0, 1.5, 0.01, '布に加わる横風'),
      n('stretch', '張り', 0.85, 0.25, 1, 0.01, '隣の点との長さを戻す割合'),
      n('radius', '把持半径', 0.23, 0.08, 0.52, 0.01, '一度に引く範囲'),
      body('#719aff'),
      ink('#f582bc'),
    ],
    inspect: [mesh[0], flag('pins', '固定点を表示', true)],
    presets: { 軽い絹: { wind: 1.08, gravity: 4 }, 厚い幕: { wind: 0.2, gravity: 13 } },
    note: 'CPUで格子を解く簡易布。自己衝突は扱いません。経路依存のため設定復元時は張り直し、時間の直接指定は省きます。',
    learn:
      '布の点と点を一定の長さに戻す計算を繰り返します。上辺の赤い点は固定されています。入力モードで布の中央を引き、離すとどう張りが戻るか試してください。',
  },
  V377: {
    topic: 'モーフィング',
    title: '形状補間',
    time: true,
    fields: [
      n('amount', '変形の割合', 0.62, 0, 1, 0.01, '対応する点を目標へ近づける'),
      count('petals', 'ひだの数', 6, 2, 10, '目標形の山の数'),
      n('depth', 'ふくらみ', 0.51, 0.1, 0.72, 0.01, 'もとの球面からの移動量'),
      flag('cycle', '自動で往復', true),
      body('#41efc7'),
      ink('#b670ff'),
    ],
    mix,
    inspect: [mesh[0], flag('paths', '対応点を結ぶ')],
    presets: {
      五枚花: { petals: 5, amount: 1, cycle: false },
      珊瑚: { petals: 9, body: '#ff8a7c', ink: '#ffc265' },
    },
    learn:
      '同じ番号を持つ頂点の位置を、球体からひだのある形へ近づけます。自動往復を切って割合を変えると、途中の形を固定できます。',
  },
}
const common = [
  n('light', '照明の強さ', 1, 0, 2, 0.05, '外部から照らす明るさ'),
  n('angle', '光源の方位', 40, -180, 180, 1, '主光源を回す', '°'),
  color('lamp', '照明色', '#fff4e9', '外から当たる光の色'),
  color('bg', '背景色', '#111625', '展示空間の中心色'),
]
for (const [id, d] of Object.entries(defs)) {
  d.id = id
  d.inspect.push(axis)
  d.env = common.filter((p) => id !== 'V360' || p.key === 'bg')
  d.all = [...d.fields, ...(d.mix || []), ...d.env, ...d.inspect]
  d.defaults = Object.fromEntries(d.all.map((p) => [p.key, p.val]))
}
export default defs

export function register(items) {
  for (const item of Object.values(items)) {
    if (!item.wave || defs[item.id]) continue
    const id = item.id,
      i = Number(id.slice(1))
    const labels =
      {
        103: '混色・市松の濃さ',
        104: '光の角度',
        105: '光沢指数',
        106: '金属度',
        109: '艶の強さ・粗さ',
        118: '粒の明度・密度',
        119: '重ねる色の混合・不透明度',
        132: '数字・更新間隔',
        143: '混色・分割数',
        146: '発光色の混合・強度',
        165: '指数・縁色の混合',
        166: '強度・色の混合',
        167: '上下色の混合・軸',
        151: '吸収距離・色の混合',
        199: '端色の混合・混合率',
        3: '始角・掃引角・極からの角度',
        4: '横分割・縦分割',
        7: '辺数・上面径',
        11: '横の巻数・縦の巻数・管径',
        22: '分割',
        23: '粒径',
        69: '投影方向・回転',
        406: '視点・左右の比率',
        417: '指位置・判定幅',
        419: '仰角・距離',
        422: '視線の曲がり・移動速',
        424: '軸・変形量',
      }[i]?.split('・') || item.vary.split('・')
    const field = (key, j, value) =>
      n(
        key,
        labels[j] || '変化量',
        value,
        0,
        100,
        1,
        j ? '右へ動かして差を比べる' : '小さい設定から大きい設定へ',
        '%',
      )
    const view = i >= 404 && i <= 433
    const d = {
      id,
      wave: item.wave,
      topic: item.ja,
      title: item.ja,
      fields: [
        field('a', 0, 52),
        ...(labels.length > 1 ? [field('b', 1, i >= 12 && i <= 15 ? 0 : 58)] : []),
        ...(labels.length > 2 ? [field('c', 2, 65)] : []),
        body(),
        color('accent', '補助色', '#fcad69', '輪郭や比較対象の色'),
      ],
      inspect: [flag('guide', '構造・補助線'), flag('wire', 'ワイヤーフレーム'), axis],
      env: common,
      presets: { 小さな変化: { a: 18 }, 大きな変化: { a: 84 } },
      learn: item.summary + '。' + item.guide,
      note:
        '値は教材内の相対量です。' +
        (view ? '観察用カメラから見た操作・投影の模型です。' : '') +
        (item.grade === 'D' ? '外部要件を省いた縮小モデルです。' : '') +
        item.android,
    }
    if (i === 25 || i === 26) d.inspect[0].label = '個別の描画に切替（性能情報で比較）'
    if (item.wave === 'W4' && i >= 74 && i <= 100)
      d.note =
        '距離場を格子で標本化し、境界を三角形で抽出します。構造で片側を取り除きます。細い部位には格子の誤差が出ます。' +
        d.note
    if (item.wave === 'W3')
      d.note = 'Three.js上で生成した工程模型です。Blenderの実行やファイルの変換は行いません。' + d.note
    if (i === 278) d.input = 'タップで草を倒す'
    if ([147, 211, 212, 276, 277, 278].includes(i)) d.time = true
    if (item.wave === 'W7') {
      d.time = [
        280, 281, 284, 286, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 298, 299, 300, 301, 305,
        313, 318, 320, 322, 323, 324, 325, 326, 330, 331, 334, 335, 343,
      ].includes(i)
      if (i === 331 || i === 290) d.input = i === 290 ? 'タップで波紋' : '指で霜を拭く'
    }
    if (item.wave === 'W8') {
      d.time = ![99, 157, 180, 181, 337, 338, 344, 350, 352, 353, 355, 447, 448, 468].includes(i)
      if ([362, 363, 386, 387].includes(i)) d.live = true
      if ([386, 387, 389].includes(i))
        d.input = i === 386 ? '指でなでる' : i === 387 ? '引いて裂く' : 'タップで弾ませる'
      d.note = '縮小した実験模型です。手の軌跡や計算履歴は保存されません。' + d.note
    }
    if (item.wave === 'W6') {
      d.time = i <= 416 || [440, 441, 445, 449, 458, 459, 460, 461, 463, 465].includes(i)
      if (i >= 435) {
        d.inspect[0].label = '左半分に処理前を表示'
        d.note = '処理の比較用に小さな描画領域を使います。性能表示は最終表示の描画分です。' + d.note
      }
    }
    if (i === 178) d.fields[1].label = '右の球の粗さ'
    if (
      [421, 422, 423, 128, 132, 133, 163, 66, 379, 381, 382, 383, 384, 56, 206, 426, 427, 430].includes(
        i,
      )
    )
      d.time = true
    if ([417, 418, 425].includes(i)) d.input = '画面上で対象を選ぶ・動かす'
    d.all = [...d.fields, ...d.env, ...d.inspect]
    d.defaults = Object.fromEntries(d.all.map((p) => [p.key, p.val]))
    defs[id] = d
  }
}
