import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR,O=e.MAKEFUN_OUTPUT_DIR;
const E=c=>({e:c}),g=v=>v&&v.e;
let A={},V={},S='',P=0,CR=[];
const CC=s=>s.charCodeAt(0)&31;
const N=v=>{if(!RK(v))return v;if(RK(v)==2)return v?1:0;if(v===null)return 0;if(g(v))return v;const m=/^([+-]?\d*\.?\d+(e[+-]?\d+)?)(%?)$/i.exec(v.trim());if(!m)return E('#VALUE!');const n=+m[1];return m[3]?n/100:n;};
const T=v=>RK(v)==1?v:v===null?'':RK(v)==2?v?'TRUE':'FALSE':g(v)?v:''+ +v.toPrecision(15);
const B=v=>RK(v)==2?v:!RK(v)?v!==0:v===null?false:g(v)?v:({true:1,false:0})[v.toLowerCase()]??E('#VALUE!');
const D=v=>{const n=N(v);return g(n)?n:n|0;};
const BL=[0,'',false],RK=v=>'nsb'.indexOf((typeof v)[0]);
const C=(a,b)=>{if(a===null)a=BL[RK(b)];if(b===null)b=BL[RK(a)];const x=RK(a),y=RK(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return (a>b)-(a<b);};
const LV=[/^(<>|[<>]=?|=)/,/^&/,/^[+-]/,/^[*\/]/,/^\^/];
const RR=/^\$?([A-Za-z])\$?(\d+)/;
const K=()=>{while(S[P]==' ')P++;};
function Q(l){if(l==5)return Z();let x=Q(l+1),m;for(K();m=M(LV[l]);K())x=[m[0],x,Q(l+1)];return x;}
function Z(){K();if(S[P]=='-'){P++;return['u',Z()];}if(S[P]=='+'){P++;return Z();}let e=G();for(K();S[P]=='%';K()){P++;e=['%',e];}return e;}
const M=re=>{const m=re.exec(S.slice(P));if(m)P+=m[0].length;return m;};
function G(){K();let m=M(/^\d+\.?\d*/);if(m)return['n',+m[0]];m=M(/^"((?:""|[^"])*)"/);if(m)return['s',m[1].replace(/""/g,'"')];if(S[P]=='('){P++;const e=Q(0);K();P++;return e;}m=M(RR);if(m){const r=+m[2],d=CC(m[1]);CR.push(d*1000+r);K();if(S[P]==':'){P++;K();const e=M(RR);const u=+e[2],v=CC(e[1]),a=r<u?r:u,b=d<v?d:v,w=r<u?u:r,z=d<v?v:d;for(let i=a;i<=w;i++)for(let j=b;j<=z;j++)CR.push(j*1000+i);return['R',a,b,w,z];}return['r',r,d,r,d];}const w=(M(/^[A-Za-z]+/)||[''])[0],u=w.toUpperCase();if(u=='TRUE'||u=='FALSE')return['b',u=='TRUE'];K();if(S[P]=='('){P++;const a=[];do{a.push(Q(0));K();}while(S[P++]==',');return[u,...a];}return['e','#NAME?'];}
const cv=c=>c in V?V[c]:c in A?V[c]=ev(A[c][0]):null;
const cs=n=>{if(n[0]!='r'&&n[0]!='R')return null;const o=[];for(let r=n[1];r<=n[3];r++)for(let c=n[2];c<=n[4];c++)o.push(cv(c*1000+r));return o;};
const lk=(v,l,t)=>{let b=-1;for(let i=0;i<l.length;i++){const c=l[i];if(c===null||g(c)||RK(c)!=RK(v))continue;const d=C(c,v);if(!t){if(!d)return i;}else{if(d*t>0)break;b=i;}}return b;};
function ag(n,a){let s=0,c=0,mn=1/0,mx=-1/0;const up=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;};for(const x of a){const r=cs(x);if(r){for(const v of r){if(g(v))return v;if(!RK(v))up(v);}}else{const v=ev(x);if(g(v))return v;const w=N(v);if(g(w))return w;up(w);}}if(n=='SUM'||n=='AVERAGE'){if(!isFinite(s))return E('#NUM!');return n=='SUM'?s:c?s/c:E('#DIV/0!');}return c?(n=='MIN'?mn:mx):0;}
const ct=(n,a)=>{let c=0;for(const x of a){const s=cs(x);if(s){for(const v of s)if(!RK(v))c++;}else{const v=ev(x);if(v!==null&&!g(v)&&!g(N(v)))c++;}}return c;};
const fi=(n,a)=>{const b=B(ev(a[0]));return g(b)?b:b?ev(a[1]):a.length==3?ev(a[2]):false;};
const RQ=t=>'rR'.includes(t[0])?t:E('#VALUE!');
function vl(n,a){const v=ev(a[0]);if(g(v))return v;if(v===null)return E('#N/A');const q=RQ(a[1]);if(g(q))return q;const col=D(ev(a[2]));if(g(col))return col;const p=a.length==4?B(ev(a[3])):true;if(g(p))return p;if(col<1)return E('#VALUE!');if(col>q[4]-q[2]+1)return E('#REF!');const i=lk(v,cs(['R',q[1],q[2],q[3],q[2]]),p);if(i<0)return E('#N/A');return cv((q[2]+col-1)*1000+q[1]+i);}
function ix(n,a){const q=RQ(a[0]);if(g(q))return q;const h=q[3]-q[1]+1,w=q[4]-q[2]+1,x=D(ev(a[1]));if(g(x))return x;let r,c;if(a.length==2){h==1&&w>1?(r=1,c=x):(r=x,c=1);}else{r=x;c=D(ev(a[2]));if(g(c))return c;}if(r<1||c<1)return E('#VALUE!');if(r>h||c>w)return E('#REF!');return cv((q[2]+c-1)*1000+q[1]+r-1);}
function mh(n,a){const v=ev(a[0]);if(g(v))return v;if(v===null)return E('#N/A');const q=RQ(a[1]);if(g(q))return q;const x=a.length==3?D(ev(a[2])):1;if(g(x))return x;const y=Math.sign(x);if(q[3]>q[1]&&q[4]>q[2])return E('#N/A');const i=lk(v,cs(a[1]),y);return i<0?E('#N/A'):i+1;}
const cc=(n,a)=>{let s='';for(const v of a.flatMap(x=>cs(x)||[ev(x)])){const t=T(v);if(g(t))return t;s+=t;}return s;};
const lr=(n,a)=>{const t=T(ev(a[0]));if(g(t))return t;const x=a.length==2?D(ev(a[1])):1;if(g(x))return x;if(x<0)return E('#VALUE!');return n=='RIGHT'?t.slice(t.length-x):t.slice(0,x);};
const ln=(n,a)=>{const t=T(ev(a[0]));return g(t)?t:t.length;};
function dt(n,a){const y=D(ev(a[0])),m=D(ev(a[1])),d=D(ev(a[2]));if(g(y))return y;if(g(m))return m;if(g(d))return d;if(y<1900||y>9999)return E('#NUM!');const s=(Date.UTC(y,m-1,d)/864e5|0)+25569;if(s<61||s>2958465)return E('#NUM!');return s;}
function yd(n,a){const v=N(ev(a[0]));if(g(v))return v;const s=v|0;if(s<61||s>2958465)return E('#NUM!');const d=new Date((s-25569)*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
const DN={SUM:[ag,1,99],AVERAGE:[ag,1,99],MIN:[ag,1,99],MAX:[ag,1,99],COUNT:[ct,1,99],IF:[fi,2,3],VLOOKUP:[vl,3,4],INDEX:[ix,2,3],MATCH:[mh,2,3],CONCAT:[cc,1,99],LEFT:[lr,1,2],RIGHT:[lr,1,2],LEN:[ln,1,1],DATE:[dt,3,3],YEAR:[yd,1,1],MONTH:[yd,1,1],DAY:[yd,1,1]};
function ev(n){const t=n[0];if('nsb'.includes(t))return n[1];if(t=='r')return cv(n[2]*1000+n[1]);if(t=='R')return E('#VALUE!');if(t=='e')return E(n[1]);if(t=='%'||t=='u'){const v=ev(n[1]);if(g(v))return v;const x=N(v);if(g(x))return x;return t=='%'?x/100:-x||0;}if(/^[+*\/^&=<>-]/.test(t)){const a=ev(n[1]);if(g(a))return a;const b=ev(n[2]);if(g(b))return b;if(t=='&')return T(a)+T(b);if('=<>'.includes(t[0])){const c=C(a,b);return t=='='?c==0:t=='<>'?c!=0:t=='<'?c<0:t=='>'?c>0:t=='<='?c<=0:c>=0;}const x=N(a);if(g(x))return x;const y=N(b);if(g(y))return y;if(t=='/'&&y==0)return E('#DIV/0!');if(t=='^'&&x==0){if(!y)return E('#NUM!');if(y<0)return E('#DIV/0!');}const z=t=='+'?x+y:t=='-'?x-y:t=='*'?x*y:t=='/'?x/y:x**y;return isFinite(z)?z:E('#NUM!');}const d=DN[t];if(!d)return E('#NAME?');const a=n.slice(1);return a.length<d[1]||a.length>d[2]?E('#VALUE!'):d[0](t,a);}
const fm=v=>v===null?'0':RK(v)==1?JSON.stringify(v):RK(v)==2?v?'TRUE':'FALSE':v.e||v;
function load(t){A={};V={};for(const l of t.trim().split('\n')){const[r,c]=l.split('\t'),d=CC(r)*1000+ +r.slice(1);if(c[0]=='='){S=c.slice(1);P=0;CR=[];A[d]=[Q(0),CR];}else V[d]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+\.?\d*$/.test(c)?+c:c;}const j={};for(const k in A)j[k]=A[k][1].filter(x=>x in A);const y=new Set();for(const k in A){const s=+k,v=new Set,q=[...j[k]];while(q.length){const c=q.pop();if(c==s){y.add(s);break;}if(!v.has(c)){v.add(c);q.push(...j[c]);}}}y.forEach(r=>V[r]=E('#CIRC!'));}
for(const id of fs.readdirSync(I)){const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');load(t);const o=Object.keys(A).map(c=>"ABCDEFGHIJKLMNOP"[c/1000-1|0]+c%1000+'\t'+fm(cv(c))+'\n').join('');fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o);}
