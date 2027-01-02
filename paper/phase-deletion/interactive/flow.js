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
// Generated from interactive/figure.js by make standalone.
'use strict';
function parityDiagram(){
  const box=document.createElement('div');
  box.className='figure-body';
  box.innerHTML=`<p>Choose the input bits in each parity. Try removing the third bit from what the receiver knows.</p>
<table data-part="masks">
<thead><tr><th scope="col">Parity</th><th scope="col">First</th><th scope="col">Second</th><th scope="col">Third</th></tr></thead>
<tbody></tbody>
</table>
<section aria-live="polite">
<div class="figure-result">
<h2 data-part="verdict"></h2>
<p data-part="reason"></p>
</div>
<table data-part="witness"><thead><tr><th>Input</th><th>Sent</th><th>Known</th><th>Wanted</th></tr></thead><tbody></tbody></table>
<p data-part="span"></p>
</section>
<p class="figure-controls"><button type="button" data-part="reset">Reset</button></p>`;
  const get=name=>box.querySelector('[data-part="'+name+'"]');
  let selection;
  const names = ['Sent','Known','Wanted'];
  const rows = names.map(name => {
    const row = get('masks').tBodies[0].insertRow();
    row.innerHTML = '<th scope="row">'+name+'</th>';
    return ['first','second','third'].map(bit => {
      const cell = row.insertCell();
      cell.innerHTML = '<label style="display:grid;place-items:center;min-height:2.5em"><input style="width:1.25em;height:1.25em" type="checkbox" aria-label="'+name+' parity, '+bit+' bit"></label>';
      const input = cell.querySelector('input');
      input.onchange = refresh;
      return input;
    });
  });
  const bits = x => x.toString(2).padStart(3,'0');
  const parity = v => (v ^ (v >> 1) ^ (v >> 2)) & 1;
  function refresh(){
    const [s,k,w] = rows.map(row => row.reduce((a,b) => 2*a + Number(b.checked),0));
    selection = [s,k,w];
    const span = [0,s,k,s^k];
    const i = span.indexOf(w);
    get('verdict').textContent = i < 0 ? 'Two inputs give different answers' : 'The receiver can decode';
    get('verdict').parentElement.classList.toggle('figure-warm',i < 0);
    get('span').textContent = 'Recoverable masks (1 selects a bit): '+[...new Set(span)].map(bits).join(', ')+'.';
    get('witness').hidden = i >= 0;
    if (i >= 0) {
      get('reason').textContent = ['The answer is always zero.','Use the transmitted bit.','Use the known bit.','Add the sent and known bits modulo two.'][i];
      return;
    }
    const v = [1,2,3,4,5,6,7].find(x => !parity(s&x) && !parity(k&x) && parity(w&x));
    get('reason').textContent = 'The receiver sees the same pair of bits in both cases.';
    const body = get('witness').tBodies[0];
    body.replaceChildren();
    for (const x of [0,v]){
      const row = body.insertRow();
      for (const value of [bits(x),parity(s&x),parity(k&x),parity(w&x)]) row.insertCell().textContent = value;
      row.lastElementChild.className = 'figure-warm';
    }
  }
  function set(masks){
    rows.forEach((row,i)=>row.forEach((input,j)=>{input.checked=Boolean(masks[i] & (4 >> j))}));
    refresh();
  }
  const reset=()=>set([6,3,5]);
  get('reset').onclick=reset;
  reset();
  return {box,save:()=>selection.slice(),restore:set};
}
const PUBLIC=true;
const standaloneParity=document.querySelector('[data-parity-page]');
if(standaloneParity){
  if(PUBLIC){
    const style=document.createElement('link');
    style.rel='stylesheet';
    style.href='../../proof/reader.css';
    document.head.append(style);
    document.getElementById('proof').href='../../read/#ex:decoding';
    try{
      document.documentElement.dataset.theme=parent.document.documentElement.dataset.theme||localStorage.theme||'atlas';
    }catch{}
  }
  standaloneParity.append(parityDiagram().box);
}
