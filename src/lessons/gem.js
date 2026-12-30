import { shader } from '../rays'
// Convex half spaces. Track the entrance and exit faces independently.
export default (root) =>
  shader(
    root,
    `
vec4 planes[25];
void makePlanes(){
 planes[0]=vec4(0,1,0,crown+.25);
 for(int i=0;i<8;i++){
  float a=float(i)*.785398;
  vec3 d=vec3(cos(a),0,sin(a));
  vec3 u=normalize(d+vec3(0,.73/crown,0));
  vec3 b=normalize(d-vec3(0,1.01,0));
  planes[i+1]=vec4(d,1.36);
  planes[i+9]=vec4(u,dot(u,1.36*d+vec3(0,.25,0)));
  planes[i+17]=vec4(b,dot(b,1.36*d+vec3(0,.15,0)));
 }
}
vec3 trace(vec3 p,vec3 r,float eta,out float stepsMade){
 vec3 acc=vec3(0),weight=vec3(1.);
 stepsMade=0.;
 for(int j=0;j<8;j++){
  if(float(j)>=bounces)break;
  float farD=50.;vec3 n=vec3(0);
  for(int i=0;i<25;i++){
   vec4 pl=planes[i];
   float a=dot(pl.xyz,r);
   if(a>.00001){
    float l=(pl.w-dot(pl.xyz,p))/a;
    if(l<farD){farD=l;n=pl.xyz;}
   }
  }
  stepsMade+=1.;p+=r*farD;
  weight*=pow(max(tint,vec3(.003)),vec3(.19*farD));
  vec3 ex=refract(r,-n,eta);
  if(dot(ex,ex)>.01){
   float f=pow((eta-1.)/(eta+1.),2.);
   f+=(1.-f)*pow(1.-clamp(dot(r,n),0.,1.),5.);
   acc+=weight*sky(ex)*(1.-f);
   weight*=f;if(f<.28)break;
  }
  r=reflect(r,n);
 }
 return acc+.045*weight;
}
vec4 paint(vec3 o,vec3 r){
 makePlanes();float lo=-100.,hi=100.;vec3 n=vec3(0);
 for(int i=0;i<25;i++){
  vec4 pl=planes[i];float a=dot(pl.xyz,r),b=pl.w-dot(pl.xyz,o);
  if(abs(a)<.000001){if(b<0.)discard;continue;}
  if(a>0.)hi=min(hi,b/a);
  else if(b/a>lo){lo=b/a;n=pl.xyz;}
 }
 if(lo>hi||hi<0.)discard;
 vec3 p=o+lo*r;float k,j;
 vec3 c=trace(p,refract(r,n,1./index),index,k);
 if(lite<.5&&single<.5&&disp>0.){
  c.r=trace(p,refract(r,n,1./(index-disp)),index-disp,j).r;
  c.b=trace(p,refract(r,n,1./(index+disp)),index+disp,j).b;
 }
 c+=sky(reflect(r,n))*.23;
 if(heat>.5)c=mix(vec3(.04,.82,.95),vec3(1,.03,.32),k/8.);
 return vec4(c,1.);
}`,
    ['index', 'bounces', 'disp', 'crown', 'heat', 'single'],
  )
