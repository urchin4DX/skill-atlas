import * as T from 'three'
export default (group, overlay = false) => {
  const num = overlay ? 160 : 1800
  const geometry = new T.InstancedBufferGeometry()
  const quad = new T.PlaneGeometry(1, 1)
  geometry.index = quad.index
  geometry.setAttribute('position', quad.attributes.position)
  geometry.setAttribute('uv', quad.attributes.uv)
  const keys = new Float32Array(num)
  for (let i = 0; i < num; i++) keys[i] = i + 1
  geometry.setAttribute('key', new T.InstancedBufferAttribute(keys, 1))
  const u = {
    t: { value: 0 },
    seed: { value: 42 },
    origin: { value: new T.Vector3() },
    color: { value: new T.Color() },
    glow: { value: 1 },
    life: { value: 1 },
    speed: { value: 1 },
    tail: { value: 0 },
    freeze: { value: 0 },
    halo: { value: overlay ? 1 : 0 },
  }
  const mesh = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      uniforms: u,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader: `
  attribute float key;
  uniform float t,seed,life,speed,tail,freeze,halo;
  uniform vec3 origin;
  varying vec2 tex;varying float intensity;
  float rnd(float x){return fract(sin(mod(key*13.7+x+seed*1.6,123.))*1321.95);}
  void main(){
   float a=rnd(3.)*6.283,h=rnd(9.)*2.-1.;
   vec3 velocity=vec3(cos(a)*sqrt(1.-h*h),h,sin(a)*sqrt(1.-h*h))*speed*(.35+.78*rnd(2.));
   velocity.y+=.46;
   float k=fract(t/life+rnd(6.)),age=k*life;
   vec3 loc=origin+age*velocity-vec3(0.,.62*age*age,0.);
   vec3 vel=velocity-vec3(0,1.24*age,0);
   if(halo>.5){loc=normalize(velocity)*(.45+k*1.9);vel=velocity;}
   vec4 pos=modelViewMatrix*vec4(loc,1.);
   vec2 dir=normalize((modelViewMatrix*vec4(vel,0.)).xy+vec2(.001));
   float width=.036+.042*rnd(7.);
   pos.xy+=dir*position.y*(.1+length(vel)*(.073+tail*.28))+vec2(dir.y,-dir.x)*width*position.x;
   tex=uv-.5;intensity=freeze>.5?1.:pow(1.-k,1.5)*(halo>.5?k*4.:1.);
   gl_Position=projectionMatrix*pos;
  }`,
      fragmentShader: `
  varying vec2 tex;varying float intensity;uniform vec3 color;uniform float glow;
  void main(){
   float r=length(tex);
   float a=max(0.,1.-r*2.);
   gl_FragColor=vec4(color+pow(a,12.)*.6,intensity*glow*(1.7*a*a+pow(a,9.)));
   #include <colorspace_fragment>
  }`,
    }),
  )
  mesh.frustumCulled = false
  group.add(mesh)
  let start = 0
  return {
    touch(ray, first, t) {
      if (!first) return
      ray.ray.intersectPlane(new T.Plane(ray.ray.origin.clone().normalize(), 0), u.origin.value)
      u.origin.value.clampLength(0, 1.6)
      start = t
    },
    update({ v, t, low }) {
      geometry.instanceCount = overlay ? num : Math.min(v.count, low ? 550 : num)
      u.t.value = t - start
      u.seed.value = v.seed ?? 42
      u.speed.value = v.speed ?? 1
      u.life.value = v.life ?? 2.4
      u.color.value.set(v.emit)
      u.glow.value = v.glow
      u.tail.value = +!!v.paths
      u.freeze.value = +!!v.freeze
    },
  }
}
