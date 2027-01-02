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
  new ResizeObserver(() => parent.postMessage(
    {plateHeight: document.body.offsetHeight}, location.origin
  )).observe(document.body);
}
const readingField = id => document.getElementById(id);
function updateReadings() {
  const d = Number(readingField('rank').value);
  readingField('places').max = d;
  const s = Number(readingField('places').value);
  const full = Math.max(0, d - 24*s);
  const one = d - s;
  for (const [id, value] of Object.entries({d, s, full, one})) {
    readingField(id).value = value;
  }
  readingField('vectors').style.width = (100*full/d) + '%';
  readingField('scalars').style.width = (100*one/d) + '%';
  readingField('result').value = s === d
    ? 'The theorem gives exact recovery here for a suitable choice of places.'
    : full > 0
      ? 'Even full vectors cannot detect the lattice. They require at least ' +
        Math.ceil(d/24) + (d <= 24 ? ' place.' : ' places.')
      : 'Full vectors meet the necessary count. Scalar recovery is still impossible.';
}
document.addEventListener('input', updateReadings);
updateReadings();
