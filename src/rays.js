import * as T from 'three'
export function shader(root, body, names, textures = {}) {
  const values = {
    ...textures,
    t: 0,
    lightDir: new T.Vector3(),
    tint: new T.Color(),
    sun: new T.Color(),
    alt: new T.Color(),
    lite: 0,
  }
  for (const key of names) values[key] = 0
  const uniforms = Object.fromEntries(Object.keys(values).map((key) => [key, { value: values[key] }]))
  const mat = new T.ShaderMaterial({
    side: T.BackSide,
    transparent: true,
    uniforms,
    vertexShader: `varying vec3 pos;
  void main(){pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
  varying vec3 pos;
  uniform vec3 lightDir,tint,sun,alt;
  uniform float t,lite,${names.join(',')};
  vec3 sky(vec3 r){
   float band=smoothstep(.4,.95,cos(9.*atan(r.x,r.z)+r.y*4.));
   float horizon=smoothstep(.1,.18,abs(r.y));
   return mix(vec3(.49,.22,.58),vec3(.03,.12,.36),r.y*.5+.5)*(.16+.65*band)
      + vec3(.35,.56,1.)*(1.-horizon)*band
      +sun*(4.*pow(max(0.,dot(lightDir,r)),18.)+1.6*band*smoothstep(.5,.54,r.y))
      +vec3(.92,.41,.3)*smoothstep(.98,1.,sin(r.y*14.));
  }
  ${body}
  void main(){
   gl_FragColor=paint(cameraPosition,normalize(pos-cameraPosition));
   #include <colorspace_fragment>
  }`,
  })
  mat.addEventListener('dispose', () => Object.values(textures).forEach((tex) => tex.dispose()))
  root.add(new T.Mesh(new T.SphereGeometry(2.22, 36, 24), mat))
  return {
    update({ v, t, low, light }) {
      uniforms.t.value = t
      uniforms.lite.value = low ? 1 : 0
      values.lightDir.copy(light).normalize()
      values.tint.set(v.body)
      values.alt.set(v.ink || '#ffffff')
      values.sun.set(v.lamp).multiplyScalar(v.light)
      for (const k of names) uniforms[k].value = Number(v[k])
    },
  }
}
