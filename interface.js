import { getLanguage, setLanguage, tr } from './i18n.js?v=fitt2';

let actions, latest, theme='gear', filter='all', query='', extra={}, extraLog={};
const $=id=>document.getElementById(id);
try { theme=localStorage.getItem('fitt-theme')==='studio'?'studio':'gear'; extra=JSON.parse(localStorage.getItem('fitt-extras')||'{}') || {}; extraLog=JSON.parse(localStorage.getItem('fitt-extra-log')||'{}') || {}; } catch {}
const saveExtra=()=>{try{localStorage.setItem('fitt-extras',JSON.stringify(extra));}catch{}};
export function recordExtras(date) {
  if(theme!=='studio')return;
  extraLog[date]=Object.values(extra).filter(id=>latest?.items.some(x=>x.id===id));
  try{localStorage.setItem('fitt-extra-log',JSON.stringify(extraLog));}catch{}
}
const categories=[['all','All pieces'],['tops','Tops'],['hoodies','Hoodies'],['jackets','Jackets'],['undershirts','Undershirts'],['bottoms','Bottoms'],['shoes','Shoes'],['accessories','Accessories']];
function node(tag, cls, text) {const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function button(text, fn, cls='') {const b=node('button',cls,text);b.type='button';b.onclick=fn;return b;}
function pic(item) {const im=node('img');im.src=item.src;im.alt='';im.loading='lazy';return im;}
function applyTheme() {
  document.body.dataset.theme=theme;
  $('studio').hidden=theme!=='studio';
  $('themeBtn').textContent=theme==='studio'?'Gear theme':'Studio theme';
  $('themeBtn').setAttribute('aria-pressed',String(theme==='studio'));
  $('themeBtn').title=theme==='studio'?'Gear theme':'Studio theme';
  $('langBtn').textContent=getLanguage()==='ar'?'EN':'عربي';
  $('langBtn').setAttribute('aria-label',getLanguage()==='ar'?'English':'العربية');
  requestAnimationFrame(()=>actions?.relayout());
  if(theme==='studio' && latest) drawStudio();
}
export function initInterface(api) {
  actions=api;
  const studio=node('section','studio');studio.id='studio';studio.hidden=true;
  studio.innerHTML='<div class="studio-inner"><section class="studio-hero"><div><p class="studio-kicker">Studio</p><h1>Outfit studio</h1><p>Build an outfit from your wardrobe.</p><div class="studio-actions" id="studioActions"></div></div><div class="studio-preview" id="studioPreview" aria-label="Outfit preview"></div></section><section class="studio-wardrobe"><div class="studio-heading"><h2>Your wardrobe</h2><input id="studioSearch" type="search" placeholder="Search clothes"></div><div class="studio-filters" id="studioFilters"></div><div class="studio-grid" id="studioGrid"></div></section><section class="studio-log"><h2>Today’s log</h2><p id="studioLog"></p></section></div>';
  $('app').append(studio);
  $('themeBtn').onclick=()=>{theme=theme==='gear'?'studio':'gear';try{localStorage.setItem('fitt-theme',theme);}catch{};api.relayout();applyTheme();};
  $('langBtn').onclick=()=>{setLanguage(getLanguage()==='ar'?'en':'ar');applyTheme();};
  $('studioSearch').oninput=e=>{query=e.target.value.toLowerCase().trim();drawGrid();};
  applyTheme();
}
export function updateStudio(state) {latest=state;if(theme==='studio' && $('studio'))drawStudio();}
export function showPiece(item) {
  const dialog=node('dialog','piece-dialog');
  const title=node('h2','',item.n || item.c), image=pic(item);
  const close=()=>{dialog.close();dialog.remove();};
  const controls=node('div','studio-actions');
  controls.append(
    button(latest?.dirty.includes(item.id)?'Mark clean':'Mark dirty',()=>{actions.toggleDirty(item.id);close();}),
    button('Remove',()=>{if(confirm(tr('Remove this piece from the closet?'))){actions.removePiece(item.id);close();}}),
    button('Close',close)
  );
  dialog.append(title,image,controls);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);dialog.showModal();
}
function drawStudio() {
  if(!latest)return;
  const a=$('studioActions');a.replaceChildren();
  const spin=button('Random outfit',()=>actions.spin(),'studio-primary');spin.disabled=latest.spinning;
  const wear=button('Wear today',()=>actions.wear());wear.disabled=latest.spinning || !latest.top || !latest.bottom;
  const view=button('View outfit',()=>actions.openFit());view.disabled=wear.disabled;
  a.append(spin,wear,view,button('+ Add clothes',()=>actions.openDlg()));
  const preview=$('studioPreview');preview.replaceChildren();
  for(const it of [latest.top,latest.bottom,...Object.values(extra).map(id=>latest.items.find(x=>x.id===id)).filter(Boolean)].filter(Boolean)) {
    const tile=node('div','studio-preview-tile');tile.append(pic(it),node('span','',it.n || it.c));preview.append(tile);
  }
  drawGrid();
  const d=new Date(),key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const log=latest.log[key];
  $('studioLog').textContent=log?[...log,...(extraLog[key]||[])].map(id=>latest.items.find(x=>x.id===id)?.n || id).join(' + '):'No outfit logged today.';
}
function drawGrid() {
  if(!latest || !$('studioGrid'))return;
  const filters=$('studioFilters');filters.replaceChildren();
  for(const [id,label] of categories) {
    const b=button(label,()=>{filter=id;drawGrid();});b.setAttribute('aria-pressed',String(filter===id));filters.append(b);
  }
  const grid=$('studioGrid');grid.replaceChildren();
  const list=latest.items.filter(x=>{
    const cat=x.category || (x.k==='top'?'tops':x.k==='bot'?'bottoms':x.k==='shoe'?'shoes':'accessories');
    return (filter==='all'||cat===filter) && (!query || [x.n,x.nAr,x.c].some(s=>s?.toLowerCase().includes(query)));
  });
  if(!list.length){grid.append(node('p','', 'No pieces in this category.'));return;}
  for(const it of list) {
    const chosen=latest.top?.id===it.id || latest.bottom?.id===it.id || Object.values(extra).includes(it.id);
    const card=node('article','studio-card'), select=button('',()=>{
      if(it.k==='top') actions.gotoIds(it.id,undefined);
      else if(it.k==='bot') actions.gotoIds(undefined,it.id);
      else {const k=it.category || it.k;if(extra[k]===it.id)delete extra[k];else extra[k]=it.id;saveExtra();drawStudio();}
    },'studio-select');
    select.setAttribute('aria-pressed',String(chosen));select.append(pic(it),node('strong','',it.n || it.c),node('span','',chosen?'Selected':'Select'));
    const controls=node('div','studio-card-actions');
    controls.append(button(latest.dirty.includes(it.id)?'Mark clean':'Mark dirty',()=>actions.toggleDirty(it.id)),button('Details',()=>showPiece(it)));
    card.append(select,controls);grid.append(card);
  }
}
