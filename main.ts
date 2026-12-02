import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',Z={},J=/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?%?$/;
function N(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===Z)return 0;let s=v.trim();if(!J.test(s))throw'#VALUE!';let p=s.endsWith('%'),n=Number(p?s.slice(0,-1):s);return p?n/100:n}
function S(v){if(typeof v=='string')return v;if(v===Z)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)))}
function B(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===Z)return false;let s=v.toLowerCase();if(s=='true')return true;if(s=='false')return false;throw'#VALUE!'}
function r(a,b){let x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2;if(x!=y)return x<y?-1:1;if(x==0)return a<b?-1:a>b?1:0;if(x==1){let p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a==b?0:a?1:-1}
function q(o,a,b){if(a===Z&&b===Z)return o=='='||o=='<='||o=='>=';if(a===Z)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===Z)b=typeof a=='number'?0:typeof a=='string'?'':false;let c=r(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const TR=/\s+|"(?:[^"]|"")*"|\$?[A-Za-z]\$?\d+|\d+(?:\.\d+)?|\.\d+|[A-Za-z][A-Za-z0-9]*|<>|<=|>=|[=<>+\-*/^%(),:&]/g;
function t(s){let a=[],m;TR.lastIndex=0;while(m=TR.exec(s)){let x=m[0];if(/^\s/.test(x))continue;if(x[0]=='"')a.push(['s',x.slice(1,-1).replace(/""/g,'"')]);else if(/^\$?[A-Za-z]\$?\d+$/.test(x)){let y=x.replace(/\$/g,'');a.push(['r',y.charCodeAt(0)-65,+y.slice(1)])}else if(/^[\d.]/.test(x))a.push(['n',+x]);else if(/^[A-Za-z]/.test(x))a.push(['w',x.toUpperCase()]);else a.push(['o',x])}return a}
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']],FN=['SUM','AVERAGE','MIN','MAX','COUNT','IF','VLOOKUP','INDEX','MATCH','CONCAT','LEFT','RIGHT','LEN','DATE','YEAR','MONTH','DAY'];
let T=[],i=0,RF=[];
function p(l){if(l==5)return u();let n=p(l+1);while(i<T.length&&T[i][0]=='o'&&LV[l].indexOf(T[i][1])>=0){let o=T[i++][1];n=['o',o,n,p(l+1)]}return n}
function u(){if(i<T.length&&T[i][0]=='o'&&(T[i][1]=='-'||T[i][1]=='+')){let o=T[i++][1];return['u',o,u()]}let n=a();while(i<T.length&&T[i][0]=='o'&&T[i][1]=='%'){i++;n=['u','%',n]}return n}
function a(){let t=T[i++];if(t[0]=='n'||t[0]=='s')return t;if(t[0]=='r'){if(i<T.length&&T[i][0]=='o'&&T[i][1]==':'){i++;let x=T[i++],g=['g',t[1],t[2],x[1],x[2]];RF.push(...X(g));return g}RF.push(K(t[1],t[2]));return t}if(t[0]=='w'){if(t[1]=='TRUE'||t[1]=='FALSE')return['b',t[1]=='TRUE'];if(i<T.length&&T[i][0]=='o'&&T[i][1]=='('){i++;let z=[];if(!(i<T.length&&T[i][0]=='o'&&T[i][1]==')')){z.push(p(0));while(i<T.length&&T[i][0]=='o'&&T[i][1]==','){i++;z.push(p(0))}}i++;return FN.indexOf(t[1])>=0?['c',t[1],z]:['e','#NAME?',z]}return['e','#NAME?']}let n=p(0);i++;return n}
let C=new Map(),H=new Set(),FM=[];
function K(c,r){return r*26+c}
function V(k){let x=C.get(k);if(!x)return Z;if(x.t!='f')return x.v;if(H.has(k))throw'#CIRC!';if(x.e)throw x.e;if(x.v!==null)return x.v;try{return x.v=Y(x.a)}catch(e){x.e=e;throw e}}
function W(k){try{return V(k)}catch(e){return Z}}
function D(n){if(n[0]=='r')return[n[1],n[2],n[1],n[2]];return[Math.min(n[1],n[3]),Math.min(n[2],n[4]),Math.max(n[1],n[3]),Math.max(n[2],n[4])]}
function X(n){if(n[0]=='r')return[K(n[1],n[2])];let[x1,y1,x2,y2]=D(n),o=[];for(let r=y1;r<=y2;r++)for(let c=x1;c<=x2;c++)o.push(K(c,r));return o}
function LK(v,w,t){let l=-1;for(let i=0;i<w.length;i++){let c=w[i];if(c===Z||typeof c!==typeof v)continue;let k=r(c,v);if(t==0){if(k==0)return i}else if(t==1){if(k<=0)l=i;else break}else{if(k>=0)l=i;else break}}return l}
function Y(n){switch(n[0]){case 'n':case 's':case 'b':return n[1];case 'e':throw n[1];case 'r':return V(K(n[1],n[2]));case 'g':throw'#VALUE!';case 'u':{let v=Y(n[2]);return n[1]=='-'?-N(v)+0:n[1]=='%'?N(v)/100:v}case 'o':return P(n[1],n[2],n[3]);case 'c':return F(n[1],n[2])}}
function P(o,L,R){let a=Y(L);if(o=='&')return S(a)+S(Y(R));if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>=')return q(o,a,Y(R));let x=N(a),y=N(Y(R)),z;if(o=='+')z=x+y;else if(o=='-')z=x-y;else if(o=='*')z=x*y;else if(o=='/'){if(y==0)throw'#DIV/0!';z=x/y}else{if(x==0&&y==0)throw'#NUM!';if(x==0&&y<0)throw'#DIV/0!';z=Math.pow(x,y);if(isNaN(z))throw'#NUM!'}if(!isFinite(z))throw'#NUM!';return z}
function G(a,i){return Math.trunc(N(Y(a[i])))}
function F(f,a){let n=a.length;
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){if(n<1)throw'#VALUE!';let s=[];for(let g of a){if(g[0]=='r'||g[0]=='g')for(let k of X(g)){let v=V(k);if(typeof v=='number')s.push(v)}else s.push(N(Y(g)))}if(f=='MIN')return s.length?Math.min(...s):0;if(f=='MAX')return s.length?Math.max(...s):0;if(f=='AVERAGE'&&!s.length)throw'#DIV/0!';let t=0;for(let x of s){t+=x;if(!isFinite(t))throw'#NUM!'}return f=='AVERAGE'?t/s.length:t}
if(f=='COUNT'){if(n<1)throw'#VALUE!';let c=0;for(let g of a){if(g[0]=='r'||g[0]=='g')for(let k of X(g)){try{if(typeof V(k)=='number')c++}catch(e){}}else{try{let v=Y(g);if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'){N(v);c++}}catch(e){}}}return c}
if(f=='IF'){if(n<2||n>3)throw'#VALUE!';return B(Y(a[0]))?Y(a[1]):n==3?Y(a[2]):false}
if(f=='VLOOKUP'){if(n<3||n>4)throw'#VALUE!';let v=Y(a[0]);if(v===Z)throw'#N/A';if(a[1][0]!='r'&&a[1][0]!='g')throw'#VALUE!';let c=G(a,2),ap=true;if(n==4)ap=B(Y(a[3]));let[x1,y1,x2,y2]=D(a[1]),w=x2-x1+1;if(c<1)throw'#VALUE!';if(c>w)throw'#REF!';let s=[];for(let r=y1;r<=y2;r++)s.push(W(K(x1,r)));let p=LK(v,s,ap?1:0);if(p<0)throw'#N/A';return V(K(x1+c-1,y1+p))}
if(f=='INDEX'){if(n<2||n>3)throw'#VALUE!';if(a[0][0]!='r'&&a[0][0]!='g')throw'#VALUE!';let[x1,y1,x2,y2]=D(a[0]),h=y2-y1+1,w=x2-x1+1,r=G(a,1),row,col;if(n==2){if(h==1&&w>1){col=r;row=1}else{row=r;col=1}}else{row=r;col=G(a,2)}if(row<1||col<1)throw'#VALUE!';if(row>h||col>w)throw'#REF!';return V(K(x1+col-1,y1+row-1))}
if(f=='MATCH'){if(n<2||n>3)throw'#VALUE!';let v=Y(a[0]);if(v===Z)throw'#N/A';if(a[1][0]!='r'&&a[1][0]!='g')throw'#VALUE!';let t=1;if(n==3){let x=G(a,2);t=x>0?1:x<0?-1:0}let[x1,y1,x2,y2]=D(a[1]);if(y2-y1+1>1&&x2-x1+1>1)throw'#N/A';let p=LK(v,X(a[1]).map(W),t);if(p<0)throw'#N/A';return p+1}
if(f=='CONCAT'){if(n<1)throw'#VALUE!';let s='';for(let g of a){if(g[0]=='r'||g[0]=='g')for(let k of X(g))s+=S(V(k));else s+=S(Y(g))}return s}
if(f=='LEFT'||f=='RIGHT'){if(n<1||n>2)throw'#VALUE!';let t=S(Y(a[0])),m=1;if(n==2)m=G(a,1);if(m<0)throw'#VALUE!';return f=='LEFT'?t.slice(0,m):t.slice(Math.max(0,t.length-m))}
if(f=='LEN'){if(n!=1)throw'#VALUE!';return S(Y(a[0])).length}
if(f=='DATE'){if(n!=3)throw'#VALUE!';let y=G(a,0),m=G(a,1),d=G(a,2);if(y<1900||y>9999)throw'#NUM!';let s=(Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5;if(s<61||s>2958465)throw'#NUM!';return s}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){if(n!=1)throw'#VALUE!';let s=Math.floor(N(Y(a[0])));if(s<61||s>2958465)throw'#NUM!';let dt=new Date(Date.UTC(1899,11,30)+s*864e5);return f=='YEAR'?dt.getUTCFullYear():f=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
throw'#VALUE!'}
for(const id of readdirSync(I).sort()){let ls=readFileSync(join(I,id,'workbook.txt'),'utf8').split('\n');C=new Map();H=new Set();FM=[];let od=[];
for(let l of ls){if(!l)continue;let j=l.indexOf('\t'),rf=l.slice(0,j),ct=l.slice(j+1),c=rf.charCodeAt(0)-65,r=+rf.slice(1),k=K(c,r);RF=[];if(ct[0]=='='){T=t(ct.slice(1));i=0;C.set(k,{t:'f',a:p(0),r:RF,v:null});FM.push(k);od.push(k)}else if(ct[0]=="'")C.set(k,{t:'s',v:ct.slice(1)});else if(ct=='TRUE')C.set(k,{t:'b',v:true});else if(ct=='FALSE')C.set(k,{t:'b',v:false});else if(/^-?\d+(\.\d+)?$/.test(ct))C.set(k,{t:'n',v:+ct});else C.set(k,{t:'s',v:ct})}
let aj=new Map();for(let k of FM){let s=new Set();for(let q of C.get(k).r){let x=C.get(q);if(x&&x.t=='f')s.add(q)}aj.set(k,s)}
for(let k of FM){let sn=new Set([k]),st=[k],f=false;while(st.length&&!f){let u=st.pop();for(let v of(aj.get(u)||[])){if(v==k){f=true;break}if(!sn.has(v)){sn.add(v);st.push(v)}}}if(f)H.add(k)}
let ou=[];for(let k of od){let v,er;try{v=V(k)}catch(e){er=e}let s=er?er:v===Z?'0':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):String(v);ou.push(String.fromCharCode(65+k%26)+((k/26)|0)+'\t'+s+'\n')}
mkdirSync(join(O,id),{recursive:true});writeFileSync(join(O,id,'values.txt'),ou.join(''))}
