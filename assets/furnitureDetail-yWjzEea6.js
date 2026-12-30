import{n as e,r as t}from"./furnitureatlas-BnqPL2sn.js";var n=1024;n/256;var r=[`linen`,`velvet`,`pile`,`leather`,`veneer`,`brushed`,`stone`,`neutral`],i=r.length,a=e=>r.indexOf(e),o=Object.freeze({linen:{periodIn:3,ampIn:.015,rough:.14,cavity:.85,nap:.35},velvet:{periodIn:3,ampIn:.01,rough:.1,cavity:.55,nap:1},pile:{periodIn:6,ampIn:.05,rough:.2,cavity:1,nap:.85},leather:{periodIn:6,ampIn:.011,rough:.3,cavity:.9,nap:0},veneer:{periodIn:8,ampIn:.006,rough:.22,cavity:.8,nap:0},brushed:{periodIn:4,ampIn:.009,rough:.18,cavity:.2,nap:0},stone:{periodIn:8,ampIn:.002,rough:.12,cavity:.4,nap:0},neutral:{periodIn:8,ampIn:0,rough:0,cavity:0,nap:0}}),s=Object.freeze({linen:`linen`,cream:`linen`,greige:`linen`,mottle:`linen`,mottleGreige:`linen`,charcoal:`velvet`,green:`velvet`,rust:`velvet`,ochre:`velvet`,sage:`velvet`,denim:`velvet`,soil:`neutral`,paper:`neutral`,rugA:`pile`,rugB:`pile`,rugC:`pile`,leather:`leather`,ceramic:`stone`,terracotta:`stone`,concrete:`stone`,glaze:`stone`,marble:`stone`,walnutSolid:`veneer`,oakSolid:`veneer`,walnut:`veneer`,oak:`veneer`,brass:`brushed`,black:`brushed`,nickel:`brushed`,leaf:`neutral`,artSunset:`neutral`,artDisc:`neutral`,artBars:`neutral`,artWaves:`neutral`});function c(e,t,n){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435761);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),r^=r>>>16,(r>>>0)/4294967296}var l=e=>e-Math.floor(e),u=(e,t)=>(e%t+t)%t,d=e=>e<0?0:e>1?1:e,f=(e,t,n)=>{let r=d((n-e)/(t-e));return r*r*(3-2*r)};function p(e,t,n,r,i){let a=l(e)*n,o=l(t)*r,s=Math.floor(a),u=Math.floor(o),d=a-s,f=o-u,p=d*d*(3-2*d),m=f*f*(3-2*f),h=(s+1)%n,g=(u+1)%r,_=c(s,u,i),v=c(h,u,i),y=c(s,g,i),b=c(h,g,i),x=_+(v-_)*p;return x+(y+(b-y)*p-x)*m}function m(e,t,n,r,i,a){let o=0,s=.5,c=0,l=n,u=r;for(let n=0;n<a;n+=1)o+=s*p(e,t,l,u,i+n*17),c+=s,s*=.5,l*=2,u*=2;return o/c}function h(e,t,n,r){let i=l(t)*n,a=Math.floor(i),o=i-a,s=o*o*(3-2*o),u=c(e,a,r);return u+(c(e,(a+1)%n,r)-u)*s}var g=new Float64Array(3);function _(e,t,n,r,i){let a=l(e)*n,o=l(t)*n,s=Math.floor(a),d=Math.floor(o),f=9,p=9,m=0;for(let e=-1;e<=1;e+=1)for(let t=-1;t<=1;t+=1){let l=s+t,h=d+e,g=u(l,n),_=u(h,n),v=l+.5+(c(g,_,r)-.5)*i,y=h+.5+(c(g,_,r+5)-.5)*i,b=Math.hypot(v-a,y-o);b<f?(p=f,f=b,m=c(g,_,r+11)):b<p&&(p=b)}g[0]=f,g[1]=p,g[2]=m}var v={linen:(e,t,n)=>{let r=l(e)*40,i=l(t)*40,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,u=!(a+o&1),f=Math.sin(Math.PI*s)*(.84+.16*Math.cos(Math.PI*c)),m=Math.sin(Math.PI*c)*(.84+.16*Math.cos(Math.PI*s)),g=.78+.44*h(a,t,8,101),_=.78+.44*h(o,e,8,202),v=u?f*g:m*_,y=p(e,t,120,120,303)-.5,b=d(.14+.72*d(v)**.8+.1*y);n[0]=b,n[1]=d(.5+.45*(.5-b)+.15*y),n[2]=d(.58+.42*b**.7),n[3]=.3+.2*y},velvet:(e,t,n)=>{let r=p(e,t,150,150,401)-.5,i=p(e,t,40,90,402)-.5,a=m(e,t,5,5,403,3);n[0]=d(.5+.3*r+.2*i+.28*(a-.5)),n[1]=d(.5+.18*r-.3*(a-.5)),n[2]=d(.82+.18*(r+.5)-.1*Math.max(0,.5-a)),n[3]=d(.3+.8*a+.15*r)},pile:(e,t,n)=>{_(e,t,40,501,.95);let r=g[0],i=g[2],a=d(1-r/.82)**.8,o=i>.5?f(.16,0,Math.abs(r-.36))*.55:0,s=p(e,t,160,160,502)-.5,c=d(.12+.62*a+.3*o+.12*s);n[0]=c,n[1]=d(.5+.26*(.5-c)+.1*s),n[2]=d(.4+.6*d(a+.5*o)**.55),n[3]=d(.55+.4*a)},leather:(e,t,n)=>{_(e,t,44,601,.8);let r=f(0,.5,g[1]-g[0]),i=r**.6;_(e,t,110,603,.9);let a=+(g[2]>.55)*f(.22,.05,g[0]),o=f(.88,.99,1-Math.abs(2*m(e,t,5,5,605,3)-1)),s=p(e,t,140,140,607)-.5;n[0]=d(.2+.62*i-.3*a-.2*o+.08*s),n[1]=d(.5+.26*(1-r)+.12*a+.1*o-.08*i),n[2]=d(.58+.42*r-.2*a-.12*o),n[3]=0},veneer:(e,t,n)=>{let r=l(e)*36,i=l(t)*150,a=Math.floor(r),o=Math.floor(i),s=0;for(let e=-1;e<=1;e+=1)for(let t=-1;t<=1;t+=1){let n=a+t,l=o+e,f=u(n,36),p=u(l,150);if(c(f,p,701)>.3)continue;let m=n+.5+(c(f,p,703)-.5)*.8,h=l+.5+(c(f,p,705)-.5)*.8,g=(r-m)/(.45+.55*c(f,p,707)),_=(i-h)/.5;s=Math.max(s,d(1-(g*g+_*_)))}let f=p(e,t,3,150,709)-.5,h=m(e,t,3,24,711,3)-.5;n[0]=d(.58+.24*f+.16*h-.42*s),n[1]=d(.5+.38*s+.06*f),n[2]=d(1-.5*s-.06*Math.max(0,-f)),n[3]=0},brushed:(e,t,n)=>{let r=p(e,t,3,220,801)-.5,i=p(e,t,2,120,802)-.5,a=p(e,t,12,8,803)-.5;n[0]=d(.5+.34*r+.2*i),n[1]=d(.5+.28*r+.14*a),n[2]=d(.94+.12*r),n[3]=0},stone:(e,t,n)=>{let r=p(e,t,80,80,901)-.5,i=Math.max(0,p(e,t,120,120,903)-.78)*4,a=m(e,t,12,12,905,3)-.5;n[0]=d(.5+.12*r-.3*i),n[1]=d(.5+.4*a+.3*i),n[2]=d(1-.35*i),n[3]=0},neutral:(e,t,n)=>{n[0]=.5,n[1]=.5,n[2]=1,n[3]=0}};function y(e){return{x:e%4*256,y:Math.floor(e/4)*256}}var b=e=>{let t=Math.round(e*255);return t<0?0:t>255?255:t};function*x(e=new Uint8Array(n*512*4),t=12){let a=new Float64Array(4),o=new Uint8Array(960);for(let s=0;s<i;s+=1){let i=v[r[s]],c=y(s);for(let r=0;r<240;r+=1){let s=(r+.5)/240;for(let e=0;e<240;e+=1){i((e+.5)/240,s,a);let t=4*e;o[t]=b(a[0]),o[t+1]=b(a[1]),o[t+2]=b(a[2]),o[t+3]=b(a[3])}for(let t=r+8-240;t<256;t+=240){if(t<0)continue;let r=(c.y+t)*n+c.x;for(let t=0;t<256;t+=1){let n=4*u(t-8,240),i=4*(r+t);e[i]=o[n],e[i+1]=o[n+1],e[i+2]=o[n+2],e[i+3]=o[n+3]}}(r+1)%t===0&&(yield)}}return e}var S=e/16,C=32;function w(){let e=new Uint8Array(S*C).fill(a(`neutral`));for(let n of t.values()){let t=s[n.name];if(t===void 0)throw Error(`furniture detail: the region ${n.name} has no kind`);if(n.x%16!=0||n.y%16!=0||n.w%16!=0||n.h%16!=0)throw Error(`furniture detail: the region ${n.name} is not on the 16-texel grid`);for(let r=n.y/16;r<(n.y+n.h)/16;r+=1)for(let i=n.x/16;i<(n.x+n.w)/16;i+=1)e[r*S+i]=a(t)}return e}function T(e){let t=new Float32Array(i*4),n=new Float32Array(i*4);for(let a=0;a<i;a+=1){let i=o[r[a]],s=y(a);t[4*a]=s.x/256,t[4*a+1]=s.y/256,t[4*a+2]=i.periodIn,t[4*a+3]=i.ampIn*e,n[4*a]=i.rough,n[4*a+1]=i.cavity,n[4*a+2]=i.nap}return{a:t,b:n}}var E=Object.freeze({matte:{sheen:1,sheenRoughness:.42,sheenColor:[.62,.58,.52],clearcoat:.002,clearcoatRoughness:.5},satin:{sheen:1,sheenRoughness:.5,sheenColor:[0,0,0],clearcoat:.45,clearcoatRoughness:.22},gloss:{sheen:1,sheenRoughness:.5,sheenColor:[0,0,0],clearcoat:.9,clearcoatRoughness:.08}}),D=`hwfurndetail1`,O=`
varying vec3 vHwP;
varying vec3 vHwN;
`,k=`
vHwP = transformed;
vHwN = objectNormal;
`,A=`
varying vec3 vHwP;
varying vec3 vHwN;
uniform sampler2D hwDetailMap;
uniform sampler2D hwKindMap;
uniform vec4 hwKindA[${i}];
uniform vec4 hwKindB[${i}];
uniform float hwStrength;

/* one plane of the biplanar read: tile coordinates from the plane's two object axes, explicit gradients so the wrap's fract() leaves no seam */
vec4 hwTap( vec2 pl, vec4 ka, vec2 dpx, vec2 dpy ) {
	vec2 c = pl / ka.z;
	vec2 org = ka.xy * ${256 .toFixed(1)} + vec2( ${8 .toFixed(1)} );
	vec2 uv = ( org + fract( c ) * ${240 .toFixed(1)} ) / vec2( ${n.toFixed(1)}, ${512 .toFixed(1)} );
	vec2 k = vec2( ${240 .toFixed(1)} / ${n.toFixed(1)}, ${240 .toFixed(1)} / ${512 .toFixed(1)} ) / ka.z;
	return textureGrad( hwDetailMap, uv, dpx * k, dpy * k );
}

/* Mikkelsen's bump perturbation from the screen derivatives of a height in view units (three's perturbNormalArb, but with the true, unnormalised surface derivatives: a slope in real units) */
vec3 hwBump( vec3 pos, vec3 n, float dhx, float dhy, float faceDir ) {
	vec3 sx = dFdx( pos );
	vec3 sy = dFdy( pos );
	vec3 r1 = cross( sy, n );
	vec3 r2 = cross( n, sx );
	float det = dot( sx, r1 ) * faceDir;
	vec3 grad = sign( det ) * ( dhx * r1 + dhy * r2 );
	return normalize( abs( det ) * n - grad );
}
`,j=`
float hwNap = 0.0;
{
	float hwKid = floor( texture2D( hwKindMap, vMapUv ).r * 255.0 + 0.5 );
	vec4 hwA = hwKindA[ int( hwKid ) ];
	vec4 hwB = hwKindB[ int( hwKid ) ];
	vec3 hwBl = normalize( vHwN );
	vec3 hwAn = abs( hwBl );
	vec3 hwW = pow( hwAn, vec3( 4.0 ) );
	hwW /= ( hwW.x + hwW.y + hwW.z );
	vec3 hwDx = dFdx( vHwP );
	vec3 hwDy = dFdy( vHwP );
	float hwFoot = max( length( hwDx ), length( hwDy ) ) / hwA.z * ${240 .toFixed(1)};
	float hwFade = hwStrength * ( 1.0 - smoothstep( 1.0, 2.8, log2( max( hwFoot, 1.0 ) ) ) ) * step( 0.0000001, hwA.w );
	vec4 hwD = vec4( 0.5, 0.5, 1.0, 0.0 );
	if ( hwFade > 0.001 ) {
		float hwWx = max( hwW.x - 0.06, 0.0 );
		float hwWy = max( hwW.y - 0.06, 0.0 );
		float hwWz = max( hwW.z - 0.06, 0.0 );
		hwD = vec4( 0.0 );
		if ( hwWx > 0.0 ) hwD += hwWx * hwTap( vHwP.yz, hwA, hwDx.yz, hwDy.yz );
		if ( hwWy > 0.0 ) hwD += hwWy * hwTap( vHwP.zx, hwA, hwDx.zx, hwDy.zx );
		if ( hwWz > 0.0 ) hwD += hwWz * hwTap( vHwP.xy, hwA, hwDx.xy, hwDy.xy );
		hwD /= hwWx + hwWy + hwWz;
	}
	float hwH = ( hwD.x - 0.5 ) * 2.0 * hwA.w * hwFade;
	normal = hwBump( - vViewPosition, normal, dFdx( hwH ), dFdy( hwH ), faceDirection );
	roughnessFactor = clamp( roughnessFactor + ( hwD.y - 0.5 ) * 2.0 * hwB.x * hwFade, 0.04, 1.0 );
	diffuseColor.rgb *= mix( 1.0, hwD.z, clamp( hwB.y * hwFade, 0.0, 1.0 ) );
	hwNap = hwD.w * hwB.z * hwFade;
}
`,M=`
#ifdef USE_SHEEN
	material.sheenColor *= 0.3 + 0.7 * hwNap;
#endif
`;function N(e){let t=[[!0,`#include <common>`,O],[!0,`#include <begin_vertex>`,k],[!1,`#include <common>`,A],[!1,`#include <normal_fragment_maps>`,`#ifdef USE_MAP\n${j}\n#else\nfloat hwNap = 0.0;\n#endif`],[!1,`#include <lights_physical_fragment>`,M]],n=e.vertexShader,r=e.fragmentShader;for(let[e,i,a]of t){let t=e?n:r,o=t.indexOf(i);if(o<0||t.indexOf(i,o+i.length)>=0)return!1;let s=t.replace(i,`${i}\n${a}`);e?n=s:r=s}return e.vertexShader=n,e.fragmentShader=r,!0}function P(e){let{THREE:t}=e,r=e.sliceMs??4,i=e.now??(()=>typeof performance<`u`?performance.now():Date.now()),a=e.schedule??(e=>{setTimeout(e,0)}),o=[`matte`,`satin`,`gloss`],s={hwDetailMap:{value:null},hwKindMap:{value:null},hwKindA:{value:null},hwKindB:{value:null},hwStrength:{value:1}},c=!1,l=0,u=null,d=null,f=null,p=new Map,m=()=>{let n=T(e.unitsPerInch);s.hwKindA.value=n.a,s.hwKindB.value=n.b;for(let n of o){let r=e.mats[n],i=E[n];p.set(n,{sheen:r.sheen,sheenRoughness:r.sheenRoughness,sheenColor:[r.sheenColor.r,r.sheenColor.g,r.sheenColor.b],clearcoat:r.clearcoat,clearcoatRoughness:r.clearcoatRoughness,ownObc:Object.prototype.hasOwnProperty.call(r,`onBeforeCompile`),obc:r.onBeforeCompile,ownKey:Object.prototype.hasOwnProperty.call(r,`customProgramCacheKey`),key:r.customProgramCacheKey}),r.sheen=i.sheen,r.sheenRoughness=i.sheenRoughness,r.sheenColor.setRGB(i.sheenColor[0],i.sheenColor[1],i.sheenColor[2],t.LinearSRGBColorSpace),r.clearcoat=i.clearcoat,r.clearcoatRoughness=i.clearcoatRoughness;let a=r.onBeforeCompile,o=r.customProgramCacheKey();r.onBeforeCompile=function(e,t){a.call(this,e,t),Object.assign(e.uniforms,s),!N(e)&&typeof console<`u`&&console.warn(`[model] furniture detail (PHOTO-C): three's shader text changed, so the furniture is drawn without the detail`)},r.customProgramCacheKey=()=>`${o}|${D}`,r.needsUpdate=!0}c=!0},h=()=>{for(let n of o){let r=e.mats[n],i=p.get(n);i&&(r.sheen=i.sheen,r.sheenRoughness=i.sheenRoughness,r.sheenColor.setRGB(i.sheenColor[0],i.sheenColor[1],i.sheenColor[2],t.LinearSRGBColorSpace),r.clearcoat=i.clearcoat,r.clearcoatRoughness=i.clearcoatRoughness,i.ownObc?r.onBeforeCompile=i.obc:delete r.onBeforeCompile,i.ownKey?r.customProgramCacheKey=i.key:delete r.customProgramCacheKey,r.needsUpdate=!0)}p.clear(),c=!1},g=()=>{d&&e.onFree?.(d);for(let e of[d,f])e?.dispose();d=null,f=null,s.hwDetailMap.value=null,s.hwKindMap.value=null,s.hwKindA.value=null,s.hwKindB.value=null};return{get attached(){return c},get info(){return u},uniforms:s,setStrength(e){s.hwStrength.value=Math.max(0,Math.min(1,e))},attach(){if(c)return Promise.resolve(!1);let o=++l;return new Promise(c=>{let p=new Uint8Array(n*512*4),h=x(p),g=i(),_=0,v=0,y=()=>{if(o!==l){c(!1);return}let b=i(),x=h.next();for(;!x.done&&i()-b<r;)x=h.next();if(_+=1,v=Math.max(v,i()-b),!x.done){a(y);return}let T=new t.DataTexture(p,n,512,t.RGBAFormat,t.UnsignedByteType);T.name=`furniture-detail`,T.colorSpace=t.NoColorSpace,T.wrapS=t.ClampToEdgeWrapping,T.wrapT=t.ClampToEdgeWrapping,T.generateMipmaps=!0,T.minFilter=t.LinearMipmapLinearFilter,T.magFilter=t.LinearFilter,T.flipY=!1,T.anisotropy=e.anisotropy?e.anisotropy():1,T.needsUpdate=!0;let E=new t.DataTexture(w(),S,C,t.RedFormat,t.UnsignedByteType);E.name=`furniture-kinds`,E.colorSpace=t.NoColorSpace,E.wrapS=t.ClampToEdgeWrapping,E.wrapT=t.ClampToEdgeWrapping,E.generateMipmaps=!1,E.minFilter=t.NearestFilter,E.magFilter=t.NearestFilter,E.flipY=!1,E.unpackAlignment=1,E.needsUpdate=!0,d=T,f=E,e.onTexture?.(T),s.hwDetailMap.value=T,s.hwKindMap.value=E,u={paintMs:i()-g,slices:_,longestMs:v,bytes:Math.round(n*512*4*(4/3))+S*C},m(),c(!0)};a(y)})},detach(){l+=1,c&&h(),g(),u=null}}}export{P as createFurnitureDetail};