import{D as e,E as t,T as n,a as r,p as i}from"./glosspaint-wbRG-o2L.js";import{d as a}from"./materialoptions-BYXnVtqb.js";var o=[{name:`Orange`,help:`Today: the wedges' orange 0xf08a24 on the whole frame, unchanged`,color:null,metalness:null,roughness:null},{name:`Dark bronze`,help:`The windows' dark anodized bronze #${n.toString(16)}, slightly glossy (metalness 0.1, roughness 0.45)`,color:n,metalness:t,roughness:e},{name:`Galvanized silver`,help:`Hot-dip galvanized light gray #b8bcbe, satin (metalness 0.1, roughness 0.7)`,color:12106942,metalness:.1,roughness:.7},{name:`Corten rust`,help:`Weathering steel, brown-orange #8a4524, rough (metalness 0.1, roughness 0.9)`,color:9061668,metalness:.1,roughness:.9},{name:`Navy blue`,help:`Navy paint #1f2f4f`,color:2043727,metalness:null,roughness:null},{name:`Forest green`,help:`Forest green paint #2c4a32`,color:2902578,metalness:null,roughness:null},{name:`Warm white / cream`,help:`Warm white / cream paint #ece4d0`,color:15525072,metalness:null,roughness:null},{name:`Safety yellow`,help:`Safety yellow paint #f2c218`,color:15909400,metalness:null,roughness:null}],s=o.map(e=>e.name),c=`Warm white / cream`;s.indexOf(c);function l(e){let t=s.indexOf(e);return t<0?0:t}function u(e){return a(e,o.length)}function d(e){let t;try{t=new URLSearchParams(e)}catch{return null}return u(t.get(`frame`))}var f=`frameColorToday`;function p(e){e.userData.frameColorToday||(e.userData[f]=[e.color.r,e.color.g,e.color.b,e.metalness,e.roughness])}function m(e,t){let n=e.userData[f],a=o[t];return!n||!a?!1:(a.color===null?e.color.setRGB(n[0],n[1],n[2]):e.color.setHex(a.color),e.metalness=a.metalness??n[3],e.roughness=a.roughness??n[4],i(e)?.on&&r(e,a.roughness),!0)}function h(e,t=[]){let n=new Set(t.filter(e=>e.userData[f]));return e?.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e&&e.userData?.frameColorToday&&n.add(e)}),[...n]}var g=.1,_=.7;function v(e){let t;try{t=new URLSearchParams(e)}catch{return null}let n=t.get(`contactAO`)?.trim().toLowerCase();if(n===void 0||n===``)return null;if(n===`off`||n===`false`)return 0;if(n===`on`||n===`true`)return _;let r=Number(n);return!Number.isFinite(r)||r<0||r>1?null:r}var y={depth:.4,reachIn:96},b=[.3,.6],x=[150,300,722,975],S=[177,695],C=[[300,-5.3],[600,66.1],[680,77.8],[760,79.6],[835,101.1],[905,128]],w=[[300,-5.4],[600,65.5],[660,78.2],[900,128],[905,129]],T={lower:0,main:{z:132.9,from:132.9},loft:{z:257,from:256.5,yFrom:735,centre:[436,850]}},E={x:[180,692],y:[307,452],zTop:121.2,rampIn:[10,110],floor:.74},D=e=>{let t=String(Number(e.toPrecision(8)));return/[.e]/.test(t)?t:`${t}.0`};function O(e,t){let n=t=>(e[t+1][1]-e[t][1])/(e[t+1][0]-e[t][0]),r=[`${D(e[0][1])} + ${D(n(0))} * ( yc - ${D(e[0][0])} )`];for(let t=1;t<e.length-1;t+=1){let i=n(t)-n(t-1);r.push(`${i<0?`-`:`+`} ${D(Math.abs(i))} * max( yc - ${D(e[t][0])}, 0.0 )`)}return`float yc = clamp( ${t}, ${D(e[0][0])}, ${D(e[e.length-1][0])} );\n\t\treturn ${r.join(` `)};`}function k(){let e=T.loft,t=E;return`
	float hwGradeZ( const in float x, const in float y ) {
		if ( x < 436.0 ) {
			${O(C,`y`)}
		}
		${O(w,`y`)}
	}
	float hwContactAo( const in vec3 viewPosition, const in vec3 viewNormal ) {
		vec3 h = ( hwLampHouse * vec4( viewPosition, 1.0 ) ).xyz;
		if ( h.x < ${D(x[0])} || h.x > ${D(x[2])} || h.y < ${D(x[1])} || h.y > ${D(x[3])} ) return 1.0;
		vec3 n = normalize( mat3( hwLampHouse ) * viewNormal );
		float v = 1.0 - smoothstep( ${D(b[0])}, ${D(b[1])}, abs( n.z ) );
		if ( v <= 0.0 ) return 1.0;
		float s = h.z - ${D(T.lower)};
		if ( h.x < ${D(S[0])} || h.x > ${D(S[1])} ) s = h.z - hwGradeZ( h.x, h.y );
		else if ( h.z >= ${D(e.from)} && h.y > ${D(e.yFrom)} && dot( n.xy, vec2( ${D(e.centre[0])}, ${D(e.centre[1])} ) - h.xy ) > 0.0 ) s = h.z - ${D(e.z)};
		else if ( h.z >= ${D(T.main.from)} ) s = h.z - ${D(T.main.z)};
		float t = clamp( 1.0 - max( s, 0.0 ) * ${D(1/y.reachIn)}, 0.0, 1.0 );
		float ao = 1.0 - ${D(y.depth)} * t * sqrt( t );
		if ( h.x > ${D(t.x[0])} && h.x < ${D(t.x[1])} && h.y > ${D(t.y[0])} && h.y < ${D(t.y[1])} && h.z < ${D(t.zTop)} ) ao = min( ao, mix( 1.0, ${D(t.floor)}, smoothstep( ${D(t.rampIn[0])}, ${D(t.rampIn[1])}, h.y - ${D(t.y[0])} ) ) );
		return mix( 1.0, ao, v );
	}
`}export{c as a,o as c,h as d,p as f,k as i,d as l,u as m,g as n,f as o,m as p,v as r,s,_ as t,l as u};