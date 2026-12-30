(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,30654,a=>{"use strict";let b,c=`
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
`,d=`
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
`;function e(a,b){let{min:c,max:d,sin:e,cos:h,sqrt:i}=Math,j=c(a,1-a),k=c(.81*b,1-b),l=c(j-.118,k-.047),m=g(-.005,.12,l),n=i(d(0,16*a*(1-a)*b*(1-b))),o=f((l-.009)*23),p=e(67*b+2.7*e(6.1*a))*f(11*(j-.125))+.45*e(54*a+3.4*h(5.2*b))*f(14*(k-.1));return(.044*n*(.38+.62*m)+.0019*e(17*a+7*b)*e(10.5*b-2.6*a)+.0042*p-.004*o)*g(-.03,.038,l)+.0011*f(260*l)-8e-4*f(235*(l+.007))}function f(a){return Math.exp(-Math.LN2*a*a)}function g(a,b,c){let d=Math.max(0,Math.min(1,(c-a)/(b-a)));return d*d*(3-2*d)}a.s(["createFoil",0,function(a){let f={alpha:!0,antialias:!0,premultipliedAlpha:!0,depth:!0,stencil:!1},g=a.getContext("webgl2",f),h=g??a.getContext("webgl",f);if(!h)return;let i=h.createProgram();if(!i)return;for(let[a,b]of[[h.VERTEX_SHADER,c],[h.FRAGMENT_SHADER,d]]){let c=h.createShader(a);if(!c)return void h.deleteProgram(i);h.shaderSource(c,b),h.compileShader(c),h.attachShader(i,c),h.deleteShader(c)}if(h.bindAttribLocation(i,0,"paper"),h.bindAttribLocation(i,1,"embossed"),h.linkProgram(i),!h.getProgramParameter(i,h.LINK_STATUS))return void h.deleteProgram(i);let j=h.createTexture(),k=h.createBuffer(),l=h.createBuffer();function m(){h.deleteBuffer(k),h.deleteBuffer(l),h.deleteTexture(j),h.deleteProgram(i)}if(!j||!k||!l)return void m();let{positions:n,indices:o,firstBody:p}=b??=function(){let a=[],b=[],c=Array.from({length:161},(a,b)=>.094+9e-4*Math.sin(1.57*b)+.0014*Math.sin(.31*b)+.00115*Math.sin(8.7*b+.74*Math.cos(3.11*b)));function d(d,f){let g=a.length/7;for(let h=0;h<=f;h++){let i=h/f;for(let j=0;j<=160;j++){let k=j/160,l=c[j],m=0===d?l+.046*i:1===d?l+(.991-l)*i:.012+i*(l-.012),n=(e(k+.001,m)-e(k-.001,m))/.002,o=(e(k,m+.001)-e(k,m-.001))/.002;if(a.push(k,m,d,l,e(k,m),n,o),160===j||h===f||0===d&&(k<.045||k>.95))continue;let p=g+j+161*h,q=p+160+1;b.push(p,q,p+1,q,q+1,p+1)}}}d(0,2);let f=b.length;return d(1,90),d(2,15),{positions:new Float32Array(a),indices:new Uint16Array(b),firstBody:f}}(),q=o.length;h.useProgram(i),h.bindBuffer(h.ARRAY_BUFFER,k),h.bufferData(h.ARRAY_BUFFER,n,h.STATIC_DRAW),h.enableVertexAttribArray(0),h.vertexAttribPointer(0,4,h.FLOAT,!1,28,0),h.enableVertexAttribArray(1),h.vertexAttribPointer(1,3,h.FLOAT,!1,28,16),h.bindBuffer(h.ELEMENT_ARRAY_BUFFER,l),h.bufferData(h.ELEMENT_ARRAY_BUFFER,o,h.STATIC_DRAW),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,j),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,g?h.LINEAR_MIPMAP_LINEAR:h.LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MAG_FILTER,h.LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,h.CLAMP_TO_EDGE),h.enable(h.DEPTH_TEST),h.enable(h.BLEND),h.blendFunc(h.ONE,h.ONE_MINUS_SRC_ALPHA),h.clearColor(0,0,0,0);let r=h.getUniformLocation(i,"lean"),s=h.getUniformLocation(i,"texel"),t=h.getUniformLocation(i,"tear"),u=h.getUniformLocation(i,"seconds");h.uniform1i(h.getUniformLocation(i,"ink"),0);let v="";return{draw(b,c,d,e,f){if(!b.complete||!b.naturalWidth||h.isContextLost())return;let i=b.currentSrc||b.src;v!==i&&(h.texImage2D(h.TEXTURE_2D,0,h.RGBA,h.RGBA,h.UNSIGNED_BYTE,b),g&&h.generateMipmap(h.TEXTURE_2D),h.uniform2f(s,1/b.naturalWidth,1/b.naturalHeight),v=i);let j=a.clientWidth,k=a.clientHeight;if(!j||!k)return;let l=Math.min(Math.max(1.25,window.devicePixelRatio||1),2,Math.sqrt(139e4/(j*k))),m=Math.round(j*l),n=Math.round(k*l);(a.width!==m||a.height!==n)&&(a.width=m,a.height=n),h.viewport(0,0,m,n),h.clear(h.COLOR_BUFFER_BIT|h.DEPTH_BUFFER_BIT);let o=Math.PI/180;h.uniform2f(r,e*o,f*o),h.uniform1f(t,c),h.uniform1f(u,d);let w=c>0?0:p;h.drawElements(h.TRIANGLES,q-w,h.UNSIGNED_SHORT,2*w)},dispose:m}}])}]);