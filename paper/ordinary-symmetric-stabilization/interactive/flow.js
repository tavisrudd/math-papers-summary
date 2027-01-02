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

const field = id => document.getElementById(id);
function compareDepths() {
  const s = Number(field("depth").value);
  field("step").max = s;
  const d = Number(field("step").value);
  field("depthValue").textContent = s;
  field("stepValue").textContent = d;
  field("factors").textContent = d === s ? "9, 9, 9, 3, 3, 3" : "9, 9, 9, 3, 3";
  field("order").textContent = d === s ? "19,683" : "6,561";
  field("result").textContent = d === s
    ? "The last quotient makes the Kummer unit a coboundary. The kernel gains a factor of three."
    : "Both kernels have order 3⁸. Move the step to " + s + " to reach the nonsplit target.";
}
document.addEventListener("input", compareDepths);
compareDepths();
