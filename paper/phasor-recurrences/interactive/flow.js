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
const plot = document.querySelector('svg');
function draw() {
  const groups = new Map();
  for (const step of document.querySelector('input:checked').value.split(',').map(Number)) {
    groups.set(step, (groups.get(step) || 0) + 1);
  }
  let sums = [0];
  for (const [length, n] of groups) {
    sums = sums.flatMap(s => Array.from({length:n+1}, (_, k) => s + (n-2*k)*length));
  }
  const positive = sums.filter(x => x>0).sort((a,b)=>a-b);
  const unique = [...new Set(positive)];
  const zero = sums.filter(x => x===0).length;
  plot.innerHTML = '<line x1="8" y1="74" x2="332" y2="74"/>';
  for (const x of unique) {
    const count = positive.filter(s => s===x).length;
    const cx = 10 + x*18;
    plot.innerHTML += '<text x="'+cx+'" y="94">'+x+'</text>';
    for (let i=0; i<count; i++) {
      plot.innerHTML += '<circle cx="'+cx+'" cy="'+(61-18*i)+'" r="7" class="'+(count>1?'multiple':'')+'"/>';
    }
  }
  plot.setAttribute('aria-label', 'Positive sums with repetitions: '+positive.join(', '));
  document.querySelector('output').textContent = unique.length+' distinct positive sums. Of the '+
    sums.length+' choices, '+zero+' give zero. The minimum width is ('+sums.length+' − '+zero+') / 2 = '+
    positive.length+'. The theorem also requires at least '+(positive.length+1)+' terms are needed.';
}
document.querySelector('fieldset').addEventListener('change',draw);
draw();
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#proof-thm:width';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}
