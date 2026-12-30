(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,13779,a=>{"use strict";var b=a.i(32039);let c=`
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
`,d=`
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
`,e=c+d+`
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
`,f=c+`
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
`,g=`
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
`,h=c+d+g+`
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
`,i=c+d+`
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
`,j=`
precision highp float;
varying vec4 ink;
void main(){
    vec2 p=gl_PointCoord*2.-1.;
    gl_FragColor=ink*exp2(-5.1*dot(p,p));
}
`,k=c+g+`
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
`,l=`
precision highp float;
varying vec4 tone;
varying vec2 coords;
void main(){
    float x=coords.y;
    float core=exp2(-448.*x*x);
    float edge=.28*exp2(-38.*x*x)+.14*exp2(-5.*x*x);
    gl_FragColor=tone*(.64*core+edge);
}
`;function m(a,b,c){let d=a.createProgram();if(d){for(let[e,f]of[[a.VERTEX_SHADER,b],[a.FRAGMENT_SHADER,c]]){let b=a.createShader(e);if(!b)return void a.deleteProgram(d);a.shaderSource(b,f),a.compileShader(b),a.attachShader(d,b),a.deleteShader(b)}return(a.bindAttribLocation(d,0,"uv"),a.bindAttribLocation(d,1,"seed"),a.linkProgram(d),a.getProgramParameter(d,a.LINK_STATUS))?{program:d,progress:a.getUniformLocation(d,"progress"),seconds:a.getUniformLocation(d,"seconds"),aspect:a.getUniformLocation(d,"aspect"),tint:a.getUniformLocation(d,"tint"),pixel:a.getUniformLocation(d,"pixel"),energy:a.getUniformLocation(d,"energy"),active:a.getUniformLocation(d,"active")}:void a.deleteProgram(d)}}a.s(["createFilm",0,function(a,c=!1){let d=a.getContext("webgl",{alpha:!0,antialias:!0,depth:!0,stencil:!1,premultipliedAlpha:!0});if(!d)return;let g=m(d,e,f),n=m(d,c?i:h,j),o=c?void 0:m(d,k,l);if(!g||!n||!c&&!o){o&&d.deleteProgram(o.program),g&&d.deleteProgram(g.program),n&&d.deleteProgram(n.program);return}let p=b.y.flatMap(({stream:a})=>{let b=parseInt(a.slice(1),16);return[b>>16,b>>8&255,255&b].map(a=>a/255)});if(o)for(let{program:a}of[n,o])d.useProgram(a),d.uniform3fv(d.getUniformLocation(a,"inks[0]"),p);let q=[];function r(a,b=d.ARRAY_BUFFER){let c=d.createBuffer();return d.bindBuffer(b,c),d.bufferData(b,a,d.STATIC_DRAW),q.push(c),c}let s=new Float32Array(13870),t=new Uint16Array(40608);for(let a=0,b=0,c=0;c<=72;c++)for(let d=0;d<=94;d++,a++)if(s[2*a]=d/94,s[2*a+1]=c/72,d<94&&c<72){let c=a+94+1;t.set([a,a+1,c,c,a+1,c+1],b),b+=6}let u=r(s);r(t,d.ELEMENT_ARRAY_BUFFER);let v=new Float32Array(756);for(let a=0;a<=188;a++)v[4*a]=v[4*a+2]=a/188,v[4*a+1]=-1,v[4*a+3]=1;let w=r(v),x=c?9200:33e3,y=17,z=new Float32Array(6*x);for(let a=0;a<z.length;a++)y=Math.imul(y,1664525)+0x3c6ef35f>>>0,z[a]=y/0x100000000;let A=r(z);d.enableVertexAttribArray(0),d.clearColor(0,0,0,0);let B="",C=0,D=0,E=0;return{draw(b,e,f="#f6aa67",h=0){let i=a.clientWidth,j=a.clientHeight;if(!i||!j||d.isContextLost())return;let k=Math.min(window.devicePixelRatio||1,2,Math.sqrt(205e4/(i*j))),l=Math.round(i*k),m=Math.round(j*k);if((a.width!==l||a.height!==m)&&(a.width=l,a.height=m),d.viewport(0,0,l,m),d.clear(d.COLOR_BUFFER_BIT|d.DEPTH_BUFFER_BIT),b=Math.min(1,Math.max(0,b)),f!==B){B=f;let a=parseInt(f.replace("#",""),16);C=(a>>16&255)/255,D=(a>>8&255)/255,E=(255&a)/255}function p(a){d.useProgram(a.program),d.uniform1f(a.progress,b),d.uniform1f(a.seconds,e),d.uniform1f(a.aspect,i/j),d.uniform3f(a.tint,C,D,E),d.uniform1f(a.active,h)}if(b<.744&&(p(g),d.disable(d.BLEND),d.enable(d.DEPTH_TEST),d.bindBuffer(d.ARRAY_BUFFER,u),d.vertexAttribPointer(0,2,d.FLOAT,!1,0,0),d.drawElements(d.TRIANGLES,t.length,d.UNSIGNED_SHORT,0)),b>.529){let a=i<700;if(p(n),d.disable(d.DEPTH_TEST),d.enable(d.BLEND),d.blendFuncSeparate(d.ONE,c?d.ONE_MINUS_SRC_ALPHA:d.ONE,d.ONE,d.ONE_MINUS_SRC_ALPHA),d.bindBuffer(d.ARRAY_BUFFER,A),d.vertexAttribPointer(0,2,d.FLOAT,!1,24,0),d.enableVertexAttribArray(1),d.vertexAttribPointer(1,4,d.FLOAT,!1,24,8),d.uniform1f(n.pixel,k*(c?Math.min(1.4,Math.max(.73,i/430)):Math.min(1.3,Math.max(.73,i/1400)))),d.uniform1f(n.energy,a?.8:1),d.drawArrays(d.POINTS,0,a?x/2:x),d.disableVertexAttribArray(1),o&&b>.725){p(o),d.bindBuffer(d.ARRAY_BUFFER,w),d.vertexAttribPointer(0,2,d.FLOAT,!1,0,0);for(let a=-2;a<=2;a++)d.vertexAttrib4f(1,a,0,0,0),d.drawArrays(d.TRIANGLE_STRIP,0,378)}}},dispose(){for(let a of q)d.deleteBuffer(a);d.deleteProgram(g.program),d.deleteProgram(n.program),o&&d.deleteProgram(o.program),d.clear(d.COLOR_BUFFER_BIT)}}}])}]);