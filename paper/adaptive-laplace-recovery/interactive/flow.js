'use strict';
// A drawing scales with its width, and its labels would scale with it. Give
// each drawing the prose size in its own units, so that labels match the text.
const figureType=(()=>{
  // In a narrow drawing the labels give way a little before they collide, but
  // never below four fifths of the prose.
  const CROWDED=27,LEAST=.8;
  const size=svg=>{
    const box=svg.viewBox.baseVal,width=svg.getBoundingClientRect().width;
    if(!box?.width||!width)return;
    const prose=parseFloat(getComputedStyle(svg).getPropertyValue('--t'))||16;
    const full=prose*box.width/width;
    svg.style.setProperty('--svg',Math.max(LEAST*full,Math.min(full,box.width/CROWDED)).toFixed(2)+'px');
  };
  const resized=new ResizeObserver(entries=>{for(const {target} of entries)size(target)}),seen=new WeakSet();
  return root=>{
    const find=()=>{for(const svg of root.querySelectorAll('svg[viewBox]'))if(!seen.has(svg)){seen.add(svg);size(svg);resized.observe(svg)}};
    find();new MutationObserver(find).observe(root,{childList:true,subtree:true});
  };
})();
// The Reader owns the palette of same-origin embedded figures. Keep files
// opened directly or embedded on another origin under their own control.
(() => {
  if (window === parent || !new URLSearchParams(location.search).has('embed')) return;
  let host;
  try {
    host = parent.document.documentElement;
  } catch {
    return;
  }
  const root = document.documentElement;
  function followTheme() {
    const theme = host.dataset.theme === 'carbon' ? 'carbon' : 'atlas';
    root.dataset.theme = theme;
    // Chromium can paint its own canvas despite a transparent body when
    // the frame follows the OS scheme instead of the selected Reader theme.
    root.style.colorScheme = theme === 'carbon' ? 'dark' : 'light';
  }
  root.style.background = document.body.style.background = 'transparent';
  const observer = new MutationObserver(followTheme);
  function connect() {
    followTheme();
    observer.observe(host, {attributeFilter: ['data-theme']});
  }
  connect();
  addEventListener('pagehide', () => observer.disconnect());
  addEventListener('pageshow', event => { if (event.persisted) connect(); });
})();
'use strict';
const PUBLIC=true;
const byId=id=>document.getElementById(id);
const factor=x=>Math.exp(-x)-Math.exp(-2*x);
const gap=i=>factor(i/100)*factor((80-i)/100)/8;
const height=i=>132-15600*gap(i);
byId('curve').setAttribute('d',Array.from({length:81},(_,i)=>
  (i?'L':'M')+(185+1.75*i)+' '+height(i)).join(' '));
function locate(id,x,y){
  byId(id).setAttribute('cx',x);
  byId(id).setAttribute('cy',y);
}
function update(){
  const i=Number(byId('position').value),x=i/100,y=(80-i)/100;
  const a=Math.exp(-x),b=Math.exp(-y);
  const diagonal=a*b+a*a*b*b, off=a*b*b+a*a*b;
  byId('point').textContent='('+x.toFixed(2)+', '+y.toFixed(2)+')';
  byId('diag').textContent=(.5+(3*diagonal+off)/16).toFixed(6);
  byId('off').textContent=(.5+(diagonal+3*off)/16).toFixed(6);
  byId('diff').textContent=gap(i).toFixed(6);
  locate('probe',23+116*x,132-116*y);
  locate('gap',185+1.75*i,height(i));
  byId('guide').setAttribute('d','M'+(185+1.75*i)+' 132V'+height(i));
}
byId('position').addEventListener('input',update);
update();
const main=document.querySelector('main');
figureType(main);
if(PUBLIC&&frameElement){
  document.body.style.background='transparent';
  const outer=parent.document.documentElement;
  const follow=()=>{document.documentElement.dataset.theme=outer.dataset.theme||'atlas'};
  follow();
  new MutationObserver(follow).observe(outer,{attributes:true,attributeFilter:['data-theme']});
  const pane=frameElement.parentElement;
  new parent.ResizeObserver(()=>{document.body.style.fontSize=parent.getComputedStyle(pane).fontSize}).observe(pane);
  new ResizeObserver(()=>parent.postMessage({plateHeight:Math.ceil(main.getBoundingClientRect().height)},location.origin)).observe(main);
}
