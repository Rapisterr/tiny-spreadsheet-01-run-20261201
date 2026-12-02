import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>{throw{e:c}},er=v=>v&&v.e,CY={e:'#CIRC!'};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
let m,u,G;
const NT=/^\s*([+-]?\d+)\s*(%?)\s*$/;
const TN=v=>{if(er(v))throw v;if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;return(m=NT.exec(v))?+m[1]/(m[2]?100:1):E('#VALUE!')};
const TX=v=>{if(er(v))throw v;if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+Number(v.toPrecision(15))};
const TB=v=>{if(er(v))throw v;if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;return(u=v)==='TRUE'?true:u==='FALSE'?false:E('#VALUE!')};
const ZF=x=>isFinite(x)?x:E('#NUM!');
const TI=v=>TN(v)|0;
const RK=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const BD=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const OR=(a,b)=>{if(er(a))throw a;if(er(b))throw b;a??=BD(b);b??=BD(a);const x=RK(a),y=RK(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const O=(o,a,b)=>{if(o==='&')return TX(a)+TX(b);if(o[0]==='='||o[0]==='<'||o[0]==='>'){const c=OR(a,b);return o[1]?o==='>='?c>=0:o==='<='?c<=0:c!==0:o==='='?c===0:o==='<'?c<0:c>0}const x=TN(a),y=TN(b);if(o==='+')return ZF(x+y);if(o==='-')return ZF(x-y);if(o==='*')return ZF(x*y);if(o==='/')return y===0?E('#DIV/0!'):ZF(x/y);if(!x&&!y)E('#NUM!');const p=x**y;return isNaN(p)?E('#NUM!'):ZF(p)};
const EP=-2209161600000;
const BP={'=':0,'<>':0,'<':0,'>':0,'<=':0,'>=':0,'&':1,'+':2,'-':2,'*':3,'/':3,'^':4};
function PS(s){const t=[...s.matchAll(TR)];let i=0;
const o=v=>t[i]?.[5]===v;
const pr=()=>{const x=t[i++];
if(x[1])return x[1];
if(x[2])return x[2];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return p===q?`G(${p[0]},${p[1]})`:`[${p[0]},${p[1]},${q[0]},${q[1]}]`}
if(x[4]){const w=x[4].toUpperCase();
if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(ex(0));i++;
if(w==='IF')return`(TB(${a[0]})?${a[1]}:${a[2]||'false'})`;
if(!F[w])return`E('#NAME?')`;
return`F.${w}([${a.join(',')}])`}
if(w==='TRUE'||w==='FALSE')return w.toLowerCase();return`E('#NAME?')`}
const e=ex(0);i++;return`(${e})`};
const un=()=>{let a;if(o('-')||o('+')){const s=t[i++][5];a=un();a=s==='-'?`O('-',0,${a})`:a}else a=pr();for(;o('%');i++)a=`O('/',${a},100)`;return a};
const ex=p=>{let a=un();while(t[i]&&BP[t[i][5]]>=p){const op=t[i++][5];a=`O('${op}',${a},${ex(BP[op]+1)})`}return a};
return ex(0)}
const RC=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){if((m=G(c,r))===CY)throw m;o.push(m)}return o};
const SM=a=>a.reduce((s,v)=>s+v,0);
const XS=a=>{const o=[];for(const x of a)for(const v of Array.isArray(x)?RC(x):[TN(x)]){if(er(v))throw v;if(typeof v=='number')o.push(v)}return o};
const LK=(v,l,t)=>{if(!t)return l.findIndex(x=>x!=null&&!er(x)&&RK(x)===RK(v)&&OR(x,v)===0);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||er(x)||RK(x)!==RK(v))continue;const o=OR(x,v);if(t===1?o<=0:o>=0)f=k;else break}return f};
const AG=(a,k)=>{const x=XS(a);if(!x.length)return k===1?E('#DIV/0!'):0;return k===1?ZF(SM(x)/x.length):k===2?Math.min(...x):k===3?Math.max(...x):ZF(SM(x))};
const F={
SUM:a=>AG(a,0),AVERAGE:a=>AG(a,1),MIN:a=>AG(a,2),MAX:a=>AG(a,3),
COUNT:a=>{let n=0;for(const x of a)if(Array.isArray(x))for(const v of RC(x))n+=typeof v=='number';else if(x!==null)try{TN(x);n++}catch{}return n},
VLOOKUP:a=>{const q=a[1],c=TI(a[2]);if(c>q[2]-q[0]+1)E('#REF!');const k=LK(a[0],RC([q[0],q[1],q[0],q[3]]),(a.length===4?TB(a[3]):true)?1:0);if(k<0)E('#N/A');return G(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=a[0],r=TI(a[1]),c=a.length===3?TI(a[2]):1;if(r<1||c<1)E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)E('#REF!');return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const q=a[1],t=a.length===3?Math.sign(TI(a[2])):1;const k=LK(a[0],RC(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a)for(const v of Array.isArray(x)?RC(x):[x])s+=TX(v);return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>TX(a[0]).length,
DATE:a=>{const y=TI(a[0]),mo=TI(a[1]),d=TI(a[2]);if(y<1900||y>9999)E('#NUM!');return(m=(Date.UTC(y,mo-1,d)-EP)/864e5,m<61||m>2958465?E('#NUM!'):m)},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function SD(a,l){const t=TX(a[0]);const n=a[1]?TI(a[1]):1;if(n<0)E('#VALUE!');return l?t.slice(0,n):n?t.slice(-n):''}
function PT(a,k){const n=TI(a[0]);if(n<61||n>2958465)E('#NUM!');u=new Date(EP+n*864e5);return[u.getUTCFullYear(),u.getUTCMonth()+1,u.getUTCDate()][k]}
const fmt=v=>er(v)?v.e:v==null?'0':typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+Number(v.toPrecision(15));
function wb(text){const cells={},od=[];
for(const line of text.trim().split('\n')){
const[f,s]=line.split('\t'),[c,r]=at(f),x={c,r,ref:f};
if(s[0]==='='){x.js=PS(s.slice(1));od.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s&&+s===+s?+s:s;
cells[r*32+c]=x}
const get=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.js||x.v!==undefined)return x.v;x.v=CY;let v;try{v=eval(x.js)}catch(e){v=e?.e?e:{e:'#VALUE!'}}x.v=v??0;return x.v};
G=get;
return od.map(x=>`${x.ref}\t${fmt(G(x.c,x.r))}\n`).join('')}
for(const id of fs.readdirSync(I)){const o=U+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
