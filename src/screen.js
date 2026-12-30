import * as T from 'three'
// Shared uniforms and linear-light output for procedural displays.
export function screen(
  { a, b, c, C, D, G, v, low, mesh },
  code,
  shape = new T.PlaneGeometry(3.6, 3.22, 8, 8),
  extra = {},
) {
  const uniforms = {}
  for (const [key, value] of Object.entries({
    A: a,
    B: b,
    K: c,
    clock: 0,
    C: new T.Color(C),
    D: new T.Color(D),
    inspect: G,
    reduced: low,
    ...extra,
  }))
    uniforms[key] = { value }
  const m = new T.ShaderMaterial({
    uniforms,
    wireframe: v.wire,
    side: T.DoubleSide,
    vertexShader: `varying vec2 UV;varying vec3 Q,N,P;
 void main(){UV=uv;Q=position;N=normalMatrix*normal;P=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(P,1.);}`,
    fragmentShader: `varying vec2 UV;varying vec3 Q,N,P;
 uniform float A,B,K,clock;uniform vec3 C,D;uniform bool inspect,reduced;
 float hash(vec2 p){return fract(1733.91*sin(dot(p,vec2(39.27,78.51))));}
 float noise2(vec2 p){vec2 h=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(h),hash(h+vec2(1,0)),f.x),mix(hash(h+vec2(0,1)),hash(h+1.),f.x),f.y);}
 float fbm(vec2 p){return noise2(p)*.54+noise2(2.1*p)*.27+noise2(p*4.3)*.13+noise2(p*8.9)*.06;}
 float sat(float h){return clamp(h,0.,1.);}
 void main(){
 vec2 p=UV*2.-1.;float t=clock,r=length(p),f=dot(normalize(N),normalize(-P));vec3 col=C;
 ${code}
 if(inspect&&min(fract(UV.x*8.),fract(UV.y*8.))<.012)col=mix(col,D,.57);
 gl_FragColor=vec4(max(col,vec3(0.)),1.);
 #include <colorspace_fragment>
 }`,
  })
  const o = mesh(shape, m)
  const update = ({ t }) => {
    uniforms.clock.value = t
  }
  return Object.assign(update, { o, uniforms })
}
