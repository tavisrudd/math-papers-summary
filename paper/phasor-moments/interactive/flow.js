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
const get=id=>document.getElementById(id);
const pairs=['AA','AB','AC','BB','BC','CC'];
const gcd=(a,b)=>b?gcd(b,a%b):a;
function fraction(a,b){
  const g=gcd(a,b);
  return g===b?String(a/b):a/g+'/'+(b/g);
}
function update(){
  const c=Number(get('c').value);
  get('weight').textContent=c;
  const weights=[1,4,2*c,4,4*c,c*c].map(x=>x*x);
  const total=weights.reduce((a,b)=>a+b,0);
  get('bars').replaceChildren(...pairs.map((pair,i)=>{
    const row=document.createElement('div');
    row.className='row';
    row.innerHTML=pair+'<div class="track"><div class="fill"></div></div><span>'+weights[i]+'</span>';
    row.querySelector('.fill').style.width=100*weights[i]/total+'%';
    return row;
  }));
  const means=['A','B','C'].map(letter=>fraction(weights.reduce((s,v,i)=>
    s+v*Array.from(pairs[i]).filter(x=>x===letter).length,0),total));
  get('stats').textContent='Agreement probability '+total+'/'+(3+c)**4+
    '. Given agreement, the mean counts in either batch are '+means.join(', ')+' for A, B and C.';
}
get('c').addEventListener('input',update);
update();
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#proof-lem:agreement';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}
