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
const rows=[0,1];
const grid=document.getElementById('signs');
const buttons=[];
const sums=[];
for (let r=0;r<2;r++) {
  buttons[r]=[16,8,4,2,1].map(w=>{
    const b=document.createElement('button');
    b.onclick=()=>{rows[r]^=w; draw()};
    grid.append(b);
    return {b,w};
  });
  sums[r]=document.createElement('strong');
  grid.append(sums[r]);
}
function draw(){
  let d=0;
  for(let r=0;r<2;r++){
    sums[r].textContent=31-2*rows[r];
    for(const {b,w} of buttons[r]){
      const differs=!!((rows[0]^rows[1])&w);
      if(!r && differs)d++;
      b.classList.toggle('different',differs);
      b.textContent=(rows[r]&w?'−':'+')+w;
      b.setAttribute('aria-label','Row '+(r+1)+', '+(rows[r]&w?'negative ':'positive ')+w+'. Change sign');
    }
  }
  const pair=d===1||d===5;
  document.querySelector('output').textContent='Labels '+rows.join(' and ')+'. '+d+
    (d===1?' sign differs. ':' signs differ. ')+'The pairing is '+Number(pair)+
    (d===3?'. Opposite parity alone does not suffice.':'. It is one exactly at distances one and five.');
}
document.getElementById('three').onclick=()=>{rows[1]=rows[0]^7;draw()};
document.getElementById('opposite').onclick=()=>{rows[1]=31-rows[0];draw()};
draw();
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#prop:marked-lattice';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}
