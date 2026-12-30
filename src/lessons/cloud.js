import * as T from 'three'
import { shader } from '../rays'
// Reuse a tiny tile of noise. Trilinear sampling replaces eight hash evaluations
// per octave, per light sample, per ray step.
function makeNoise() {
  const n = 32,
    values = new Uint8Array(n ** 3)
  for (let i = 0; i < values.length; i++) {
    const x = ((i % n) * 0.1031) % 1,
      y = ((Math.floor(i / n) % n) * 0.103) % 1,
      z = (Math.floor(i / n / n) * 0.0973) % 1
    const d = x * (y + 33.33) + y * (x + 33.33) + z * (z + 33.33)
    values[i] = Math.floor((((x + y + 2 * d) * (z + d)) % 1) * 256)
  }
  const tex = new T.Data3DTexture(values, n, n, n)
  tex.format = T.RedFormat
  tex.wrapS = tex.wrapT = tex.wrapR = T.RepeatWrapping
  tex.minFilter = tex.magFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}
export default (root) =>
  shader(
    root,
    `
uniform highp sampler3D volumeNoise;
float noise3(vec3 q){return texture(volumeNoise,(q+.5)/32.).r;}
float fog(vec3 p){
 if(cut>.5&&p.x>0.)return 0.;
 vec2 layer=vec2(1.-lower,1.-upper)*max(vec2(0.),1.-abs(p.y+vec2(.45,-.62)*height)*vec2(1.74,2.2));
 float dist=length(p.xz);
 float cover=max(layer.x*(1.-smoothstep(1.1,1.93,dist)),layer.y*(1.-smoothstep(.56,1.45,dist)));
 if(cover<=0.)return 0.;
 vec3 q=p*2.5+vec3(wind*t*(p.y+.95),.23,1.52);
 float f=noise3(q)*.65+noise3(q*2.13)*.24+(lite>.5?.055:noise3(q*5.4)*.11);
 return max(0.,f+coverage-.96+.47*(cover-.47))*cover*5.*density;
}
vec4 paint(vec3 o,vec3 r){
 float b=dot(o,r),h=b*b-dot(o,o)+4.55;
 if(h<0.)discard;
 float l=max(0.,-b-sqrt(h)),endD=-b+sqrt(h),stepD=(endD-l)/(lite>.5?18.:42.);
 l+=stepD*fract(sin(dot(gl_FragCoord.xy,vec2(13.24,91.17)))*1460.42);
 float tr=1.;vec3 col=vec3(0);
 for(int i=0;i<42;i++){
  if(l>endD||tr<.012)break;
  vec3 p=o+l*r;float d=fog(p);
  if(d>.002){
   float shadow=fog(p+lightDir*.18)*.46+(lite>.5?d*.12:fog(p+lightDir*.39)*.26);
   float loss=1.-exp(-d*stepD);
   vec3 c=tint*(vec3(.10,.16,.31)*(.96+p.y*.42)+sun*exp(-shadow));
   col+=tr*c*loss;tr*=1.-loss;
  }
  l+=stepD;
 }
 if(tr>.996)discard;
 return vec4(col/(1.-tr),1.-tr);
}`,
    ['upper', 'lower', 'cut', 'density', 'height', 'coverage', 'wind'],
    { volumeNoise: makeNoise() },
  )
