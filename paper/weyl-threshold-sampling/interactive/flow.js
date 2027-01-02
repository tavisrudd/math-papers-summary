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
const main=document.querySelector('main');
const byId=id=>document.getElementById(id);
const lists=[[0,2,2,2],[1,1,1,3]];
const x=i=>34+68*i, y=t=>167-21*t;
function mark(group,name,attrs,label){
  const node=document.createElementNS('http://www.w3.org/2000/svg',name);
  for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
  if(label!==undefined)node.textContent=label;
  group.append(node);
  return node;
}
for(const t of [0,3,4,5,6]){
  mark(byId('grid'),'line',{x1:x(0),x2:x(4),y1:y(t),y2:y(t)});
  mark(byId('grid'),'text',{x:22,y:y(t)+5},t);
}
// At j=m+i each block contributes min(i,offset) above its baseline m.
const sums=lists.map(offsets=>Array.from({length:5},(_,i)=>
  offsets.map(offset=>Math.min(i,offset)).reduce((a,b)=>a+b)));
for(const [r,values] of sums.entries()){
  const group=document.querySelector(r? 'g.second':'g.first');
  mark(group,'polyline',{points:values.map((t,i)=>x(i)+','+y(t)).join(' '),
    fill:'none',stroke:'currentColor','stroke-width':r?2:3,'stroke-dasharray':r?'6 5':'none'});
  values.forEach((t,i)=>mark(group,'circle',{cx:x(i),cy:y(t),r:r?6:3.5,
    stroke:'currentColor',fill:r?'none':'currentColor','stroke-width':2}));
}
function choose(i){
  byId('cursor').setAttribute('d','M'+x(i)+' 28V177');
  buttons.forEach((button,k)=>button.setAttribute('aria-pressed',String(k===i)));
  lists.forEach((offsets,r)=>{
    byId('terms'+r).textContent=offsets.map(v=>Math.min(i,v)).join(' + ')+' = '+sums[r][i];
  });
  const gap=sums[0][i]-sums[1][i];
  byId('difference').textContent=gap>0?'+'+gap:String(gap).replace('-','−');
}
const buttons=sums[0].map((_,i)=>{
  const button=document.createElement('button');
  button.type='button';
  button.textContent=i?'m+'+i:'m';
  button.addEventListener('click',()=>choose(i));
  byId('cuts').append(button);
  return button;
});
choose(1);
figureType(main);
if(PUBLIC&&frameElement){
  const outer=parent.document.documentElement;
  const follow=()=>{document.documentElement.dataset.theme=outer.dataset.theme||'atlas'};
  follow();
  new MutationObserver(follow).observe(outer,{attributes:true,attributeFilter:['data-theme']});
  const pane=frameElement.parentElement;
  new parent.ResizeObserver(()=>{document.body.style.fontSize=parent.getComputedStyle(pane).fontSize}).observe(pane);
  new ResizeObserver(()=>parent.postMessage({plateHeight:Math.ceil(main.getBoundingClientRect().height)},location.origin)).observe(main);
}
