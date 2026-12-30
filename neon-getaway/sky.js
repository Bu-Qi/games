// Two soft, tileable layers of noise, prepared once instead of evaluating
// multi-octave noise for every sky pixel on a phone.
export function makeSky(T,scene) {
  const create=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
  let seed=63029;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const w=2048,h=512,g=create(w,h);
  const weights=[.39,.255,.16,.095,.06,.04];
  g.globalCompositeOperation='lighter';
  for(let layer=0;layer<weights.length;layer++){
    const n=24*(1<<layer),m=16*(1<<layer),a=create(n,m);
    const pixels=a.createImageData(n,m);
    for(let k=0;k<n*m;k++){
      const i=k*4;
      pixels.data[i]=random()*255;pixels.data[i+1]=random()*255;
      pixels.data[i+2]=random()*255;pixels.data[i+3]=255;
    }
    a.putImageData(pixels,0,0);
    const padded=create(n+2,m);
    padded.drawImage(a.canvas,1,0);padded.drawImage(a.canvas,1-n,0);padded.drawImage(a.canvas,n+1,0);
    g.globalAlpha=weights[layer];g.drawImage(padded.canvas,-w/n,0,w+2*w/n,h);
  }
  const tex=new T.CanvasTexture(g.canvas);
  tex.wrapS=T.RepeatWrapping;tex.minFilter=T.LinearMipMapLinearFilter;
  const material=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{clouds:{value:tex},clock:{value:0}},
    vertexShader:`varying vec3 dir;
    void main() {
      dir=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w;
    }`,
    fragmentShader:`
    varying vec3 dir;
    uniform sampler2D clouds;
    uniform float clock;
    void main(){
      vec3 n=normalize(dir),sun=normalize(vec3(.23,.135,-1.));
      float y=n.y, d=distance(n,sun);
      float facing=clamp(.5+.5*dot(n,sun),0.,1.);
      float heat=facing*facing*facing;
      vec3 low=mix(vec3(.825,.491,.73),vec3(1.,.606,.345),heat);
      vec3 horizon=vec3(.898,.576,.667);
      vec3 mid=mix(vec3(.357,.293,.619),vec3(.873,.281,.536),heat);
      vec3 sky=mix(horizon,low,smoothstep(-.024,.055,y));
      sky=mix(sky,mid,smoothstep(.045,.305,y));
      sky=mix(sky,vec3(.167,.253,.535),smoothstep(.235,.58,y));
      sky=mix(sky,vec3(.026,.185,.274),smoothstep(.53,.99,y));
      float u=atan(n.x,-n.z)*.159154943+.5;
      float v=pow(max(y,.0),.67);
      vec2 uv=vec2(u+clock*.000086,v*.85+.068);
      vec3 first=texture2D(clouds,uv).rgb;
      vec2 bend=vec2(first.y*.025,first.b*.083);
      vec3 forms=texture2D(clouds,uv+bend-vec2(.01,.04)).rgb;
      float N=.42*first.r+.58*forms.r;
      float warm=exp(-d*2.6);
      float envelope=smoothstep(.008,.077,y)*(1.-smoothstep(.46,.84,y));
      float mask=(smoothstep(.524,.618,N)*.74+smoothstep(.632,.736,N)*.24)*envelope;
      vec3 top=mix(vec3(.465,.245,.603),vec3(.99,.42,.499),heat);
      vec3 under=mix(vec3(1.,.442,.53),vec3(1.,.822,.491),heat);
      vec3 puff=mix(under,top,smoothstep(.555,.697,N));
      puff=mix(puff,vec3(.465,.309,.563),smoothstep(.25,.63,y)*.82);
      sky=mix(sky,puff,mask);
      vec3 wisps=texture2D(clouds,vec2(u+clock*.000134,-.02+.85*y+first.g*.04)).rgb;
      float thread=smoothstep(.547,.748,.53*wisps.b+.47*forms.g);
      sky=mix(sky,vec3(1.,.68,.598),thread*.54*envelope);
      sky+=vec3(.32,.277,.07)*warm*warm+vec3(1.,.41,.16)*exp(-d*16.);
      vec3 disc=mix(vec3(1.,.697,.421),vec3(1.,1.,.857),smoothstep(.058,.18,y));
      sky=mix(sky,disc,1.-smoothstep(.066,.0674,d));
      gl_FragColor=vec4(sky,1.);
    }`
  });
  const sky=new T.Mesh(new T.SphereGeometry(520,32,20),material);
  sky.frustumCulled=false;sky.renderOrder=999;scene.add(sky);
  return function updateSky(timeSeconds,camera){
    sky.position.copy(camera.position);
    material.uniforms.clock.value=timeSeconds;
  };
}
