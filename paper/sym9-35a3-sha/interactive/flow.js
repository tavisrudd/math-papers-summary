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
function showClass() {
  const [r,n] = ["r","n"].map(id => Number(field(id).value));
  field("rValue").textContent = r;
  field("nValue").textContent = n;
  field("nine").textContent = 'h₉ = (' + r + ', 0)';
  field("seven").textContent = 'h₇ = (' + n + ', ' + n + ')';
  field("first").textContent = -n;
  field("second").textContent = r;
  field("result").textContent = r || n ? "A nonzero pairing prevents a lift." : "The zero class lifts to zero.";
}
document.addEventListener("input", showClass);
showClass();
