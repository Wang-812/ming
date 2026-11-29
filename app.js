/* Ming v0.3 app.js 段1 数据 */
const DB={d:null,
open(){return new Promise(r=>{try{const q=indexedDB.open('ming',1);q.onupgradeneeded=e=>e.target.result.createObjectStore('kv');q.onsuccess=e=>{DB.d=e.target.result;r()};q.onerror=()=>r()}catch(e){r()}})},
get(k){return new Promise(r=>{if(!DB.d)return r(null);const q=DB.d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)})},
set(k,v){return new Promise(r=>{if(!DB.d)return r();const q=DB.d.transaction('kv','readwrite').objectStore('kv').put(v,k);q.onsuccess=()=>r();q.onerror=()=>r()})}};
let S=null;const cur={fid:null,cid:null};
const $=id=>document.getElementById(id);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=h=>String(h||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const SEED=[['燕京折叠','星际'],['青山书院','古风'],['晚风与你','言情'],['第七教学楼','校园'],['银纱之城','西幻'],['未归类','其他']];
const TINT={'星际':['#c6cfdc','rgba(130,160,200,.38)'],'古风':['#d0d5c7','rgba(145,165,130,.38)'],'言情':['#dccdcf','rgba(205,150,160,.34)'],'校园':['#dbd4c6','rgba(195,175,135,.34)'],'西幻':['#d1ccdc','rgba(155,145,200,.38)']};
const TONES=[['#f3f4f6','#e4e6eb',0],['#dcdfe5','#cbced6',0],['#c0c4cc','#a9aeb8',0],['#56575e','#3c3d43',1],['#2b2c31','#18181b',1]];
function blank(){const o={v:1,profile:{name:'Ming',sign:'记录属于你的世界'},folders:[],cards:[],draft:null,settings:{font:'sans'},lastBackup:0};
SEED.forEach(([n,t])=>{const f={id:uid(),name:n,type:t,created:Date.now()};o.folders.push(f);
for(let i=1;i<=5;i++)o.cards.push({id:uid(),fid:f.id,title:'空白卡片 '+i,body:'',created:Date.now(),updated:Date.now()-i*1000})});return o}
const save=()=>DB.set('state',S);
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),1800)}
function go(p){['home','detail','me'].forEach(x=>$(x).classList.toggle('hide',x!==p));
const k=p==='detail'?'home':p;document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.p===k));
if(p==='home'){cur.fid=null;shape()}if(p==='me')renderMe();$(p).scrollTop=0}
// 文件夹折角形状
function fpath(w,h,lw,s){const r=14;return `M0 ${r}Q0 0 ${r} 0H${lw}C${lw+10} 0 ${lw+12} ${s} ${lw+22} ${s}H${w-r}Q${w} ${s} ${w} ${s+r}V${h-r}Q${w} ${h} ${w-r} ${h}H${r}Q0 ${h} 0 ${h-r}Z`}
function shape(){document.querySelectorAll('.fd').forEach(el=>{const w=el.offsetWidth;if(!w)return;
const b=fpath(w,150,Math.round(w*.3),12),f=fpath(w,118,Math.round(w*.42),14);
el.querySelector('.bk').style.clipPath=`path("${b}")`;
const fr=el.querySelector('.fr');fr.style.clipPath=`path("${f}")`;
const s=fr.querySelector('.edge');s.setAttribute('viewBox',`0 0 ${w} 118`);s.firstChild.setAttribute('d',f)})}
addEventListener('resize',shape);/* 段2 主页与分类页 */
function renderHome(){const d=S.draft;
$('draftbox').innerHTML=d&&(d.title||strip(d.body))
?`<div class="draft" onclick="openDraft()"><div class="lb">上次编辑</div><div class="tt">${esc(d.title||'未命名')}</div><div class="sb">${esc(strip(d.body).slice(0,48)||'接着写下去吧')}</div><span class="go2">继续编辑<svg><use href="#i-arrow"/></svg></span></div>`
:`<div class="draft"><div class="lb">上次编辑</div><div class="tt">还没有草稿</div><div class="sb">点右下角加号新建角色卡，写到一半返回，它会停在这里等你</div></div>`;
const g=$('fgrid');g.innerHTML='';
S.folders.forEach(f=>{const cs=S.cards.filter(c=>c.fid===f.id).sort((a,b)=>b.updated-a.updated);
const t=TINT[f.type]||['#d6d7dc','rgba(150,150,165,.3)'];const lab=i=>cs[i]?esc(cs[i].title):'';
const el=document.createElement('div');el.className='fd';el.style.setProperty('--t',t[0]);el.style.setProperty('--t2',t[1]);
el.innerHTML=`<div class="bk"></div><div class="pp p1">${lab(2)}</div><div class="pp p2">${lab(1)}</div><div class="pp p3">${lab(0)}</div><div class="fr"><svg class="edge"><path/></svg><div class="nm">${esc(f.name)}</div><div class="ct">${cs.length} 张</div><div class="ty">${esc(f.type)}</div><button class="dot" aria-label="更多"><svg class="m"><use href="#i-more"/></svg><svg class="a"><use href="#i-plus"/></svg></button></div>`;
el.onclick=()=>{if(el.classList.contains('open'))openFolder(f.id);else{g.querySelectorAll('.fd.open').forEach(x=>x.classList.remove('open'));el.classList.add('open')}};
el.querySelector('.dot').onclick=e=>{e.stopPropagation();if(el.classList.contains('open')){cur.fid=f.id;newCard()}else folderMenu(f.id)};
let tm=0;el.addEventListener('touchstart',()=>{tm=setTimeout(()=>{tm=0;openFolder(f.id)},550)},{passive:true});
['touchend','touchmove'].forEach(v=>el.addEventListener(v,()=>clearTimeout(tm),{passive:true}));
g.appendChild(el)});shape()}
function openFolder(id){const f=S.folders.find(x=>x.id===id);if(!f)return;
const list=S.cards.filter(c=>c.fid===id).sort((a,b)=>b.updated-a.updated);
$('dname').textContent=f.name;$('dsub').textContent=`${f.type} · ${list.length} 张角色卡`;
drawStack(list,'这个世界还没有角色，点右下角加号新建');go('detail');cur.fid=id}
function drawStack(list,msg){const st=$('dstack');st.innerHTML='';
if(!list.length){st.innerHTML=`<div class="empty">${msg}</div>`;return}
const n=list.length;
list.forEach((c,i)=>{const t=TONES[n<2?0:Math.round(i/(n-1)*(TONES.length-1))];
const el=document.createElement('div');el.className='sc'+(t[2]?' dk':'');
el.style.background=`linear-gradient(165deg,${t[0]},${t[1]})`;el.style.color=t[2]?'#f3f3f5':'#141417';
const txt=strip(c.body),dt=new Date(c.updated);
el.innerHTML=`<div class="t">${esc(c.title||'未命名')}</div><div class="meta"><span>${txt.replace(/\s/g,'').length} 字</span><span>${dt.getMonth()+1}月${dt.getDate()}日</span></div><div class="p">${esc(txt.slice(0,100)||'还是空白的，点右边的箭头进去写')}</div><button class="gobtn" aria-label="打开编辑"><svg><use href="#i-arrow"/></svg></button>`;
el.onclick=()=>{if(el.classList.contains('up'))openCard(c.id);else{st.querySelectorAll('.sc.up').forEach(x=>x.classList.remove('up'));el.classList.add('up')}};
el.querySelector('.gobtn').onclick=e=>{e.stopPropagation();openCard(c.id)};
st.appendChild(el)})}/* 段3 我的与编辑器 */
function renderMe(){$('mname').textContent=S.profile.name||'Ming';$('msign').textContent=S.profile.sign||'';
$('s1').textContent=S.cards.length;$('s2').textContent=S.folders.length;
const w=Date.now()-6048e5;$('s3').textContent=S.cards.filter(c=>c.created>w).length;
const m={};S.folders.forEach(f=>{m[f.type]=(m[f.type]||0)+S.cards.filter(c=>c.fid===f.id).length});
$('mstat').innerHTML=Object.keys(m).map(k=>`<div class="tile"><b>${m[k]}</b><small>${esc(k)}</small></div>`).join('');
const d=S.lastBackup?Math.floor((Date.now()-S.lastBackup)/864e5):-1;
$('bk').textContent=d<0?'还没有备份过，点这里导出一份':d===0?'今天已备份，点这里再导出一份':`上次备份在 ${d} 天前，点这里导出`}
function fillSel(v){const s=$('efd');s.innerHTML=S.folders.map(f=>`<option value="${f.id}">${esc(f.name)}</option>`).join('');s.value=v&&S.folders.some(f=>f.id===v)?v:S.folders[0].id}
function showEdt(t,b){$('etitle').value=t||'';$('ebody').innerHTML=b||'';$('edt').classList.remove('hide')}
function newCard(){if(!S.folders.length)return toast('先在主页建一个世界');cur.cid=null;fillSel(cur.fid);showEdt()}
function openCard(id){const c=S.cards.find(x=>x.id===id);if(!c)return;cur.cid=id;fillSel(c.fid);showEdt(c.title,c.body)}
function openDraft(){cur.cid=null;fillSel(S.draft.fid);showEdt(S.draft.title,S.draft.body)}
function readEdt(){return{t:$('etitle').value.trim(),b:$('ebody').innerHTML.trim(),fid:$('efd').value}}
// 返回时：已有卡片自动保存，新卡片存为草稿
async function closeEdt(){const{t,b,fid}=readEdt(),T=t||'未命名';
if(cur.cid){const c=S.cards.find(x=>x.id===cur.cid);if(c&&(c.title!==T||c.body!==b||c.fid!==fid)){Object.assign(c,{title:T,body:b,fid,updated:Date.now()});toast('已自动保存')}}
else if(t||strip(b))S.draft={fid,title:t,body:b};
$('edt').classList.add('hide');await save();refresh()}
async function saveCard(){const{t,b,fid}=readEdt();if(!t&&!strip(b))return toast('还是空的');
if(cur.cid)Object.assign(S.cards.find(x=>x.id===cur.cid),{title:t||'未命名',body:b,fid,updated:Date.now()});
else{const c={id:uid(),fid,title:t||'未命名',body:b,created:Date.now(),updated:Date.now()};S.cards.push(c);cur.cid=c.id;S.draft=null}
await save();$('edt').classList.add('hide');toast('已保存');refresh()}
function refresh(){renderHome();if(!$('detail').classList.contains('hide')&&cur.fid)openFolder(cur.fid)}
function cmd(c,v){document.execCommand(c,false,v===undefined?null:v);$('ebody').focus()}/* 段4 操作与启动 */
async function newFolder(){const n=prompt('新世界的名字');if(!n||!n.trim())return;
const t=prompt('类型（言情 / 校园 / 古风 / 西幻 / 星际 / 其他）','其他');
S.folders.push({id:uid(),name:n.trim(),type:(t||'其他').trim(),created:Date.now()});await save();renderHome()}
async function folderMenu(id){const f=S.folders.find(x=>x.id===id);
const a=prompt(`「${f.name}」\n输入 1 改名，2 改类型，3 删除`);
if(a==='1'){const n=prompt('新名字',f.name);if(n&&n.trim())f.name=n.trim()}
else if(a==='2'){const t=prompt('新类型',f.type);if(t&&t.trim())f.type=t.trim()}
else if(a==='3'){if(!confirm(`删除「${f.name}」和里面的 ${S.cards.filter(c=>c.fid===id).length} 张卡片？删除后无法恢复`))return;
S.cards=S.cards.filter(c=>c.fid!==id);S.folders=S.folders.filter(x=>x.id!==id)}else return;
await save();renderHome()}
function openSearch(){const q=(prompt('搜索标题或正文')||'').trim().toLowerCase();if(!q)return;
const r=S.cards.filter(c=>(c.title+' '+strip(c.body)).toLowerCase().includes(q));
$('dname').textContent='搜索';$('dsub').textContent=`「${q}」· ${r.length} 个结果`;
drawStack(r,'没有找到');go('detail');cur.fid=null}
async function editProfile(){const n=prompt('名字',S.profile.name);if(n!==null)S.profile.name=n.trim()||'Ming';
const g=prompt('签名',S.profile.sign);if(g!==null)S.profile.sign=g.trim();await save();renderMe()}
function applyFont(){const f=S.settings.font==='serif';document.body.classList.toggle('serif',f);$('fontnow').textContent=f?'宋体':'跟随系统'}
async function cycleFont(){S.settings.font=S.settings.font==='serif'?'sans':'serif';applyFont();await save()}
function exportJSON(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));
a.download='ming-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();
S.lastBackup=Date.now();save();renderMe();toast('已导出，记得存到网盘')}
function importJSON(el){const f=el.files[0];el.value='';if(!f)return;const r=new FileReader();
r.onload=async()=>{try{const o=JSON.parse(r.result);if(!Array.isArray(o.folders)||!Array.isArray(o.cards))throw 0;
if(!confirm('导入会覆盖现在的全部内容，继续？'))return;S=o;fix();await save();applyFont();renderHome();renderMe();toast('导入完成')}
catch(e){toast('文件不对，导入失败')}};r.readAsText(f)}
function fix(){S.settings=S.settings||{font:'sans'};S.profile=S.profile||{name:'Ming',sign:''}}
document.addEventListener('click',e=>{if(!e.target.closest('.fd'))document.querySelectorAll('.fd.open').forEach(x=>x.classList.remove('open'))});
document.querySelector('.tool').addEventListener('mousedown',e=>e.preventDefault());
(async()=>{await DB.open();S=await DB.get('state');if(!S){S=blank();await save()}
fix();applyFont();renderHome();go('home');if(!DB.d)toast('这个浏览器存不了数据，换 Chrome 试试')})();
/* 段5 v0.4 新版主页，覆盖前面同名函数 */
function pad(n){return String(n).padStart(2,'0')}
function ago(t){const d=Math.floor((Date.now()-t)/864e5);return d<1?'今天更新':d<30?d+' 天前':Math.floor(d/30)+' 个月前'}
function fpath(w,h,lw,s){const r=16;return `M0 ${r}Q0 0 ${r} 0H${lw}C${lw+14} 0 ${lw+8} ${s} ${lw+26} ${s}H${w-r}Q${w} ${s} ${w} ${s+r}V${h-r}Q${w} ${h} ${w-r} ${h}H${r}Q0 ${h} 0 ${h-r}Z`}
function shape(){document.querySelectorAll('.fd').forEach(el=>{const w=el.offsetWidth;if(!w)return;
const f=fpath(w,100,Math.round(w*.4),14),fr=el.querySelector('.fr');fr.style.clipPath=`path("${f}")`;
const s=fr.querySelector('.edge');s.setAttribute('viewBox',`0 0 ${w} 100`);s.firstChild.setAttribute('d',f)})}
function renderHome(){const d=S.draft;
$('draftbox').innerHTML=d&&(d.title||strip(d.body))
?`<div class="draft" onclick="openDraft()"><div class="lb">上次编辑</div><div class="tt">${esc(d.title||'未命名')}</div><div class="sb">${esc(strip(d.body).slice(0,40)||'接着写下去吧')}</div><span class="go2">继续编辑<svg><use href="#i-arrow"/></svg></span></div>`
:`<div class="draft"><div class="lb">上次编辑</div><div class="tt">还没有草稿</div><div class="sb">写到一半返回，它会停在这里等你</div></div>`;
$('home').querySelector('.sec h2').innerHTML=`我的世界<small>${pad(S.folders.length)} WORLDS · ${pad(S.cards.length)} CARDS</small>`;
const g=$('fgrid');g.innerHTML='';
S.folders.forEach((f,i)=>{const cs=S.cards.filter(c=>c.fid===f.id).sort((a,b)=>b.updated-a.updated);
const t=TINT[f.type]||['#d9dbe0','rgba(150,150,165,.28)'],lab=k=>cs[k]?esc(cs[k].title):'';
const w=document.createElement('div');w.className='fw';
w.innerHTML=`<div class="fd"><div class="bk"></div><div class="pp p1">${lab(2)}</div><div class="pp p2">${lab(1)}</div><div class="pp p3">${lab(0)}</div><div class="fr"><svg class="edge"><path/></svg><div class="nm">${esc(f.name)}</div><div class="ct">${pad(cs.length)} ITEMS</div><div class="no">W/${pad(i+1)}</div><button class="dot" aria-label="更多"><svg class="m"><use href="#i-more"/></svg><svg class="a"><use href="#i-plus"/></svg></button></div></div><div class="ft"><span class="ty">${esc(f.type)}</span><span class="tm">${cs.length?ago(cs[0].updated):'还是空的'}</span></div>`;
const el=w.querySelector('.fd');el.style.setProperty('--t',t[0]);el.style.setProperty('--t2',t[1]);
el.onclick=()=>{if(el.classList.contains('open'))openFolder(f.id);else{g.querySelectorAll('.fd.open').forEach(x=>x.classList.remove('open'));el.classList.add('open')}};
el.querySelector('.dot').onclick=e=>{e.stopPropagation();if(el.classList.contains('open')){cur.fid=f.id;newCard()}else folderMenu(f.id)};
let tm=0;el.addEventListener('touchstart',()=>{tm=setTimeout(()=>{tm=0;openFolder(f.id)},550)},{passive:true});
['touchend','touchmove'].forEach(v=>el.addEventListener(v,()=>clearTimeout(tm),{passive:true}));
g.appendChild(w)});shape()}/* 段6 v0.4 分类页卡片，覆盖前面同名函数 */
function drawStack(list,msg){const st=$('dstack');st.innerHTML='';
if(!list.length){st.innerHTML=`<div class="empty">${msg}</div>`;return}
const n=list.length;
list.forEach((c,i)=>{const t=TONES[n<2?0:Math.round(i/(n-1)*(TONES.length-1))];
const el=document.createElement('div');el.className='sc'+(t[2]?' dk':'');
el.style.background=`linear-gradient(165deg,${t[0]},${t[1]})`;el.style.color=t[2]?'#f3f3f5':'#141417';
const txt=strip(c.body),dt=new Date(c.updated);
el.innerHTML=`<div class="nb"><b>${pad(i+1)}</b><small>CARD_${pad(i+1)}</small></div><div class="t">${esc(c.title||'未命名')}</div><div class="meta"><span>${txt.replace(/\s/g,'').length} 字</span><span>${dt.getMonth()+1}.${dt.getDate()}</span></div><div class="p">${esc(txt.slice(0,90)||'还是空白的，点箭头进去写')}</div><button class="gobtn" aria-label="打开编辑"><svg><use href="#i-arrow"/></svg></button>`;
el.onclick=()=>{if(el.classList.contains('up'))openCard(c.id);else{st.querySelectorAll('.sc.up').forEach(x=>x.classList.remove('up'));el.classList.add('up')}};
el.querySelector('.gobtn').onclick=e=>{e.stopPropagation();openCard(c.id)};
st.appendChild(el)})}
/* 段7 v0.5 主页，覆盖前面同名函数 */
function shape(){document.querySelectorAll('.fd').forEach(el=>{const w=el.offsetWidth;if(!w)return;
const b=fpath(w,164,Math.round(w*.34),14),f=fpath(w,128,Math.round(w*.48),14);
el.querySelector('.bk').style.clipPath=`path("${b}")`;
const fr=el.querySelector('.fr');fr.style.clipPath=`path("${f}")`;
const s=fr.querySelector('.edge');s.setAttribute('viewBox',`0 0 ${w} 128`);s.firstChild.setAttribute('d',f)})}
function renderHome(){const d=S.draft,has=d&&(d.title||strip(d.body));
const rec=S.cards.slice().sort((a,b)=>b.updated-a.updated).slice(0,8);
const fn=id=>{const f=S.folders.find(x=>x.id===id);return f?f.name:''};
$('draftbox').innerHTML=(has
?`<div class="draft" onclick="openDraft()"><div class="lb">CONTINUE · 上次编辑</div><div class="tt">${esc(d.title||'未命名')}</div><div class="sb">${esc(strip(d.body).slice(0,36)||'接着写下去吧')}</div><span class="go2">继续编辑<svg><use href="#i-arrow"/></svg></span></div>`
:`<div class="draft" onclick="newCard()"><div class="lb">START · 上次编辑</div><div class="tt">还没有草稿</div><div class="sb">写到一半返回，它会停在这里等你</div><span class="go2">新建角色卡<svg><use href="#i-plus"/></svg></span></div>`)
+(rec.length?`<div class="rh">最近编辑<small>RECENT ${pad(rec.length)}</small></div><div class="rs">${rec.map((c,i)=>`<div class="rc" onclick="openCard('${c.id}')"><b>${pad(i+1)}</b><span>${esc(c.title||'未命名')}</span><small>${esc(fn(c.fid))}</small></div>`).join('')}</div>`:'');
$('home').querySelector('.sec h2').innerHTML=`我的世界<small>${pad(S.folders.length)} WORLDS · ${pad(S.cards.length)} CARDS</small>`;
const g=$('fgrid');g.innerHTML='';
S.folders.forEach((f,i)=>{const cs=S.cards.filter(c=>c.fid===f.id).sort((a,b)=>b.updated-a.updated);
const t=TINT[f.type]||['#d3d5db','rgba(150,150,165,.28)'];
const lab=k=>cs[k]?`<span>${esc(cs[k].title)}</span><i>${pad(k+1)}</i>`:'<span></span>';
const w=document.createElement('div');
w.innerHTML=`<div class="fd"><div class="bk"></div><div class="pp p1">${lab(2)}</div><div class="pp p2">${lab(1)}</div><div class="pp p3">${lab(0)}</div><div class="fr"><svg class="edge"><path/></svg><div class="nm">${esc(f.name)}</div><div class="ct">${pad(cs.length)} ITEMS</div><div class="no">W/${pad(i+1)}</div><button class="dot" aria-label="更多"><svg class="m"><use href="#i-more"/></svg><svg class="a"><use href="#i-plus"/></svg></button></div></div><div class="ft"><span class="ty">${esc(f.type)}</span><span class="tm">${cs.length?ago(cs[0].updated):'还是空的'}</span></div>`;
const el=w.querySelector('.fd');el.style.setProperty('--t',t[0]);el.style.setProperty('--t2',t[1]);
el.onclick=()=>{if(el.classList.contains('open'))openFolder(f.id);else{g.querySelectorAll('.fd.open').forEach(x=>x.classList.remove('open'));el.classList.add('open')}};
el.querySelector('.dot').onclick=e=>{e.stopPropagation();if(el.classList.contains('open')){cur.fid=f.id;newCard()}else folderMenu(f.id)};
let tm=0;el.addEventListener('touchstart',()=>{tm=setTimeout(()=>{tm=0;openFolder(f.id)},550)},{passive:true});
['touchend','touchmove'].forEach(v=>el.addEventListener(v,()=>clearTimeout(tm),{passive:true}));
g.appendChild(w)});shape()}
