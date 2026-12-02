import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},K={e:'#CIRC!'};
const i=v=>v&&typeof v=='object'&&v.e!==undefined;
const f=x=>isFinite(x)?x:U;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>typeof v=='number'?v:v===null?0:i(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const T=v=>typeof v=='number'?String(Number(v.toPrecision(15))):typeof v=='string'?v:v===null?'':i(v)?v:v?'TRUE':'FALSE';
const B=v=>typeof v=='boolean'?v:i(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??V);
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const q=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const o=(a,b)=>{a===null&&(a=q(b));b===null&&(b=q(a));const x=k(a),y=k(b);return x-y||(x===1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:+a-+b||0)};
const w=v=>i(v)?v:Math.trunc(v);
const W=(a,j)=>w(N(e(a[j])));
const L=['<=>','&','+-','*/','^'];
const Rg=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const y=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
  const t=[];let n;Rg.lastIndex=0;
  while(Rg.lastIndex<s.length&&(n=Rg.exec(s)))t.push(n[1]?[0,+n[1]]:n[2]?[1,n[2].slice(1,-1).replaceAll('""','"')]:n[3]?[2,n[3]]:n[4]?[3,n[4].toUpperCase()]:[4,n[5]]);
  let j=0;
  const c=v=>t[j]&&t[j][0]===4&&t[j][1]===v;
  const p=()=>{
    const u=t[j++];
    if(u[0]<2)return['l',u[1]];
    if(u[0]===2){const a=u[1].replaceAll('$','').split(':'),h=y(a[0]);if(a.length===1)return['r',h[0],h[1]];const d=y(a[1]);return['g',Math.min(h[0],d[0]),Math.min(h[1],d[1]),Math.max(h[0],d[0]),Math.max(h[1],d[1])]}
    if(u[0]===3){if(c('(')){j++;const a=[];if(!c(')')){a.push(E(0));while(c(',')){j++;a.push(E(0))}}j++;return['f',u[1],a]}if(u[1]==='TRUE')return['l',true];if(u[1]==='FALSE')return['l',false];return['x',u[1]]}
    const e=E(0);j++;return e;
  };
  const u=()=>c('-')||c('+')?['n',t[j++][1],u()]:p();
  const Z=()=>{let a=u();while(c('%')){j++;a=['p',a]}return a};
  const E=d=>{let a=d===5?Z():E(d+1);if(d<5)while(t[j]&&t[j][0]===4&&L[d].includes(t[j][1][0]))a=['b',t[j++][1],a,E(d+1)];return a};
  return E(0);
}
let S,C;
const v=(c,r)=>{const x=S.get(r*32+c);return!x?null:!x.f?x.v:C.has(x)?K:x.v??(x.v=s(e(x.a)))};
const s=y=>y===null?0:y===undefined?V:y;
const g=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const l=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(v(c,r));return o};
const h=a=>{const o=[];for(const x of a){const q=g(x);if(q){for(const z of l(q)){if(i(z))return z;typeof z=='number'&&o.push(z)}}else{const z=N(e(x));if(i(z))return z;o.push(z)}}return o};
const H=(a,fn)=>{const x=h(a);return i(x)?x:fn(x)};
const Q=(a,b,t)=>{let f=-1;for(let n=0;n<b.length;n++){const x=b[n];if(x===null||i(x)||k(x)!==k(a))continue;const z=o(x,a);if(t===0){if(z===0)return n}else if(t===1?z<=0:z>=0)f=n;else break}return f};
const d=(a,left)=>{if(a.length<1||a.length>2)return V;const t=T(e(a[0]));if(i(t))return t;const n=a.length===2?W(a,1):1;if(i(n))return n;if(n<0)return V;return left?t.slice(0,n):n===0?'':t.slice(-n)};
const Y=(a,idx)=>{if(a.length!==1)return V;const n=W(a,0);if(i(n))return n;if(n<61||n>2958465)return U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][idx]};
const F={
SUM:a=>H(a,x=>f(x.reduce((s,z)=>s+z,0))),
AVERAGE:a=>H(a,x=>x.length?f(x.reduce((s,z)=>s+z,0)/x.length):D),
MIN:a=>H(a,x=>x.length?Math.min(...x):0),
MAX:a=>H(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=g(x);if(q){for(const z of l(q))if(typeof z=='number')n++}else{const z=e(x);if(typeof z=='number')n++;else if(typeof z=='boolean'||(typeof z=='string'&&!i(N(z))))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return V;const c=B(e(a[0]));if(i(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const val=e(a[0]);if(i(val))return val;if(val===null)return A;const q=g(a[1]);if(!q)return V;const col=W(a,2);if(i(col))return col;const ap=a.length===4?B(e(a[3])):true;if(i(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const kk=Q(val,l([q[0],q[1],q[0],q[3]]),ap?1:0);if(kk<0)return A;return v(q[0]+col-1,q[1]+kk)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=g(a[0]);if(!q)return V;let row=W(a,1);if(i(row))return row;let col=1;if(a.length===3){col=W(a,2);if(i(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;return v(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;const val=e(a[0]);if(i(val))return val;if(val===null)return A;const q=g(a[1]);if(!q)return V;let t=1;if(a.length===3){t=W(a,2);if(i(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return A;const kk=Q(val,l(q),t);return kk<0?A:kk+1},
CONCAT:a=>{let s='';for(const x of a){const q=g(x);for(const z of q?l(q):[e(x)]){const t=T(z);if(i(t))return t;s+=t}}return s},
LEFT:a=>d(a,1),
RIGHT:a=>d(a,0),
LEN:a=>{if(a.length!==1)return V;const t=T(e(a[0]));return i(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V;const p=[];for(let j=0;j<3;j++){const z=W(a,j);if(i(z))return z;p.push(z)}const yy=p[0],mo=p[1],da=p[2];if(yy<1900||yy>9999)return U;const s=Date.UTC(yy,mo-1,da)/864e5+25569;return s>=61&&s<=2958465?s:U},
YEAR:a=>Y(a,0),
MONTH:a=>Y(a,1),
DAY:a=>Y(a,2),
};
function e(n){
  switch(n[0]){
    case 'l':return n[1];
    case 'r':return v(n[1],n[2]);
    case 'g':return V;
    case 'x':return M;
    case 'n':{const a=e(n[2]);if(n[1]==='+')return a;const x=N(a);return i(x)?x:x===0?0:-x}
    case 'p':{const x=N(e(n[1]));return i(x)?x:x/100}
    case 'f':{const a=F[n[1]];return a?a(n[2]):M}
    default:{const op=n[1],a=e(n[2]),b=e(n[3]);if(op==='&'){const s=T(a);if(i(s))return s;const t=T(b);return i(t)?t:s+t}if('<=>'.includes(op[0])){if(i(a))return a;if(i(b))return b;const z=o(a,b);return{'=':z===0,'<>':z!==0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[op]}const x=N(a);if(i(x))return x;const y=N(b);if(i(y))return y;if(op==='+')return f(x+y);if(op==='-')return f(x-y);if(op==='*')return f(x*y);if(op==='/')return y===0?D:f(x/y);if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?U:f(p)}
  }
}
const J=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const G=(n,o)=>{
  const k=n[0];
  if(k==='r'){const g=S.get(n[2]*32+n[1]);g&&g.f&&o.add(g)}
  else if(k==='g'){for(let y=n[2];y<=n[4];y++)for(let x=n[1];x<=n[3];x++){const g=S.get(y*32+x);g&&g.f&&o.add(g)}}
  else if(k==='b'){G(n[2],o);G(n[3],o)}
  else if(k==='n')G(n[2],o);
  else if(k==='p')G(n[1],o);
  else if(k==='f')for(const a of n[2])G(a,o);
};
const z=v=>v===null?'0':i(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v);
function X(t){
  const a=new Map();
  for(const l of t.split('\n')){
    if(!l)continue;
    const j=l.indexOf('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(l.slice(0,j)),s=l.slice(j+1);
    const c={c:m[1].charCodeAt(0)-64,r:+m[2],ref:m[0]};
    c.f=s[0]==='=';
    c.a=c.f?P(s.slice(1)):0;
    c.v=c.f?undefined:J(s);
    a.set(c.r*32+c.c,c);
  }
  S=a;
  const W=[...a.values()].filter(x=>x.f);
  const H=new Map();
  for(const f of W){const e=new Set();G(f.a,e);H.set(f,[...e])}
  C=new Set();
  for(const f of W){
    const s=new Set([f]),st=[...H.get(f)];
    while(st.length){const x=st.pop();if(x===f){C.add(f);break}if(!s.has(x)){s.add(x);st.push(...H.get(x))}}
  }
  return W.map(x=>x.ref+'\t'+z(v(x.c,x.r))).join('\n')+'\n';
}
for(const q of readdirSync(I)){mkdirSync(O+'/'+q,{recursive:true});writeFileSync(O+'/'+q+'/values.txt',X(readFileSync(I+'/'+q+'/workbook.txt','utf8')))}
