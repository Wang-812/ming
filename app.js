/* Ming v0.2 style.css 段1 */
:root{--bg:#f4f4f6;--card:#fff;--ink:#141417;--ink2:#6e6e76;--ink3:#a8a8af;--line:#ebebef;--dark:rgba(22,22,25,.92)}
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
button,input,select{font:inherit;color:inherit;background:none;border:none;outline:none}
body{height:100vh;overflow:hidden;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"PingFang SC","Noto Sans CJK SC",sans-serif}
body.serif #ebody,body.serif #etitle,body.serif .sc .p{font-family:"Noto Serif CJK SC","Source Han Serif SC","Songti SC",serif}
svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
.page{position:fixed;inset:0;overflow-y:auto;padding:0 20px 140px;animation:fade .35s ease}
.page.hide,.edt.hide{display:none}
@keyframes fade{from{opacity:0;transform:translateY(10px)}}
.top{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 38px) 0 14px}
h1{font-size:36px;font-weight:800;letter-spacing:-.6px;line-height:1.2}
.sub{color:var(--ink2);font-size:15px;margin:6px 0 22px}
.ico{width:44px;height:44px;border-radius:50%;background:#e9e9ed;display:flex;align-items:center;justify-content:center;color:#3a3a41}
.ico.sm{width:36px;height:36px}
.ico.sm svg{width:18px;height:18px}
.sec{display:flex;align-items:center;justify-content:space-between;margin:32px 2px 18px}
.sec h2{font-size:20px;font-weight:700}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:30px 14px}
.fd{position:relative;height:186px}
.fd:before{content:"";position:absolute;left:12%;right:12%;bottom:-12px;height:24px;border-radius:50%;background:rgba(30,30,45,.2);filter:blur(12px)}
.fd .bk{position:absolute;left:0;right:0;bottom:0;height:150px;border-radius:16px;background:linear-gradient(175deg,#fbfbfc,var(--t,#d6d7dc) 75%)}
.fd .pp{position:absolute;left:7%;right:7%;top:50px;height:112px;border-radius:12px;padding:8px 11px;font-size:10px;font-weight:600;letter-spacing:1.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 -3px 12px rgba(0,0,0,.1);transition:transform .55s cubic-bezier(.2,.9,.25,1.12)}
.fd .p1{background:linear-gradient(160deg,#2c2d33,#4a4b52);color:#cfcfd6;transform:translateY(2px)}
.fd .p2{background:linear-gradient(160deg,#c8cbd2,#eceef2);color:#4a4a52;transform:translateY(9px)}
.fd .p3{background:linear-gradient(160deg,#fff,#f1f2f5);color:#5a5a62;transform:translateY(16px)}
.fd.open .p1{transform:translate(-6%,-60px) rotate(-5deg)}
.fd.open .p2{transform:translate(4%,-46px) rotate(4deg)}
.fd.open .p3{transform:translate(0,-30px) rotate(-1deg)}
.fd .fr{position:absolute;left:0;right:0;bottom:0;height:118px;border-radius:16px;background:radial-gradient(120% 90% at 90% 115%,var(--t2,transparent),transparent 62%),linear-gradient(170deg,rgba(255,255,255,.86),rgba(233,235,241,.55) 58%,rgba(250,250,252,.72));-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4)}
.fd .edge{position:absolute;inset:0;width:100%;height:100%;stroke:rgba(255,255,255,.95);stroke-width:2}
.fd .nm{position:absolute;left:14px;right:12px;top:30px;font-size:17px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fd .ct{position:absolute;left:14px;top:55px;font-size:12px;color:var(--ink2);font-family:ui-monospace,monospace}
.fd .ty{position:absolute;left:12px;bottom:12px;background:var(--ink);color:#fff;font-size:12px;padding:5px 12px;border-radius:11px}
.fd .dot{position:absolute;right:10px;bottom:10px;width:34px;height:34px;border-radius:11px;background:rgba(255,255,255,.85);box-shadow:0 3px 10px rgba(0,0,0,.08);display:flex;align-items:center;justify-content:center;color:#3a3a41;transition:background .3s,color .3s}
.fd .dot svg{width:18px;height:18px}
.fd .dot .a,.fd.open .dot .m{display:none}
.fd.open .dot .a{display:block}
.fd.open .dot{background:var(--ink);color:#fff}
/* 段2 主页与分类页 */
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
st.appendChild(el)})}
/* 段3 我的与编辑器 */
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
function cmd(c,v){document.execCommand(c,false,v??null);$('ebody').focus()}
/* 段4 操作与启动 */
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
