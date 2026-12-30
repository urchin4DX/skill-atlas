import * as T from 'three'
export default function water(root) {
  const plane = new T.Plane(new T.Vector3(0, 1, 0), 0)
  const u = {
    t: { value: 0 },
    hit: { value: new T.Vector3(0, -99, 0) },
    lamp: { value: new T.Color() },
    lightDir: { value: new T.Vector3() },
    tint: { value: new T.Color() },
  }
  for (const k of ['wave', 'index', 'absorb', 'flatMode', 'heat', 'ripple']) u[k] = { value: 0 }
  const material = new T.ShaderMaterial({
    uniforms: u,
    side: T.DoubleSide,
    vertexShader: `
  uniform float wave,t,ripple,flatMode;
  uniform vec3 hit;
  varying vec3 p,n;
  float surface(vec2 q){
   float d=length(q-hit.xz),a=t-hit.y;
   float circle=sin(24.*(d-1.2*a))*exp(-6.*pow(abs(d-1.2*a),2.))*exp(-a)*.15*ripple;
   float w=sin(5.*q.x+3.*q.y-2.*t)+.42*cos(9.*q.y-2.*q.x+t*2.6)+.28*cos(16.*q.x+11.*q.y+t*4.);
   return (1.-flatMode)*(wave*w+((a>0.&&a<4.)?circle:0.));
  }
  void main(){
   vec2 q=position.xz,dx=vec2(.005,0.);
   p=vec3(q.x,surface(q),q.y);
   n=normalize(vec3(surface(q-dx)-surface(q+dx),.01,surface(q-dx.yx)-surface(q+dx.yx)));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,
    fragmentShader: `
  varying vec3 p,n;
  uniform float index,absorb,heat;
  uniform vec3 lamp,lightDir,tint;
  void main(){
   vec3 V=normalize(cameraPosition-p),N=normalize(n);
   float ci=abs(dot(N,V)),ct=sqrt(1.-(1.-ci*ci)/(index*index));
   float s=(ci-index*ct)/(ci+index*ct),q=(ct-index*ci)/(ct+index*ci),f=.5*(s*s+q*q);
   vec3 tx=refract(-V,N,1./index),re=reflect(-V,N);
   float d=(p.y+.76)/max(.12,-tx.y);
   vec2 bottom=(p.xz+d*tx.xz)*3.;
   vec2 tile=abs(fract(bottom)-.5);
   float edge=smoothstep(.46,.49,max(tile.x,tile.y));
   float a=fract(sin(dot(floor(bottom),vec2(53.4,16.5)))*111.0);
   float caustic=pow(1.-abs(sin(bottom.x+cos(bottom.y*1.5))*.55+sin(bottom.y-.34*bottom.x)*.45),6.);
   vec3 floorCol=mix(vec3(.12,.45,.48),vec3(.68,.94,.85),a)*(.45+caustic*.65)*(1.-edge*.55);
   vec3 tr=exp(-max(vec3(.04),vec3(1.)-tint)*absorb*d*2.);
   vec3 under=floorCol*tr+.22*tint*(1.-tr);
   vec3 sky=mix(vec3(.94,.97,1.),vec3(.11,.37,.86),max(re.y,0.));
   float flash=pow(max(0.,dot(lightDir,re)),85.);
   vec3 c=mix(under*(.2+lamp*.8),sky,f)+5.*flash*lamp;
   gl_FragColor=vec4(heat>.5?vec3(f):c,1.);
   #include <colorspace_fragment>
  }`,
  })
  const geometry = (n) => new T.PlaneGeometry(3.85, 3.85, n, n).rotateX(-Math.PI / 2)
  const mesh = new T.Mesh(geometry(112), material)
  let reduced = false
  root.add(mesh)
  return {
    touch(ray, first, t) {
      if (!first) return
      const p = ray.ray.intersectPlane(plane, new T.Vector3())
      if (p && Math.max(Math.abs(p.x), Math.abs(p.z)) < 1.93) u.hit.value.set(p.x, t, p.z)
    },
    update({ v, t, light, low }) {
      if (low !== reduced) {
        mesh.geometry.dispose()
        mesh.geometry = geometry(low ? 54 : 112)
        reduced = low
      }
      for (const k of ['wave', 'index', 'absorb', 'flatMode', 'heat', 'ripple'])
        u[k].value = Number(k === 'flatMode' ? v.flat : v[k])
      material.wireframe = v.wire
      u.t.value = t
      u.tint.value.set(v.body)
      u.lamp.value.set(v.lamp).multiplyScalar(v.light)
      u.lightDir.value.copy(light).normalize()
    },
  }
}
