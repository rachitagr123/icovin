import { products } from "./data";

/**
 * An indexed, flexible sheet and an emission field in the same material space.
 * No frame simulation or retained particle positions. Rewinding the timeline
 * puts every piece of film back exactly where it came from.
 */
const material = /* glsl */ `
precision highp float;
uniform float progress;
uniform float seconds;
uniform float aspect;
uniform vec3 tint;
const float PI=3.14159265;
mat2 rotateBy(float a){
    float c=cos(a),s=sin(a);
    return mat2(c,s,-s,c);
}
float sat(float n){return clamp(n,0.,1.);}
float ease(float a,float b){return smoothstep(a,b,progress);}
float powder(vec2 p){
    vec3 t=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    t+=dot(t,t.yzx+33.33);
    return fract((t.x+t.y)*t.z);
}
// Low-frequency contour is shared by both renderers. Small edge details
// are added by the fragment shader, below the size of a single fleck.
float contour(vec2 uv){
    vec2 q=uv-.5;
    q+=.088*vec2(sin(q.y*6.+q.x*2.1),cos(6.*q.x-1.6*q.y));
    float h=.51-.55*q.x-.38*q.y;
    h+=.058*sin(q.y*11.-4.7*q.x+1.4*sin(11.*q.x+2.));
    h+=.036*cos(q.x*18.7+5.*q.y)*sin(q.y*17.2);
    h+=.016*sin(q.y*32.+q.x*19.)*cos(41.*q.x);
    return .535+.194*clamp(h,.04,.99);
}
`;

const projection = /* glsl */ `
attribute vec2 uv;

// The free edge unrolls when the sachet opens. A tiny permanent curl gives
// the rim a distinct reflection when the sheet turns into profile.
vec3 sheet(vec2 st) {
    float lift=ease(.015,.31);
    float flip=ease(.31,.39)-ease(.39,.47);
    float flex=1.-flip*.85;
    vec2 p=(st-.5)*vec2(1.30,1.);
    float crosswise=dot(p,vec2(-.62,.78));
    float curl=max(.0,.48-st.y)*2.1;
    float wave=crosswise*3.25+.26*sin(seconds*.49)+progress*5.5;
    float bend=.085*sin(wave)-.22*p.x*p.x+.21*p.y*p.x;
    float roll=(.055+.24*(1.-lift))*curl*curl*curl;
    vec3 pos=vec3(p.x+.03*p.y,p.y+roll*.31+.081*p.x*p.x,
        (bend+roll)*flex);
    pos.yz=rotateBy(.27*lift+.046*sin(seconds*.58+progress*5.))*pos.yz;
    pos.xz=rotateBy(-.036-.145*lift-1.39*flip+.037*cos(seconds*.43))*pos.xz;
    pos.xy=rotateBy(.01+lift*.17+.095*flip+.042*sin(seconds*.39))*pos.xy;
    return pos;
}
vec2 project(vec3 pos){
    float lift=ease(0.,.28);
    float extent=min(.408,.72*aspect/1.3);
    float scale=mix(min(.19,extent*.74),extent,ease(.085,.44));
    vec2 projected=pos.xy*scale/(1.-pos.z*.31);
    projected.y+=-.072*(1.-lift)+.008*lift*sin(seconds*.83+progress*4.);
    return projected*vec2(2./aspect,2.);
}
`;

const foilVS =
  material +
  projection +
  /* glsl */ `
varying vec3 normal;
varying vec2 coords;
varying vec3 surface;
void main(){
    vec3 pos=sheet(uv);
    surface=pos;
    vec3 s=sheet(uv+vec2(.002,0.))-pos;
    vec3 t=sheet(uv+vec2(0.,.002))-pos;
    normal=normalize(cross(s,t));
    coords=uv;
    gl_Position=vec4(project(pos),-pos.z,1.);
}
`;

const foilFS =
  material +
  /* glsl */ `
varying vec3 normal;
varying vec2 coords;
varying vec3 surface;
float noise2(vec2 p){
    vec2 uv=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(powder(uv),powder(uv+vec2(1.,0.)),f.x),
               mix(powder(uv+vec2(0.,1.)),powder(uv+vec2(1.,1.)),f.x),f.y);
}
float sheen(float v, float width){return exp2(-v*v*width);}
void main(){
    vec2 uv=coords;
    float grain=powder(floor(uv*vec2(1484.,1161.)))-.5;
    float liquid=0., edgeLight=0., thickness=1.;
    if(progress>.48){
        // An advancing solvent softens the surface before the meniscus
        // opens. Broad ripples and narrow capillaries use different scales.
        float distance=(contour(uv)-progress)*5.2;
        float waves=noise2(uv*13.+1.3*sin(uv.yx*8.+progress*16.)+sin(seconds*.67)*.12);
        float ripple=noise2(uv*37.+waves*3.2);
        float wet=distance+.091*(waves-.5)+.039*(ripple-.5);
        if(wet<-.005)discard;
        liquid=1.-smoothstep(.015,.21,wet);
        edgeLight=.63*sheen(wet-.007,16500.)+.15*sheen(wet-.039,1600.);
        thickness=smoothstep(-.005,.009,wet)*(.32+.68*smoothstep(.015,.21,wet));
        thickness+=edgeLight*.79;
    }
    vec2 q=abs(uv-.5)*vec2(1.3,1.)-vec2(.639,.489);
    float edge=.011-length(max(q,vec2(0.)))-min(max(q.x,q.y),0.);
    if(edge<0.)discard;
    vec3 n=normalize(normal);
    vec3 v=normalize(vec3(0.,0.,3.22)-surface);
    float grazing=pow(1.-abs(dot(v,n)),2.);
    float sweep=uv.y-.15-.71*uv.x+.084*sin(4.7*uv.x+seconds*.3)
        +.055*n.x-.18*n.y+.091*sin(progress*12.+seconds*.42);
    float window=sheen(sweep,11.);
    float reflection=sheen(sweep,161.)*(.17+.83*uv.x);
    float hot=sheen(uv.x-.27+.06*sin(seconds*.6),23.)*exp(-uv.y*16.);
    float corner=sheen(uv.y-.87,53.)*exp(-(1.-uv.x)*11.);
    float rim=exp(-350.*edge);
    float bevel=sheen(edge-.003,379000.);
    vec3 honey=mix(vec3(1.,.51,.08),tint,.29);
    vec3 glow=mix(honey,vec3(1.,.84,.58),.52);
    // Backlighting gives the film its colour. Reflections are confined to
    // the curved edge, preserving the transmission through the centre.
    float amber=.22+.29*window+.245*(1.-uv.x)+.16*uv.y+.62*hot+.18*grazing;
    vec3 color=honey*amber+glow*(.24*reflection+.46*corner+.12*hot);
    float edgeValue=.18+.69*hot+.25*corner;
    color+=honey*.18*exp(-68.*edge)+glow*(.51*rim+edgeValue*bevel);
    color+=grain*.051;
    color=mix(color,glow*.62,liquid*.34)+glow*edgeLight;
    float opacity=.415+.134*window+.14*reflection+.18*grazing+.049*grain;
    opacity+=.33*exp(-145.*edge)+.2*bevel+.42*hot+.11*corner;
    opacity=sat(opacity)*sat(thickness);
    color=clamp(color,vec3(0.),vec3(1.));
    gl_FragColor=vec4(color*min(1.,opacity+.15*amber*thickness),opacity);
}
`;

const streams = /* glsl */ `
uniform float active;
uniform vec3 inks[5];
vec3 packColor(float lane) {
    return inks[int(mod(lane+active+5.,5.))];
}
// Parameter u moves along one of five currents. They part above and
// below the caption, then turn down to meet the corresponding packs.
vec2 current(float lane,float u) {
    float t=.19*sin(.51*seconds)+(progress-.823)*3.6;
    float group=lane*.5;
    float x=(2.*u-1.)*1.13;
    float y=.163*sin(3.14*x+group*.93+t)+.13*sin(3.01*x-group*.62+t+.49);
    float upper=step(.5,lane);
    float margin=clamp(aspect*.321,.25,.49);
    float arch=1.-smoothstep(.44,1.19,abs(x));
    y+=group*.098;
    y*=1.-.704*arch;
    y+=arch*margin*mix(-1.,1.,upper)+.07*(lane-upper);
    vec2 start=vec2(x,y);
    // Stagger the descent. The two upper threads sweep away from the
    // centre first. Terminal tangent is vertical on all five lanes.
    float down=ease(.839+.004*lane,.984);
    float reach=lane*.38;
    float extension=1.-u;
    float bend=extension*extension*(.34+.095*group);
    float gather=sin(PI*down);
    vec2 end=vec2(reach-bend+.087*sin(6.9*u)*extension,-1.004+.67*extension);
    vec2 pos=mix(start,end,down);
    pos.x+=gather*upper*.52*sign(lane-1.5)+gather*.074*sin(lane+2.61*u);
    pos.y+=gather*mix(-.14,.095,upper)*sin(PI*u);
    return pos;
}
float quiet(vec2 pos){
    float halfHeight=clamp(.20*aspect,.12,.34);
    vec2 clear=abs(pos)/vec2(.59,halfHeight);
    float radius=length(clear*clear);
    return mix(1.,.088+.912*smoothstep(.72,1.39,radius),ease(.693,.797));
}
`;

const sparksVS =
  material +
  projection +
  streams +
  /* glsl */ `
attribute vec4 seed;
uniform float pixel;
uniform float energy;
varying vec4 ink;
void main(){
    float born=contour(uv)+.005*(seed.w-.5);
    float age=progress-born;
    float visibility=smoothstep(-.012,.011,age);
    if(visibility<.001){
        gl_Position=vec4(-3.,0.,0.,1.);
        gl_PointSize=1.;
        ink=vec4(0.);
        return;
    }
    float lane=floor(seed.x*5.)-2.;
    float u=fract(seed.x*5.);
    float unfold=smoothstep(0.,max(.001,.815-born),age);
    vec2 target=current(lane,u);
    float flow=sin(seed.y*6.28+seconds*.58);
    float drift=(seed.y-.5)*(.019+.72*pow(seed.z,4.));
    float settle=ease(.857,.98);
    float spread=1.-settle*(.54+.46*u);
    target+=vec2(sin(19.*u+flow)*.011+drift*.31,drift+.008*sin(13.*u+flow))*spread;
    vec2 pos=target;
    if(unfold<1.){
        vec2 start=project(sheet(uv));
        float eddy=sin(3.6*uv.x-6.1*uv.y+seconds*.31+progress*12.);
        float sweep=sin(PI*unfold);
        pos=mix(start,target,unfold);
        pos+=sweep*vec2(.22*cos(eddy+uv.y*4.1)/aspect,.29*eddy+.06);
        pos.y+=sin(6.*pos.x+seconds*.36)*(.089*sweep);
    }
    gl_Position=vec4(pos,0.,1.);
    float size=pow(seed.w,6.);
    float shine=.17+.088*flow+.28*size;
    float arrival=1.-settle*(1.-smoothstep(.4,.97,u));
    float flux=quiet(pos)*visibility*arrival*energy*shine*(1.75-.66*unfold);
    flux*=1.-settle*.86;
    gl_PointSize=max(1.25,pixel*(2.17+size*3.23));
    vec3 hue=mix(tint,packColor(lane),ease(.691,.793));
    ink=vec4(hue*flux,flux);
}
`;

// The ivory stage uses matte fragments, lit from above. Each grain follows
// the dissolving edge of the same sheet, then settles towards its label row.
// All coordinates follow scroll progress, so the motion is reversible.
const ivoryVS =
  material +
  projection +
  /* glsl */ `
attribute vec4 seed;
uniform float pixel;
uniform float active;
varying vec4 ink;
void main(){
    float born=contour(uv);
    float age=progress-born;
    float t=smoothstep(0., .91+.075*seed.z-born,age);
    float alpha=smoothstep(-.006,.025,age)*(1.-smoothstep(.56,1.,t));
    if(alpha < .003){
        gl_Position=vec4(-3.,0.,0.,1.);
        gl_PointSize=1.;
        ink=vec4(0.);
        return;
    }
    float number=max(1.,active);
    float slot=floor(seed.x*number)-.5*(number-1.);
    vec2 from=project(sheet(uv));
    vec2 to=vec2(.34+.44*seed.w,slot*.275);
    vec2 p=mix(from,to,t);
    float arc=sin(t*PI);
    float a=t*4.4+uv.x*1.24+uv.y*1.32;
    float radius=.16+seed.z*.23;
    vec2 curl=vec2(.54*sin(a),-cos(a));
    p+=arc*(radius*curl+.38*(seed.yz-.5));
    p.y-=.14*arc*t;
    float grain=seed.w*seed.w;
    float light=.5+.5*cos(17.*t+seed.y*6.28);
    vec3 hue=mix(vec3(.40,.092,.032),vec3(.96,.54,.13),.64*grain+.36*light);
    float opacity=alpha*(.32+.54*seed.z);
    ink=vec4(hue*opacity,opacity);
    gl_Position=vec4(p,0.,1.);
    gl_PointSize=max(1.,pixel*(1.65+grain*4.15)*(.74+.26*light));
}
`;

const sparksFS = /* glsl */ `
precision highp float;
varying vec4 ink;
void main(){
    vec2 p=gl_PointCoord*2.-1.;
    gl_FragColor=ink*exp2(-5.1*dot(p,p));
}
`;

// Thin analytic light catches each current's centre. A soft skirt extends
// away from the core, lit by the same pigment as the suspended particles.
const trailVS =
  material +
  streams +
  /* glsl */ `
attribute vec2 uv;
attribute vec4 seed;
varying vec4 tone;
varying vec2 coords;
void main(){
    float lane=seed.x;
    float u=uv.x;
    vec2 p=current(lane,u);
    vec2 tangent=(current(lane,u+.001)-p)*vec2(aspect,1.);
    tangent/=max(.00001,length(tangent));
    vec2 normal=vec2(tangent.y/aspect,-tangent.x);
    float span=clamp(aspect,.56,1.);
    float width=.044*(.84+.29*sin(u*6.61+lane+seconds*.44))*span;
    float dim=ease(.841,.997);
    width*=1.-dim*.09;
    width*=1.-dim*.21*smoothstep(.63,1.,u);
    vec2 pos=p+normal*uv.y*width;
    float appear=ease(.720+.005*lane,.81);
    float vanish=mix(1.,smoothstep(.27,.93,u),dim);
    float glow=.63+.11*cos(6.1*u+lane+seconds*.51)+.38*dim;
    float alpha=glow*quiet(pos)*appear*vanish;
    tone=vec4(packColor(lane)*alpha,alpha);
    coords=uv;
    gl_Position=vec4(pos,0.,1.);
}
`;

const trailFS = /* glsl */ `
precision highp float;
varying vec4 tone;
varying vec2 coords;
void main(){
    float x=coords.y;
    float core=exp2(-448.*x*x);
    float edge=.28*exp2(-38.*x*x)+.14*exp2(-5.*x*x);
    gl_FragColor=tone*(.64*core+edge);
}
`;
function link(gl: WebGLRenderingContext, vs: string, fs: string) {
  const program = gl.createProgram();
  if (!program) return;
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ] as const) {
    const shader = gl.createShader(kind);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "uv");
  gl.bindAttribLocation(program, 1, "seed");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  return {
    program,
    progress: uniform("progress"),
    seconds: uniform("seconds"),
    aspect: uniform("aspect"),
    tint: uniform("tint"),
    pixel: uniform("pixel"),
    energy: uniform("energy"),
    active: uniform("active"),
  };
}

export function createFilm(canvas: HTMLCanvasElement, ivory = false) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    depth: true,
    stencil: false,
    premultipliedAlpha: true,
  });
  if (!gl) return;
  const film = link(gl, foilVS, foilFS);
  const dust = link(gl, ivory ? ivoryVS : sparksVS, sparksFS);
  const trails = ivory ? undefined : link(gl, trailVS, trailFS);
  if (!film || !dust || (!ivory && !trails)) {
    if (trails) gl.deleteProgram(trails.program);
    if (film) gl.deleteProgram(film.program);
    if (dust) gl.deleteProgram(dust.program);
    return;
  }
  // The canvas and the SVG threads below it must use the same five colours.
  const inks = products.flatMap(({ stream }) => {
    const rgb = parseInt(stream.slice(1), 16);
    return [rgb >> 16, (rgb >> 8) & 255, rgb & 255].map(
      (channel) => channel / 255,
    );
  });
  if (trails)
    for (const { program } of [dust, trails]) {
      gl.useProgram(program);
      gl.uniform3fv(gl.getUniformLocation(program, "inks[0]"), inks);
    }
  const buffers: WebGLBuffer[] = [];
  function upload(
    data: Float32Array | Uint16Array,
    target: number = gl!.ARRAY_BUFFER,
  ) {
    const buf = gl!.createBuffer()!;
    gl!.bindBuffer(target, buf);
    gl!.bufferData(target, data, gl!.STATIC_DRAW);
    buffers.push(buf);
    return buf;
  }
  const cols = 94,
    rows = 72;
  const grid = new Float32Array(2 * (cols + 1) * (rows + 1));
  const indices = new Uint16Array(cols * rows * 6);
  for (let i = 0, j = 0, y = 0; y <= rows; y++) {
    for (let x = 0; x <= cols; x++, i++) {
      grid[2 * i] = x / cols;
      grid[2 * i + 1] = y / rows;
      if (x < cols && y < rows) {
        const k = i + cols + 1;
        indices.set([i, i + 1, k, k, i + 1, k + 1], j);
        j += 6;
      }
    }
  }
  const surface = upload(grid);
  upload(indices, gl.ELEMENT_ARRAY_BUFFER);
  const segments = 188;
  const ribbon = new Float32Array((segments + 1) * 4);
  for (let i = 0; i <= segments; i++) {
    ribbon[4 * i] = ribbon[4 * i + 2] = i / segments;
    ribbon[4 * i + 1] = -1;
    ribbon[4 * i + 3] = 1;
  }
  const current = upload(ribbon);
  const count = ivory ? 9200 : 33000;
  let random = 17;
  const field = new Float32Array(count * 6);
  for (let i = 0; i < field.length; i++) {
    random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
    field[i] = random / 4294967296;
  }
  const motes = upload(field);
  gl.enableVertexAttribArray(0);
  gl.clearColor(0, 0, 0, 0);
  let prior = "",
    r = 0,
    g = 0,
    b = 0;
  return {
    draw(progress: number, seconds: number, color = "#f6aa67", active = 0) {
      const width = canvas.clientWidth,
        height = canvas.clientHeight;
      if (!width || !height || gl.isContextLost()) return;
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        2,
        Math.sqrt(2050000 / (width * height)),
      );
      const w = Math.round(width * ratio),
        h = Math.round(height * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      progress = Math.min(1, Math.max(0, progress));
      if (color !== prior) {
        prior = color;
        const rgb = parseInt(color.replace("#", ""), 16);
        r = ((rgb >> 16) & 255) / 255;
        g = ((rgb >> 8) & 255) / 255;
        b = (rgb & 255) / 255;
      }
      function use(p: NonNullable<typeof film>) {
        gl!.useProgram(p.program);
        gl!.uniform1f(p.progress, progress);
        gl!.uniform1f(p.seconds, seconds);
        gl!.uniform1f(p.aspect, width / height);
        gl!.uniform3f(p.tint, r, g, b);
        gl!.uniform1f(p.active, active);
      }
      if (progress < 0.744) {
        use(film);
        gl.disable(gl.BLEND);
        gl.enable(gl.DEPTH_TEST);
        gl.bindBuffer(gl.ARRAY_BUFFER, surface);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      }
      if (progress > 0.529) {
        const mobile = width < 700;
        use(dust);
        gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(
          gl.ONE,
          ivory ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE,
          gl.ONE,
          gl.ONE_MINUS_SRC_ALPHA,
        );
        gl.bindBuffer(gl.ARRAY_BUFFER, motes);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 8);
        gl.uniform1f(
          dust.pixel,
          ratio *
            (ivory
              ? Math.min(1.4, Math.max(0.73, width / 430))
              : Math.min(1.3, Math.max(0.73, width / 1400))),
        );
        gl.uniform1f(dust.energy, mobile ? 0.8 : 1);
        gl.drawArrays(gl.POINTS, 0, mobile ? count / 2 : count);
        gl.disableVertexAttribArray(1);
        if (trails && progress > 0.725) {
          use(trails);
          gl.bindBuffer(gl.ARRAY_BUFFER, current);
          gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
          for (let lane = -2; lane <= 2; lane++) {
            gl.vertexAttrib4f(1, lane, 0, 0, 0);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 2 * (segments + 1));
          }
        }
      }
    },
    dispose() {
      for (const buffer of buffers) gl.deleteBuffer(buffer);
      gl.deleteProgram(film.program);
      gl.deleteProgram(dust.program);
      if (trails) gl.deleteProgram(trails.program);
      gl.clear(gl.COLOR_BUFFER_BIT);
    },
  };
}
