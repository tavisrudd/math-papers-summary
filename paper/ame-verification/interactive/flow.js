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
const get = id => document.getElementById(id);
const weight = get('weight');
const x = p => 55 + 272 * p;
const y = risk => 140 - 6000 * (risk - .15);
const two = p => p / 6 + (1 - p) * 5 / 32;
const mix = p => p * 3 / 20 + (1 - p) * 427 / 2560;
for (const [name, law] of [['two', two], ['mix', mix]]) {
  get(name).setAttribute('d', 'M55 ' + y(law(0)) + 'L327 ' + y(law(1)));
}
function update() {
  const numerator = Number(weight.value);
  const p = numerator / 209;
  const risk = Math.max(two(p), mix(p));
  const fraction = numerator + '/209';
  get('fraction').textContent = fraction;
  weight.setAttribute('aria-valuetext', fraction);
  get('cursor').setAttribute('d', 'M' + x(p) + ' 14V140');
  get('point').setAttribute('cx', x(p));
  get('point').setAttribute('cy', y(risk));
  const explanation = numerator === 81 ? 'Both laws give exactly 67/418, the minimum worst-case miss.'
    : numerator < 81 ? 'The mixture of one and three errors gives the higher risk.' : 'Two errors give the higher risk.';
  get('risk').textContent = 'Worst miss ≈ ' + (100 * risk).toFixed(3) + '%. ' + explanation;
}
weight.oninput = update;
get('best').onclick = () => { weight.value = 81; update(); };
update();
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#ex:orthogonal';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}
