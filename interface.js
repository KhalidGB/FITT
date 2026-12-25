let actions, latest;
export function initInterface(api) {
  actions=api;
  document.body.dataset.theme='gear';
  document.documentElement.lang='en';
  document.documentElement.dir='ltr';
}
export function updateStudio(state) { latest=state; }
export function recordExtras() {}
export function showPiece(item) {
  const dialog=document.createElement('dialog');
  dialog.className='piece-dialog';
  const title=document.createElement('h2');title.textContent=item.n || item.c;
  const image=document.createElement('img');image.src=item.src;image.alt='';
  const controls=document.createElement('div');controls.className='studio-actions';
  const close=()=>{dialog.close();dialog.remove();};
  function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;controls.append(b);}
  button(latest?.dirty.includes(item.id)?'Mark clean':'Mark dirty',()=>{actions.toggleDirty(item.id);close();});
  button('Remove',()=>{if(confirm('Remove this piece from the closet?')){actions.removePiece(item.id);close();}});
  button('Close',close);
  dialog.append(title,image,controls);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);dialog.showModal();
}
