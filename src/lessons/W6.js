import * as T from 'three'
import { lesson, vec, tau } from '../workshop'
import { deform, blend, random } from '../fields'
import { dispose } from '../viewer'
const { sin, cos, PI, abs, floor, min, max, exp } = Math
const sat = (x) => min(1, max(0, x))
function post({ i, a, b, c, C, D, G, v, mesh, layer, low, renderer }) {
  const n = low ? 160 : 320
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(39, 1, 0.1, 18)
  cam.position.z = 6
  const object = new T.Mesh(
    new T.TorusKnotGeometry(0.91, 0.294, 112, 24),
    new T.MeshStandardMaterial({ color: C, wireframe: v.wire, roughness: 0.17 }),
  )
  scene.add(object, new T.HemisphereLight(0xc3d7ff, 0xe08470, 1.2))
  const lamp = new T.DirectionalLight(v.lamp, v.light * 2.6)
  lamp.position.set(3 * sin((v.angle * PI) / 180), 2, 3 * cos((v.angle * PI) / 180))
  scene.add(lamp)
  for (let k = 0; k < 5; k++) {
    const s = new T.Mesh(
      new T.SphereGeometry(0.23, 20, 12),
      new T.MeshBasicMaterial({ color: k % 2 ? D : C }),
    )
    s.position.set(-1.23 + 0.56 * k, 0.68 * sin(k * 2.31), k - 2)
    scene.add(s)
  }
  scene.background = new T.Color('#13203a')
  const target = () => new T.WebGLRenderTarget(n, n, { depthTexture: new T.DepthTexture(n, n) })
  const now = target(),
    old = target()
  layer.userData.cleanup = () => {
    now.dispose()
    old.dispose()
    dispose(scene)
  }
  const mask = new T.MeshBasicMaterial({ color: 0xffffff })
  const release = layer.userData.cleanup
  layer.userData.cleanup = () => {
    mask.dispose()
    release()
  }
  const effect = {
    435: 'vec3 g=vec3(0.);for(int k=0;k<32;k++){vec3 x=src(p+ring(k)*(.01+.105*B));g+=max(x-vec3(.78*K),0.);} col+=g*(A*.16);',
    436: 'vec3 g=vec3(0.);for(int k=0;k<24;k++){vec2 q=p+ring(k)*.064;g+=src(q)*texture2D(prev,q).r;}col+=g*B*.12;',
    437: 'float r=abs(z-(.17+.7*A))*B*.21;col=blur(p,r);',
    438: 'float s=0.;for(int k=0;k<24;k++){float d=z-depth(p+ring(k)*(.02+.12*A));s+=step(.001,d)*step(d,.02+B);}col*=1.-s/24.;',
    439: 'float e=0.;for(int k=0;k<12;k++)e=max(e,abs(texture2D(prev,p+ring(k)*(.006+A*.029)).r-texture2D(prev,p).r));col=mix(col,accent*B*2.,step(.021,e));',
    440: 'col=mix(col,vec3(lum(col)),B)+A*.23*(hash(p+fract(t))-.5);',
    441: 'float k=hash(vec2(floor(p.y*38.),floor(t*(1.+A*9.))));col=src(p+vec2((step(.78,k)-.17)*B*.3,0));',
    442: 'vec2 uv=p*47.;vec2 q=(floor(uv)+.5)/47.;float d=length(fract(uv+B*hash(q)*.46)-.5);col=src(q)*smoothstep(d,d+.08,A*1.4*sqrt(lum(src(q))));',
    443: 'col*=1.-B*smoothstep(A*.51,.74,length(p-.5));',
    444: 'float n=12.+floor((1.-A)*76.);vec2 q=(floor(n*p)+.5)/n;col=src(q)*(1.-B*step(.03,abs(depth(q+vec2(1./n,0))-depth(q))));',
    445: 'col=src(p+.061*A*vec2(sin(p.y*20.+t*B*7.),cos(p.x*19.+t*B*5.)));',
    446: 'float n=floor(22.+A*67.);vec2 q=floor(p*n)/n;col=B<.5?src(q):blur(q,1.25/n);',
    449: 'float l=0.;for(int k=0;k<16;k++)l+=lum(src(.5+ring(k)*.42));float goal=(.15+B*3.)/(.1+l/16.);col*=mix(.24,goal,1.-exp(-mod(t,4.)/(.09+2.*A)));',
    450: 'vec3 h=mix(vec3(.13,.04,.25),vec3(1.,.69,.13),lum(col));col=mix(col,A<.5?h:vec3(col.g,col.b,col.r),B);',
    451: 'col=ReinhardToneMapping(col*(1.+B*7.)/(.16+3.*A));',
    452: 'col=ACESFilmicToneMapping(col*(.2+5.*A));',
    453: 'col=AgXToneMapping(pow(col*(.4+5.*A),vec3(.61+B)));',
    454: 'col=NeutralToneMapping(col*(.1+6.*A));',
    455: 'float n=exp2(2.+floor(5.*B));col=floor((col+vec3(A*(hash(p)-.5)/n))*n)/n;',
    456: 'vec3 q=src(1.-p);col=pow((pow(col,vec3(.45))+pow(q,vec3(.45)))*.5,vec3(2.2))*(.2+A*2.);if(B>.5)col=(q+src(p))*(.1+A);',
    457: 'col=blur((p-.5)*(.67+A*.57)+.5,.012+.1*B);',
    458: 'vec2 q=p-vec2(delta,0.);col=mix(col,texture2D(prev,q).rgb,A*step(abs(z-prevZ(q)),.004+B*.17));',
    459: 'float d=prevZ(p)-z;col=d<-.006-.23*A?accent:col;',
    460: 'vec3 lo=col,hi=col;for(int k=0;k<12;k++){vec3 x=src(p+ring(k)*.016);lo=min(x,lo);hi=max(x,hi);}col=mix(col,clamp(texture2D(prev,p).rgb,lo-A*.3,hi+A*.3),B);',
    461: 'vec3 g=col;for(int k=1;k<9;k++){float u=float(k);g=max(g,texture2D(prev,p-vec2(u*(.01+B*.034),0.)).rgb*pow(A,u));}col=g;',
    462: 'vec2 q=vec2(1.-p.x,p.y);col=mix(col,src(q),smoothstep(A-.08,A+.08,p.x)*B);',
    463: 'col=vec3(0.);float n=floor(2.+15.*B);for(int k=0;k<18;k++){if(float(k)>=n)break;col+=src(p+vec2((float(k)/n-.5)*A*.16*cos(t),0.))/n;}',
    464: 'vec2 d=p-vec2(A,.5);col=vec3(0.);for(int k=0;k<16;k++)col+=src(p-d*float(k)*B*.032)/16.;',
    465: 'float v=B*.07*A*cos(t*A*3.);col.r=src(p+vec2(v,0.)).r;col.b=src(p-vec2(v,0.)).b;',
    466: 'vec2 q=vec2(p.x,p.y+z*A*.54)*55.;col*=.24+.76*step(length(fract(q)-.5),B*(1.-.65*lum(col)));',
  }[i]
  const uniforms = {}
  for (const [key, value] of Object.entries({
    image: now.texture,
    depthMap: now.depthTexture,
    prev: old.texture,
    prevDepth: old.depthTexture,
    accent: new T.Color(D),
    A: a,
    B: b,
    K: c,
    t: 0,
    delta: 0,
    split: G,
    toneMappingExposure: 1,
  }))
    uniforms[key] = { value }
  const mat = new T.ShaderMaterial({
    uniforms,
    side: T.DoubleSide,
    vertexShader:
      'varying vec2 uv0;void main(){uv0=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
 #include <tonemapping_pars_fragment>
 varying vec2 uv0;uniform sampler2D image,depthMap,prev,prevDepth;uniform vec3 accent;uniform float A,B,K,t,delta;uniform bool split;
 float hash(vec2 v){return fract(sin(dot(v,vec2(53.2,72.8)))*9193.3);}
 float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 vec2 ring(int k){float j=float(k);return vec2(cos(2.4*j),sin(2.4*j))*sqrt(fract(.137*j));}
 vec3 src(vec2 q){return texture2D(image,q).rgb;}
 float depth(vec2 q){return .01/(1.-.994444*texture2D(depthMap,q).r);}
 float prevZ(vec2 q){return .01/(1.-.994444*texture2D(prevDepth,q).r);}
 vec3 blur(vec2 p,float r){vec3 c=vec3(0.);for(int k=0;k<21;k++)c+=src(p+r*ring(k));return c/21.;}
 void main(){vec2 p=uv0;float z=depth(p);vec3 col=src(p);
 ${effect}
 if(split&&p.x<.5)col=src(p);
 gl_FragColor=vec4(max(col,vec3(0.)),1.);
 #include <colorspace_fragment>
 }`,
  })
  mesh(new T.PlaneGeometry(3.67, 3.67), mat)
  return ({ t }) => {
    const restore = renderer.getRenderTarget()
    const speed = i === 459 ? 0.4 + 4 * b : 1.7
    const history = i >= 458 && i <= 461
    const x = (t) => (history || i === 463 ? 0.64 * sin(t * speed) : 0)
    const render = (rt, t) => {
      object.position.x = x(t)
      object.rotation.set(0.4, 0.58, 0.18)
      renderer.setRenderTarget(rt)
      renderer.render(scene, cam)
    }
    try {
      if (history) render(old, t - 0.32)
      if (i === 436 || i === 439) {
        const bg = scene.background
        scene.background = new T.Color(0)
        scene.overrideMaterial = mask
        for (const m of scene.children)
          if (m.isMesh) m.visible = (m === object) === (i === 439 || a > 0.5)
        render(old, t)
        for (const m of scene.children) m.visible = true
        scene.overrideMaterial = null
        scene.background = bg
      }
      render(now, t)
      uniforms.delta.value = (x(t) - x(t - 0.32)) / 3.78
      uniforms.t.value = t
    } finally {
      renderer.setRenderTarget(restore)
    }
  }
}
export default lesson((ctx) => {
  const { i, a, b, v, C, D, G, mesh, box, layer, ball, line, dots, sample, add, edges } = ctx
  if (i >= 435) return post(ctx)
  const rnd = random()
  if (i === 361) {
    const ps = sample(15 + floor(90 * a), () => [
      mesh(new T.TetrahedronGeometry(0.094), rnd() > 0.5 ? C : D),
      vec(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(),
    ])
    return ({ t }) =>
      ps.forEach(([o, p], j) => {
        const k = (t / (1 + 3 * b) + j * 0.01 + 0.4) % 1
        o.position.copy(p).multiplyScalar(0.11 + 1.69 * k)
        o.scale.setScalar(1 - k)
        o.rotation.x = 9 * k
        o.material.wireframe = G
      })
  }
  if ([364, 365, 366].includes(i)) {
    const group = add(new T.Group())
    if (i === 364)
      for (let j = -3; j <= 3; j++) {
        const o = ball(
          0.33 - 0.05 * abs(j),
          new T.MeshBasicMaterial({
            color: j % 2 ? C : D,
            transparent: true,
            opacity: j ? b : 0.99,
            blending: T.AdditiveBlending,
          }),
          j * (0.19 + 0.4 * a),
          0,
          0,
        )
        group.add(o)
      }
    if (i === 365)
      for (let j = 0; j < 22; j++)
        group.add(
          mesh(
            new T.TorusGeometry(0.34 + a + 0.022 * j * b, 0.012, 6, 72),
            new T.MeshBasicMaterial({ color: new T.Color().setHSL(j / 23, 0.77, 0.52) }),
          ),
        )
    if (i === 366)
      for (let j = 0; j < 4 + floor(a * 17); j++) {
        const r = 0.36 + 1.28 * b,
          t = (tau * j) / (4 + floor(a * 17)),
          o = box(r, 0.034, 0.03, D, r * 0.5 * cos(t), r * 0.5 * sin(t))
        o.rotation.z = t
        group.add(o)
      }
    if (G) add(new T.AxesHelper(1.45))
    return ({ t }) => {
      group.rotation.z = t * 0.35
      group.position.y = 0.11 * sin(t * 2)
    }
  }
  if (i === 367) {
    const g = new T.IcosahedronGeometry(1.39, 23),
      o = mesh(g)
    const p = g.attributes.position,
      idx = []
    for (let j = 0; j < p.count; j += 3)
      if (0.5 + 0.5 * sin((2 + b * 13) * p.getX(j)) * cos((5 + b * 9) * p.getY(j)) > a * 0.91)
        idx.push(j, j + 1, j + 2)
    g.setIndex(idx)
    if (G) edges(o)
    return ({ t }) => {
      o.rotation.y = 0.32 * t
    }
  }
  if (i === 397) {
    const g = new T.PlaneGeometry(3.5, 2.64, 45, 36)
    mesh(g).material.wireframe = v.wire || G
    return ({ t }) => {
      deform(g, (p) => (p.z = a * 0.73 * sin(p.x * (1 + b * 11) + p.y * 2 - t * 3)))
    }
  }
  const actor = add(new T.Group())
  const part = (x, y, z, col, ...pos) => {
    const m = box(x, y, z, col, ...pos)
    actor.add(m)
    if (G) edges(m, 1, 0xffffff)
    return m
  }
  const core = part(0.51, 1.15, 0.51, C)
  const wing = part(1.43, 0.23, 0.34, D, 0, -0.26, 0)
  const head = mesh(new T.ConeGeometry(0.36, 0.59, 8), D, 0, 0.86, 0)
  actor.add(head)
  const path = (k) => vec(2.97 * k - 1.49, 0.71 * sin(k * tau), 0.61 * cos(k * tau))
  if (G || i === 369 || i >= 413) line(sample(40, path), D, 0.065)
  if (i === 378) {
    const clip = new T.AnimationClip('orbit', 2, [
      new T.VectorKeyframeTrack(
        '.position',
        [0, 0.5, 1, 1.5, 2],
        a < 0.5
          ? [-1, 0, 0, 0, 0.72, 0, 1, 0, 0, 0, -0.72, 0, -1, 0, 0]
          : [0, -1, 0, 0.31, 0, 0, 0, 1, 0, -0.31, 0, 0, 0, -1, 0],
      ),
    ])
    const mixer = new T.AnimationMixer(actor)
    mixer.clipAction(clip).play()
    return ({ t }) => {
      mixer.setTime(t * (0.23 + 2 * b))
    }
  }
  const planet = [391, 394, 395].includes(i) ? ball(i === 391 ? 0.84 : 0.41, D) : null
  const panels = []
  if (i === 396 || i === 400 || i === 402)
    for (let k = 0; k < 8; k++) {
      const u = (tau * k) / 8
      const m = part(0.18, 0.93, 0.14, k % 2 ? C : D, 0.39 * cos(u), 0, 0.39 * sin(u))
      panels.push(m)
    }
  const marker = i >= 413 ? box(0.28, 0.25, 0.31, 0xff7197) : null
  if (i === 416)
    for (let x = -1.4; x < 1.6; x += 0.21 + 1.13 * b)
      line(
        [
          [x - 1.21 * (1 - a), -1, 0],
          [x - 1.21 * (1 - a), 1, 0],
        ],
        D,
        0.08,
      )
  if (i === 400) mesh(new T.TorusGeometry(0.49 + a, 0.045, 8, 50), C, 0, -1, 0).rotation.x = PI / 2
  if (i === 399) add(new T.PointLight(D, 3, 5), 1, 0.5, 1.21)
  return ({ t }) => {
    const k = (t % 4) / 4,
      h = sin(t * 2),
      p = (k + a) % 1
    switch (i) {
      case 369:
        actor.position.set(2.16 * p - 1.08, b * (p * 2 - 1), 0)
        break
      case 370:
        actor.quaternion
          .identity()
          .slerp(
            new T.Quaternion().setFromAxisAngle(
              vec(cos(a * tau), sin(a * tau), 0.2).normalize(),
              PI * b,
            ),
            0.5 + 0.5 * h,
          )
        break
      case 371:
        core.material.color.copy(blend(C, D, (1 + sin((t / (0.3 + b)) * 2 + a * tau)) / 2))
        break
      case 372:
        for (const o of actor.children) {
          o.material.transparent = true
          o.material.opacity = a * (0.5 + 0.5 * cos(t / (0.16 + b)))
        }
        break
      case 373:
        actor.position.x = 1.13 * cos(t * (0.5 + 3 * b) * (1 + floor(4 * a)))
        break
      case 374: {
        const s = sat(k / (0.12 + 0.75 * a))
        actor.position.set((1 - s) * cos(t * 4 * b), s * sin(t * 4 * b), 0)
        actor.rotation.z = s
        break
      }
      case 375:
        actor.position.set(a * cos(t + tau * b), (1 - a) * sin(2 * t + tau * b), 0)
        break
      case 376:
        actor.rotation.z = 0.32 * sin(t * 2)
        wing.rotation.x = b * (h - sin(a * tau))
        break
      case 390:
        actor.position.y = -0.9 + 1.85 * Math.pow(sat(k / (0.42 + a * 0.58)), 1 + 2 * b)
        actor.scale.setScalar(0.72)
        break
      case 391: {
        const u = t * 0.9 + b * tau
        actor.scale.setScalar(0.42)
        actor.position.set((0.96 + a * 0.81) * cos(u), (0.96 + a * 0.81) * sin(u), 0)
        actor.rotation.z = u
        break
      }
      case 392:
        actor.position.y = k - 0.5
        wing.position.y = -0.26 - 3 * max(0, k - a) * b
        break
      case 393:
        actor.position.set(a * 0.26 * sin(35 * t), 0, a * 0.35 * cos(51 * t))
        actor.rotation.y = t * (0.21 + 5 * b)
        break
      case 394:
        actor.rotation.set(0, 0, t * a * 3)
        actor.position
          .set(-sin(actor.rotation.z), cos(actor.rotation.z), 0)
          .multiplyScalar(0.82 + b * (1 - k))
        actor.scale.setScalar(0.53)
        planet.rotation.z = actor.rotation.z
        break
      case 395:
        actor.rotation.z = PI / 2
        actor.scale.setScalar(0.62)
        actor.position.x = 1.04 + 0.78 * cos((1 + a * 19) * 4 * k) * exp(-k * 8 * b)
        break
      case 396:
        panels.forEach((o, j) => {
          const d = max(0, k - j * (0.034 + 0.09 * a))
          o.position.y = d
          o.position.x = (0.39 + 1.41 * d) * cos((j * tau) / 8)
          o.rotation.z = d * b * 7
        })
        break
      case 398:
        actor.position.set(cos(t / (0.21 + 2 * a)), sin((t * (1 + floor(4 * b))) / (0.21 + 2 * a)), 0)
        break
      case 399:
        core.material.emissive.set(D)
        core.material.emissiveIntensity = sat((t % (0.61 + 3 * a)) / (0.21 + 2 * b))
        break
      case 400: {
        const d = sat((k - 0.38) / (0.04 + 0.48 * b)) * Number(0.49 + a > 0.53 + 0.255)
        actor.position.set(0.53, max(-0.43, 0.84 - k * 3.34), 0)
        panels.forEach((o, j) => {
          o.position.x = (0.39 + 0.87 * d) * cos((j * tau) / 8)
          o.rotation.z = (d * PI) / 2
        })
        break
      }
      case 401:
        actor.rotation.z = b * floor(t / (0.16 + a)) * 0.71
        break
      case 402:
        panels.forEach((o, j) => (o.visible = k + a * 0.52 > (b < 0.5 ? j : 7 - j) / 8))
        actor.rotation.y = t
        break
      case 413:
        actor.position.copy(path(k))
        marker.position.copy(actor.position).add(vec(-a, 0.38 + b, 0.51))
        break
      case 414:
        actor.position.copy(path(k))
        marker.position.lerpVectors(path(max(0, k - a * 0.62)), actor.position, b * 0.74)
        break
      case 415:
        marker.position.copy(path(sat((k - 0.52 * a) / (0.07 + b * 0.4))))
        actor.rotation.y = t
        break
      case 416: {
        const d = 2.8 * k,
          s = 0.21 + 1.13 * b
        actor.position.x = d - 1.4
        marker.position.x = floor((d + 1.21 * (1 - a)) / s) * s - 1.4
        marker.position.y = 0.61 + b
        return '区画 ' + floor((d + 1.21 * (1 - a)) / s)
      }
    }
  }
})
