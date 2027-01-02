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
const PUBLIC=true;
if (PUBLIC && parent !== window && new URLSearchParams(location.search).has('embed')) {
  document.body.classList.add('embedded');
  try {
    const host = parent.document.documentElement;
    const syncTheme = () => {
      document.documentElement.dataset.theme = host.dataset.theme || 'atlas';
    };
    syncTheme();
    new MutationObserver(syncTheme).observe(host, {attributeFilter: ['data-theme']});
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.body);
  } catch {
    // An external frame cannot read the embedding document's theme.
  }
}

function val3(n){let v=0;while(n && n%3===0){v++;n/=3}return v}
function factors(d){let f=0;for(let k=1;k<=d;k++)for(let j=1;j<k;j++)f-=val3(j);let m=Math.floor((d-1)/2), plus=0,minus=0;for(let i=1;i<=m;i++){if((d+2*i)%3===0)plus++;if((d-2*i)%3===0)minus++}return [["Non-anomalous",f,0],["E₁ (split)",f,2*m],["E₂ (nonsplit)",f,plus+minus]]}
function exact(n){return n>=0?String(3**n):`1/${3**(-n)}`}
function render(){let d=Number(document.getElementById('degree').value);document.getElementById('value').textContent=d;document.getElementById('power').textContent=2*d-1;document.getElementById('rows').innerHTML=factors(d).map(([name,f,c])=>`<tr><th scope="row">${name}</th><td>${exact(f)}</td><td>${exact(c)}</td><td>${exact(f+c)}</td></tr>`).join('')}
document.getElementById('degree').addEventListener('input',render);render();
