/**
 * A pressure-formed sachet and two layers of its torn seal.
 * The canvas extends by 20% on every side to give the loose foil room to curl.
 * Coordinates on the package match the supplied portrait artwork (4 by 5).
 * Geometry is a function of the scroll position so the tear can be rewound.
 */
const vertex = /* glsl */ `
precision highp float;
attribute vec4 paper; // uv, part (0 interior, 1 face, 2 cap), original cut height
attribute vec3 embossed; // height and two local slopes, in pack width units
uniform vec2 lean;
uniform float tear;


varying vec2 st;
varying vec3 normal;
varying vec3 position;
varying vec3 edge;
varying float part;

float bell(float a) {return exp2(-a*a);}
float openAt(float x) {
    float tip = 1.13 * smoothstep(.04,.73,tear) - .045;
    return max(0.,tip-x);
}
vec3 foil(vec2 uv,float kind) {
    float x=uv.x;
    float y=uv.y;
    float z=embossed.x+dot(uv-paper.xy,embossed.yz);
    vec3 p=vec3(x-.5,(y-.5)*1.25,z);
    if(tear<.04 || y>.34)return p;
    float d=openAt(x);
    float freed=smoothstep(0.,.09,d);
    float release=smoothstep(.70,1.,tear);
    float spring=freed*sin(53.*d-3.*tear)*exp2(-5.*d);
    float shape=sin(3.14159*clamp((x-.042)/.916,0.,1.));
    float mouth=shape*freed;
    if(kind<.5){
       // Bow the back laminate upward and away from the camera.
       p.y-=.020*mouth;
       p.z=-.018-.011*mouth;
    } else if (kind<1.5) {
       float tension=bell((y-paper.w)*12.);
       p.y+=tension*(.012*mouth+.0023*spring);
       p.z+=tension*(.013*mouth+.0035*spring);
       p.x-=.004*tension*mouth;
    } else if(d>0.){
       // Unwrap the end of the crimp along an arc. Material length is
       // preserved as the end rolls back and shows its unprinted lining.
       float reach=.258*smoothstep(.0,.49,tear);
       float radius=.077;
       float lengthRolled=max(0.,reach-x);
       float arc=lengthRolled/radius;
       float spin=.34*sin(8.7*d)+release*.88+.13*spring;
       float across=(y-.5*paper.w)*1.25;
       p.x+=.018*d + lengthRolled-radius*sin(arc)+release*.124;
       p.y+=across*(cos(spin)-1.)-.148*(1.-exp2(-2.47*d));
       p.y+=.0037*spring+.011*sin(11.*d)*freed-.125*release*(.06+x);
       p.y-=.015*(1.-cos(arc));
       p.z+=radius*(1.-cos(arc))+across*sin(spin)+.073*d;
    }
    return p;
}

void main(){
    st=paper.xy;
    part=paper.z;
    position=foil(st,part);
    vec3 tangent=foil(st+vec2(.001,0.),part)-foil(st-vec2(.001,0.),part);
    vec3 bitangent=foil(st+vec2(0.,.001),part)-foil(st-vec2(0.,.001),part);
    normal=normalize(cross(tangent,bitangent));
    edge=vec3(abs(st.y-paper.w), smoothstep(.0,.066,openAt(st.x)),
              1.-smoothstep(.745,.965,tear));
    // Parent applies the camera transform. Only correct the projection
    // of portions that have risen above the image plane.
    vec2 xy=position.xy;
    xy+=position.z*(vec2(lean.y,-lean.x)+xy*.28);
    gl_Position=vec4(xy*vec2(2./1.4,-2./1.75),-position.z,1.);
}
`;

const fragment = /* glsl */ `
precision highp float;
uniform sampler2D ink;
uniform vec2 lean;
uniform vec2 texel;
uniform float seconds;
varying vec2 st;
varying vec3 normal;
varying vec3 position;
varying vec3 edge;
varying float part;

float bell(float v){return exp2(-v*v);}
float value(vec3 c){return dot(c,vec3(.31,.56,.13));}

void main(){
    float torn=edge.y;
    float lip=1.-smoothstep(.0002,.0028,edge.x);
    vec3 lining=vec3(.96,.83,.66);
    if(part<.5){
        // Sliver of reflected light, then the occluded inside of the pack.
        // Keep the lining inside the actual foil when the art has clear margins.
        if(torn<.01 || texture2D(ink,st).a<.5)discard;
        float reflection=.54*lip+.115*exp2(-edge.x*230.);
        vec3 c=vec3(.033,.014,.018)+lining*reflection;
        gl_FragColor=vec4(c*torn,torn);
        return;
    }

    vec4 label=texture2D(ink,st);
    float alpha=label.a*(part>1.5 ? edge.z : 1.);
    if(alpha<.012)discard;
    vec3 pigment=label.rgb;
    float lum=value(pigment);
    // Shallow screened relief follows the folds and stamped metal in the art.
    vec2 slope=vec2(value(texture2D(ink,st+vec2(texel.x,0.)).rgb)-lum,
                    value(texture2D(ink,st+vec2(0.,texel.y)).rgb)-lum);
    float band = 1.-smoothstep(.052,.058,min(st.y,1.-st.y));
    float seam = min(st.x,1.-st.x);
    float crimp = 1.-smoothstep(.137,.149,seam);
    vec2 emboss=.12*vec2(band*sin(st.x*644.),crimp*cos(st.y*833.));
    // Narrow pressure lines relax towards the printed centre of the sachet.
    float pleat = bell(20.*(seam-.163));
    float wave = st.y*93. + 8.*sin(11.*st.y) + seam*29.;
    vec2 buckle = pleat*vec2(.043*sin(wave),.066*cos(wave));
    vec3 n=normalize(normal-vec3(slope*.26+emboss+buckle,0.));
    vec3 view=normalize(vec3(vec2(-lean.y,lean.x)-position.xy*.32,1.));
    float facing=dot(n,view);
    if(facing<0.) n=-n;
    vec3 r=reflect(-view,n);
    float stamp=smoothstep(.32,.7,lum)*smoothstep(.035,.22,pigment.r-pigment.b);
    vec3 metal=mix(vec3(.99,.95,.91),vec3(1.,.84,.58),stamp);

    // A large moving softbox and a thin counter-light reflected by the foil.
    float pan=.50*sin(.62*seconds-.86);
    float line=r.x+.28*r.y-pan+.056*cos(position.y*10.1);
    float strip=bell((line-.05)*15.)+.16*bell((line+.044)*52.);
    float key=bell(line*4.7);
    float rim=bell(13.*(r.y-.29*r.x+.46));
    float sweep=bell(5.5*(r.x-.16*r.y-pan+.11));
    float grazing=pow(1.-min(1.,abs(facing)),2.);
    float metallic=.87*stamp+.35*lum;
    vec3 light=metal*((.018+.050*metallic)*strip+
                      (.012+.044*metallic)*key+.038*rim+.115*grazing+
                      (.016+.038*metallic)*sweep);
    light+=metal*(.12*bell(line*37.)*(pleat+.45*band)+.06*rim*crimp);
    vec3 colour=pigment*(.977+.058*key+.12*rim+.043*r.y)+light;
    if(part>1.5 && facing<0.){
        float bright=.22+.64*bell(2.3*(r.x-r.y+.2))+.19*key+.18*grazing+.16*lum;
        colour=lining*bright+lum*.085;
    }
    float fold=bell((edge.x-.003)*285.);
    colour*=1.-.41*torn*fold;
    colour=mix(colour,lining,torn*lip*.85);
    gl_FragColor=vec4(colour*alpha,alpha);
}
`;

// Bake pressure and seam geometry once. Only the unfolding area needs to
// recalculate curvature while scrolling. The rest is lit in place.
function pillow(x: number, y: number) {
  const { min, max, sin, cos, sqrt } = Math;
  const dx = min(x, 1 - x),
    dy = min(y * 0.81, 1 - y);
  const rim = min(dx - 0.118, dy - 0.047);
  const air = smooth(-0.005, 0.12, rim);
  const crown = sqrt(max(0, 16 * x * (1 - x) * y * (1 - y)));
  const tuck = bell((rim - 0.009) * 23);
  const crease =
    sin(y * 67 + sin(x * 6.1) * 2.7) * bell(11 * (dx - 0.125)) +
    0.45 * sin(x * 54 + 3.4 * cos(y * 5.2)) * bell(14 * (dy - 0.1));
  const bend = 0.0019 * sin(17 * x + y * 7) * sin(10.5 * y - 2.6 * x);
  const height =
    0.044 * crown * (0.38 + 0.62 * air) + bend + 0.0042 * crease - 0.004 * tuck;
  return (
    height * smooth(-0.03, 0.038, rim) +
    0.0011 * bell(260 * rim) -
    0.0008 * bell(235 * (rim + 0.007))
  );
}
function bell(n: number) {
  return Math.exp(-Math.LN2 * n * n);
}
function smooth(a: number, b: number, n: number) {
  const x = Math.max(0, Math.min(1, (n - a) / (b - a)));
  return x * x * (3 - 2 * x);
}
function makeSachet() {
  const vertices: number[] = [],
    triangles: number[] = [];
  const columns = 160;
  const cut = Array.from(
    { length: columns + 1 },
    (_, x) =>
      0.094 + // Tear notch on the artwork. Keep the CSS clip aligned.
      Math.sin(1.57 * x) * 0.0009 +
      Math.sin(0.31 * x) * 0.0014 +
      Math.sin(8.7 * x + 0.74 * Math.cos(3.11 * x)) * 0.00115,
  );
  function sheet(kind: number, rows: number) {
    const start = vertices.length / 7;
    for (let row = 0; row <= rows; row++) {
      const amount = row / rows;
      for (let col = 0; col <= columns; col++) {
        const x = col / columns;
        const seam = cut[col];
        // The two halves share identical boundary vertices along the tear.
        const y =
          kind === 0
            ? seam + amount * 0.046
            : kind === 1
              ? seam + (0.991 - seam) * amount
              : 0.012 + amount * (seam - 0.012);
        const du = (pillow(x + 0.001, y) - pillow(x - 0.001, y)) / 0.002;
        const dv = (pillow(x, y + 0.001) - pillow(x, y - 0.001)) / 0.002;
        vertices.push(x, y, kind, seam, pillow(x, y), du, dv);
        if (col === columns || row === rows) continue;
        if (kind === 0 && (x < 0.045 || x > 0.95)) continue;
        const a = start + col + row * (columns + 1),
          b = a + columns + 1;
        triangles.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  sheet(0, 2);
  const firstBody = triangles.length;
  sheet(1, 90);
  sheet(2, 15);
  return {
    positions: new Float32Array(vertices),
    indices: new Uint16Array(triangles),
    firstBody,
  };
}

let geometry: ReturnType<typeof makeSachet> | undefined;
export function createFoil(canvas: HTMLCanvasElement) {
  const attrs: WebGLContextAttributes = {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    depth: true,
    stencil: false,
  };
  const gl2: WebGL2RenderingContext | null = canvas.getContext("webgl2", attrs);
  const gl: WebGLRenderingContext | null =
    gl2 ?? canvas.getContext("webgl", attrs);
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [stage, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(stage);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "paper");
  gl.bindAttribLocation(program, 1, "embossed");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  const texture = gl.createTexture(),
    mesh = gl.createBuffer(),
    faces = gl.createBuffer();
  function dispose() {
    gl!.deleteBuffer(mesh);
    gl!.deleteBuffer(faces);
    gl!.deleteTexture(texture);
    gl!.deleteProgram(program);
  }
  if (!texture || !mesh || !faces) {
    dispose();
    return;
  }
  const { positions, indices, firstBody } = (geometry ??= makeSachet());
  const count = indices.length;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
  gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 28, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 16);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, faces);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const lean = uniform("lean"),
    texel = uniform("texel"),
    progress = uniform("tear"),
    time = uniform("seconds");
  gl.uniform1i(uniform("ink"), 0);
  let uploaded = "";
  return {
    draw(
      image: HTMLImageElement,
      tear: number,
      timeSeconds: number,
      tiltX: number,
      tiltY: number,
    ) {
      if (!image.complete || !image.naturalWidth || gl.isContextLost()) return;
      const url = image.currentSrc || image.src;
      if (uploaded !== url) {
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          image,
        );
        if (gl2) gl.generateMipmap(gl.TEXTURE_2D);
        gl.uniform2f(texel, 1 / image.naturalWidth, 1 / image.naturalHeight);
        uploaded = url;
      }
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(
        Math.max(1.25, window.devicePixelRatio || 1),
        2,
        Math.sqrt(1390000 / (w * h)),
      );
      const width = Math.round(w * ratio),
        height = Math.round(h * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const rad = Math.PI / 180;
      gl.uniform2f(lean, tiltX * rad, tiltY * rad);
      gl.uniform1f(progress, tear);
      gl.uniform1f(time, timeSeconds);
      const start = tear > 0 ? 0 : firstBody;
      gl.drawElements(
        gl.TRIANGLES,
        count - start,
        gl.UNSIGNED_SHORT,
        start * 2,
      );
    },
    dispose,
  };
}
