import { shader } from '../rays'
export default (root) =>
  shader(
    root,
    `
float field(vec3 p){
 float d=length(p)-.74;
 if(single<.5){
  vec3 q=abs(p);
  float m=max(q.x,max(q.y,q.z));
  float e=sqrt(max(0.,dot(q,q)+lobes*lobes-2.*lobes*m))-.48;
  float h=max(blend-abs(d-e),0.)/blend;
  d=min(d,e)-.25*h*h*blend;
 }
 return cut>.5?max(d,p.x):d;
}
vec4 paint(vec3 o,vec3 r){
 float l=0.,vis=0.;vec3 p;
 for(int i=0;i<80;i++){
  if(float(i)>=steps||l>20.)discard;
  p=o+r*l;
  float d=field(p);
  vis+=1.;
  if(abs(d)<epsilon)break;
  l+=abs(d);
 }
 if(abs(field(p))>=epsilon)discard;
 for(int j=0;j<3;j++) p+=r*field(p);
 vec2 e=vec2(.002,0.);
 vec3 n=normalize(vec3(field(p+e.xyy)-field(p-e.xyy),field(p+e.yxy)-field(p-e.yxy),field(p+e.yyx)-field(p-e.yyx)));
 vec3 c=mix(alt,tint,clamp(p.y*.55+.52,0.,1.));
 vec3 refl=reflect(r,n);
 c*=.22+sun*.8*max(dot(n,lightDir),0.);
 c+=sky(refl)*.09+vec3(.35,.65,1.)*pow(1.-abs(dot(n,r)),2.);
 if(heat>.5)c=mix(vec3(.02,.2,.56),vec3(1.,.26,.02),min(1.,vis/22.));
 return vec4(c,1.);
}`,
    ['single', 'steps', 'lobes', 'blend', 'epsilon', 'heat', 'cut'],
  )
