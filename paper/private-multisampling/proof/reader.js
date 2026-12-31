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
'use strict';
// Symbols in formulas, the cards that define them, and the popup. The Reader and the proof explorer share this.
// scopesOf(node) lists the places whose definitions hold at a node, from the widest to the innermost.
const symbolSelector='[data-symbol]';
// Links to a result or a source among the connections.
const nodeSelector='a[href*="#node/"]';
// A menu may grow to the bottom of the window, or of the pane that clips it. It scrolls only beyond that.
function fitMenu(box,pane,margin=12){
  const clipped=pane&&getComputedStyle(pane).overflowY!=='visible';
  const bottom=Math.min(innerHeight,clipped?pane.getBoundingClientRect().bottom:innerHeight);
  box.style.maxHeight=Math.max(160,bottom-box.getBoundingClientRect().top-margin)+'px';
}
function createNotation(symbols,macros){
const element=(tag,text,cls)=>Object.assign(document.createElement(tag),{textContent:text},cls&&{className:cls});
const debugKey='paper-desk:symbol-check';
let debug=false;
try{debug=localStorage.getItem(debugKey)==='on'}catch{}
const visible=entry=>entry?.state==='reviewed'||(debug&&!!entry);
const reviewLabel=entry=>entry.state+(entry.fault?' · '+entry.fault:'');
function syncTarget(target){
  const id=target.dataset.notationSymbol;
  const entry=symbols[id];
  const active=visible(entry);
  if(active){
    target.dataset.symbol=id;
    target.setAttribute('aria-label',entry.title+(entry.state==='reviewed'?'':' · '+reviewLabel(entry)));
  }else{
    delete target.dataset.symbol;
    target.removeAttribute('aria-label');
    target.classList.remove('matching','listed');
  }
  target.classList.toggle('notation-pending',active&&entry.state!=='reviewed');
  if(target.classList.contains('diagram-symbol'))target.hidden=!active;
}
function setDebug(on){
  debug=on;
  try{if(on)localStorage.setItem(debugKey,'on');else localStorage.removeItem(debugKey)}catch{}
  for(const target of document.querySelectorAll('[data-notation-symbol]'))syncTarget(target);
}
const definitions=new Map();
symbols.forEach((entry,i)=>{
  if(!definitions.has(entry.scope))definitions.set(entry.scope,new Map());
  for(const form of entry.forms)definitions.get(entry.scope).set(form,i);
});
function identify(target,scope,spelling){
  const id=definitions.get(scope)?.get(spelling);
  if(id===undefined)return false;
  const entry=symbols[id];
  target.dataset.notationSymbol=id;
  target.dataset.form=entry.forms.indexOf(spelling);
  syncTarget(target);
  return true;
}
const rawMath=new Map();
const skipped=new RegExp('^(?:'+[
  '\\\\begin\\{array\\}(?:\\[[^\\]]*\\])?\\{(?:[^{}]|\\{[^{}]*\\})*\\}', '\\\\(?:begin|end|tag|label|hspace|vspace|phantom|href)\\*?\\{[^{}]*\\}',
  '\\\\(?:text(?:up|it|bf|rm|sf|tt|normal)?|[mh]box|operatorname\\*?|math(?:rm|bb|cal|sf|bf|frak|it|tt|scr))(?:\\{(?:[^{}]|\\{[^{}]*\\})*\\}|\\s+[A-Za-z])',
  '\\\\(?:m?kern|m?skip|hskip|raisebox|rule)\\s*-?[0-9.]+\\s*[a-z]{2}', '\\\\\\\\\\[[^\\]]*\\]', '\\\\rm\\s+[A-Za-z]+', '\\\\[a-zA-Z]+', '\\\\[^a-zA-Z]'
].join('|')+')');
const onOperator=/(?:\\(?:otimes|oplus|boxtimes|times|cong|simeq|sim|sum|prod|int|bigoplus)|\||\\operatorname\{[a-zA-Z]+\}(?:\^(?:[0-9]|\{[0-9]+\}))?)_$/;
function markNotation(block,scopesOf){
  const walker=document.createTreeWalker(block,NodeFilter.SHOW_TEXT);
  for(let node;node=walker.nextNode();){
    if(!node.data.includes('\\(')&&!node.data.includes('\\['))continue;
    const scope=new Map();
    for(const place of scopesOf(node))for(const [form,i] of definitions.get(place)||[])scope.set(form,i);
    if(!scope.size)continue;
    const forms=[...scope.keys()].sort((a,b)=>b.length-a.length);
    function decorate(source){
      let tex='';
      for(let i=0;i<source.length;){
        const rest=source.slice(i);
        const form=forms.find(f=>{
          // A subscript belongs to the name before it, unless it stands on an operator as in \\otimes_\\Q or \\sum_d.
          if(!rest.startsWith(f)||source[i-1]==='_'&&!onOperator.test(source.slice(0,i)))return false;
          const after=rest[f.length]||'';
          // The d of a differential such as dx is not a symbol.
          if(f==='d'&&/[a-zA-Z]/.test(after)&&(source.includes('\\int')||source.slice(0,i).endsWith('\\,')))return false;
          // A run of letters in a formula is a product, so each letter is a symbol of its own.
          // Only a control word such as \\tau would swallow the letters after it.
          return after!=='_'&&!(/\\[a-zA-Z]+$/.test(f)&&/[a-zA-Z]/.test(after));
        });
        if(form){
          const id=scope.get(form);
          // Attach both scripts to the same base in expressions like C_6^2.
          const power=form.includes('_')?rest.slice(form.length).match(/^\^(?:\{[^{}]*\}|[0-9])/)?.[0]:'';
          // In a spelling such as f(X) the argument keeps its own definition.
          const argument=form.match(/^(.+)\(([a-zA-Z]+)\)$/);
          const token=argument&&[...argument[2]].every(letter=>scope.has(letter))?argument[1]:form+(power||'');
          tex+='{\\htmlData{symbol='+id+',form='+symbols[id].forms.indexOf(form)+'}{'+token+'}}';
          i+=token.length;
        }else{
          // Skip what is not a symbol: names set upright, control words, environments with their columns, and lengths.
          const token=rest.match(skipped)?.[0]||rest[0];
          // Words set inside a formula may hold formulas of their own.
          tex+=/^\\(?:text|[mh]box)/.test(token)?token.replace(/(\\\(|\$)([\s\S]*?)(\\\)|\$)/g,(_,open,inner,close)=>open+decorate(inner)+close):token;i+=token.length;
        }
      }
      if(tex!==source)rawMath.set(tex,source);
      return tex;
    }
    node.data=node.data.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g,
      (original,inline,display)=>original.slice(0,2)+decorate(inline??display)+original.slice(-2));
  }
}
function render(block,scopesOf){
  markNotation(block,scopesOf);
  renderMathInElement(block,{macros,throwOnError:false,strict:false,
    trust:ctx=>ctx.command==='\\htmlData'&&Object.keys(ctx.attributes).length===2&&
      /^\d+$/.test(ctx.attributes['data-symbol'])&&/^\d+$/.test(ctx.attributes['data-form'])&&
      !!symbols[ctx.attributes['data-symbol']]?.forms[ctx.attributes['data-form']]});
  // Preserve the author's TeX when readers copy a formula.
  for(const el of block.querySelectorAll('annotation[encoding="application/x-tex"]')){
    const original=rawMath.get(el.textContent);
    if(original)el.textContent=original;
  }
  rawMath.clear();
  for(const el of block.querySelectorAll(symbolSelector)){
    el.dataset.notationSymbol=el.dataset.symbol;
    syncTarget(el);
  }
  // A browser may break a line between a formula and the punctuation after it. Keep them together,
  // and let the formula break between its parts as before.
  for(const el of block.querySelectorAll('.math.inline:has(.katex)')){
    const after=el.nextSibling,marks=after?.nodeType===3&&after.data.match(/^[-.,;:!?)\]’”]+/)?.[0];
    if(!marks)continue;
    after.data=after.data.slice(marks.length);
    el.append(marks);
    el.classList.add('closed');
    for(const part of [...el.querySelectorAll('.katex-html>.base')].slice(0,-1))part.after(document.createElement('wbr'));
  }
}
// The card of a definition. follow(entry) opens its source.
function definitionBox(entry,spelling,href,follow,scopesOf){
  const box=element('div','','definition');
  const title=element('h3',entry.title);
  const notation=element('span','');
  if(spelling)katex.render(spelling,notation,{macros});
  title.prepend(notation,' ');
  box.append(element('small',entry.frame+(spelling?' · Notation':'')));
  if(spelling)box.append(title);
  if(entry.state!=='reviewed')box.append(element('p',reviewLabel(entry),'notation-status'));
  box.append(element('p',entry.kind,'kind'),
    element('p',entry.meaning),...(entry.limits?[element('p',entry.limits,'limits')]:[]));
  const footer=element('small',''),see=element('a','See '+entry.origin);
  see.href=href;
  see.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();e.stopPropagation();
    follow(entry);
  };
  footer.append(see);
  box.append(footer);
  for(const part of box.querySelectorAll('p'))part.textContent=part.textContent.replace(/\$([^$]+)\$/g,'\\($1\\)');
  render(box,scopesOf);
  return box;
}
return {symbols,identify,render,definitionBox,visible,reviewLabel,setDebug,get debug(){return debug}};
}
// One popup beside a link or a symbol. fill(target) returns its content, or nothing when there is none to show.
function createPeek(peek,fill){
const mouse=matchMedia('(hover:hover) and (pointer:fine)');
let previewTimer,previewLink;
function preview(link){
  const content=fill(link);
  if(!content)return;
  hidePreview();
  peek.replaceChildren(...content);
  positionPreview(link);
}
function hidePreview(){
  clearTimeout(previewTimer);
  previewLink?.removeAttribute('aria-describedby');
  previewLink=null;
  peek.hidden=true;
}
function positionPreview(link){
  peek.hidden=false;peek.scrollTop=0;
  const r=link.getBoundingClientRect(),w=peek.offsetWidth,h=peek.offsetHeight;
  peek.style.left=Math.max(10,Math.min(r.left-22,innerWidth-w-10))+'px';
  // Leave the next line free where there is room, so the pointer can move down to the links on it.
  const line=Math.max(20,parseFloat(getComputedStyle(link).lineHeight)||0),room=innerHeight-r.bottom-h-18;
  peek.style.top=(room>line?r.bottom+line+12:room>0?r.bottom+8:Math.max(10,r.top-h-8))+'px';
  link.setAttribute('aria-describedby','peek');
  previewLink=link;
}
function leavePreview(){
  clearTimeout(previewTimer);
  previewTimer=setTimeout(hidePreview,240);
}
function bindPreviews(container,selector){
  container.addEventListener('pointerover',e=>{
    if(!mouse.matches||e.pointerType!=='mouse')return;
    const link=e.target.closest(selector);
    if(!link||link===previewLink)return;
    clearTimeout(previewTimer);
    previewTimer=setTimeout(()=>{if(link.isConnected&&link.matches(selector))preview(link)},170);
  });
  container.addEventListener('pointerout',e=>{
    const old=e.target.closest(selector);
    if(old&&!old.contains(e.relatedTarget))leavePreview();
  });
  container.addEventListener('scroll',hidePreview,true);
}
peek.onpointerenter=()=>clearTimeout(previewTimer);
peek.onpointerleave=leavePreview;
window.addEventListener('resize',hidePreview);
return {preview,hidePreview,bindPreviews};
}
// Names the symbols of a text in its margin, beside the line where each block first uses them. The reader switches
// it on with a box that says so. Symbol debug also checks for letters without a definition. Each choice holds for
// every Reader and explorer of the site until it is switched off.
function createMargin({container,blocks,isReady=()=>true,notation,macros,before=()=>{},after=()=>{},onDebug=()=>{}}){
const {symbols}=notation;
const element=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
const marginKey='paper-desk:margin-notation';
const boxes=new Set();
let notes=null,notesFrame=0,wanted=false;
const noteCache=new Map();
let checked=new WeakSet();
const noteSizes=new ResizeObserver(()=>scheduleNotes());
function scheduleNotes(){
  if(!notes)return;
  cancelAnimationFrame(notesFrame);
  notesFrame=requestAnimationFrame(placeNotes);
}
function markUndefined(block){
  // The titles of cited works are not part of the notation.
  if(checked.has(block)||block.closest('#references')||block.matches('#references~*'))return;
  checked.add(block);
  for(const el of block.querySelectorAll('.katex-html .mord')){
    // Upright names, operators, words and accents are not symbols.
    if(!el.childElementCount&&/^(?!\p{Lm})[\p{L}∇]\p{M}*$/u.test(el.textContent)&&
      !el.closest('[data-notation-symbol],.mop,.text,.mathrm,.textrm'))el.classList.add('undefined-symbol');
  }
}
function symbolNote(id,form){
  const key=id+' '+form;
  if(!noteCache.has(key)){
    const note=element('span',''),spelling=element('span','');
    katex.render(symbols[id].forms[form],spelling,{macros,throwOnError:false,strict:false});
    note.dataset.symbol=id;note.dataset.form=form;
    note.append(spelling,' '+symbols[id].title);
    if(symbols[id].state!=='reviewed'){
      note.classList.add('notation-pending');
      note.append(' · '+notation.reviewLabel(symbols[id]));
    }
    noteCache.set(key,note);
  }
  return noteCache.get(key).cloneNode(true);
}
function placeNotes(){
  if(!notes||!container.clientWidth)return;
  const origin=container.getBoundingClientRect().top-container.scrollTop;
  const lines=[];
  for(const [n,block] of blocks().entries()){
    if(!isReady(block))continue;
    if(notation.debug)markUndefined(block);
    const seen=new Set();
    let line;
    for(const el of block.querySelectorAll('.katex-html [data-symbol]')){
      const key=el.dataset.symbol+' '+el.dataset.form;
      if(seen.has(key))continue;
      const r=el.getBoundingClientRect();
      if(!r.width)continue;
      seen.add(key);
      const middle=(r.top+r.bottom)/2-origin;
      // Indices and fractions stay with their line.
      if(!line||Math.abs(middle-line.middle)>14)lines.push(line={middle,notes:[]});
      const note=symbolNote(el.dataset.symbol,el.dataset.form);
      note.dataset.block=n;
      line.notes.push(note);
    }
  }
  lines.sort((a,b)=>a.middle-b.middle);
  notes.style.width=parseFloat(getComputedStyle(container).paddingRight)-28+'px';
  const rows=lines.map(line=>{
    const row=element('div','');
    line.notes.forEach((note,i)=>row.append(...(i?[' · ']:[]),note));
    return row;
  });
  notes.replaceChildren(...rows);
  // A crowded line pushes the notes below it down.
  const heights=rows.map(row=>row.offsetHeight);
  let free=0;
  rows.forEach((row,i)=>{
    const top=Math.max(free,lines[i].middle-8);
    row.style.top=top+'px';
    free=top+heights[i]+1;
  });
  matchNote();
}
// Pointing at a symbol makes its note stand out, and pointing at a note makes the symbol stand out
// wherever its paragraph uses it. This holds after the notes are placed again.
let pointed=null;
function matchNote(target=pointed){
  pointed=target;
  for(const el of container.querySelectorAll('.matching'))el.classList.remove('matching');
  if(!notes||!target)return;
  const {id,form,n,fromNote}=target;
  const same=`[data-symbol="${id}"][data-form="${form}"]`;
  notes.querySelector(`${same}[data-block="${n}"]`)?.classList.add('matching');
  if(fromNote)for(const el of blocks()[n]?.querySelectorAll('.katex-html '+same)||[])el.classList.add('matching');
}
container.addEventListener('pointerover',e=>{
  if(!notes)return;
  const note=e.target.closest('.symbol-notes [data-block]'),symbol=note||e.target.closest('.katex-html [data-symbol]');
  matchNote(symbol&&{id:symbol.dataset.symbol,form:symbol.dataset.form,
    n:note?+note.dataset.block:blocks().findIndex(block=>block.contains(symbol)),fromNote:!!note});
});
container.addEventListener('pointerleave',()=>matchNote(null));
function refresh(){
  if(!notes)return;
  checked=new WeakSet();
  noteSizes.disconnect();
  for(const el of [container,...blocks()])noteSizes.observe(el);
  placeNotes();
}
function apply(){
  const on=wanted||notation.debug;
  before();
  if(on&&!notes){
    notes=element('div','');
    notes.className='symbol-notes';
    notes.setAttribute('aria-hidden','true');
    container.append(notes);
  }else if(!on&&notes){
    cancelAnimationFrame(notesFrame);
    noteSizes.disconnect();
    notes.remove();
    notes=null;
    matchNote(null);
  }
  container.classList.toggle('margin-notes',on);
  container.classList.toggle('symbol-check',notation.debug);
  after();
  if(on)refresh();
  for(const [box,isDebug] of boxes){
    if(box.isConnected)box.checked=isDebug?notation.debug:wanted;else boxes.delete(box);
  }
}
function choose(margin,debug){
  const changed=debug!==notation.debug;
  wanted=margin;
  try{if(wanted)localStorage.setItem(marginKey,'on');else localStorage.removeItem(marginKey)}catch{}
  if(changed)notation.setDebug(debug);
  apply();
  if(changed)onDebug();
}
document.addEventListener('keydown',e=>{
  if(!e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.code!=='Backquote'&&e.key!=='`')return;
  e.preventDefault();
  choose(wanted,!notation.debug);
});
return {
  schedule:scheduleNotes,refresh,
  start(){
    try{wanted=localStorage.getItem(marginKey)==='on'}catch{}
    apply();
    if(notation.debug)onDebug();
  },
  toggle(){
    const controls=element('span','');
    controls.className='notation-controls';
    for(const [isDebug,title] of [[false,'Notation in margins'],[true,'Symbol debug']]){
      // The public site does not offer it. Alt+` still switches it there.
      if(isDebug&&/(^|\.)github\.io$/.test(location.hostname))continue;
      const label=element('label',''),box=element('input','');
      label.className='margin-toggle';
      box.type='checkbox';
      box.checked=isDebug?notation.debug:wanted;
      box.onchange=()=>isDebug?choose(wanted,box.checked):choose(box.checked,notation.debug);
      boxes.add([box,isDebug]);
      label.append(box,element('span',title));
      controls.append(label);
    }
    return controls;
  }
};
}
'use strict';
// The page of one result: its statement and proof as printed, what the proof uses, what depends on it, and its sources.
// explorer.py takes the passages from the finished Reader. api comes from createReader in reader.js.
function createExplorer($,api){
  const {element,jump,sourceCard,relations}=api;
  const {results,outline,references,reading,scopes,anchors}=JSON.parse($('passages').textContent);
  const notation=createNotation(JSON.parse($('notation').textContent),profile?.macros||{});
  const {symbols}=notation;
  const subsectionScopes=new Map();
  for(const {scope,members=[]} of symbols){
    for(const member of members)subsectionScopes.set(member,scope);
  }
  function notationScopes(places){
    return places.flatMap(place=>{
      const subsection=subsectionScopes.get(place);
      return subsection&&!places.includes(subsection)?[subsection,place]:[place];
    });
  }
  const order=Object.keys(results),sources=Object.keys(nodes).filter(id=>!nodes[id].page);
  const isResult=id=>Object.hasOwn(results,id);
  // The result whose statement, or else whose proof, holds a place such as a display.
  const holds=(html,id)=>html.includes(' id="'+id+'"');
  const holder=id=>order.find(key=>holds(results[key].html,id))
    ??order.find(key=>results[key].proofs.some(proof=>proof.id===id||holds(proof.html,id)));
  const label=id=>nodeName(nodes[id]);
  const button=$('allResults'),menu=$('resultMenu'),filter=$('resultFilter'),list=$('resultList');
  const mouse=matchMedia('(hover:hover) and (pointer:fine)');

  // A passage keeps the names of its places for the lookup of symbols, without taking over the address of the page.
  function passage({html,scopes:base},box=element('div','','citation-copy')){
    box.innerHTML=html;
    syncDiagramTheme(box);
    for(const el of box.querySelectorAll('[id]')){el.dataset.place=el.id;el.removeAttribute('id')}
    for(const link of box.querySelectorAll('a[data-ref]')){
      const id=link.hash.slice(1);
      link.dataset.target=id;
      if(isResult(id))link.href=url(id);
    }
    notation.render(box,node=>{
      const around=[];
      for(let el=node.parentElement;el&&el!==box;el=el.parentElement)if(el.dataset.place)around.unshift(el.dataset.place);
      return notationScopes([...base,...around]);
    });
    return box;
  }
  function definition({dataset:{symbol,form}}){
    const entry=symbols[symbol],href=isResult(entry.source)?url(entry.source):reading+'#'+entry.source;
    return notation.definitionBox(entry,entry.forms[form],href,()=>{hidePreview();location.assign(new URL(href,document.baseURI))},()=>notationScopes(scopes[entry.scope]));
  }
  const {preview,hidePreview,bindPreviews}=createPeek($('peek'),target=>{
    if(target.hasAttribute('data-notation-symbol')&&!target.matches(symbolSelector))return;
    if(target.matches(symbolSelector))return [definition(target)];
    const id=target.dataset.target||target.hash.slice('#node/'.length);
    if(sources.includes(id))return sourceCard(nodes[id]);
    if(id===api.current)return;
    const found=results[id]||references[id];
    if(!found)return;
    const copy=passage(found);
    copy.inert=true;
    return [element('small',isResult(id)?label(id):found.title),copy];
  });
  // The statement and each open proof have their symbols named in the margin.
  const margin=createMargin({container:$('resultText'),notation,macros:profile?.macros||{},
    // A browser keeps the layout of a folded proof, so a proof counts only while it is open.
    blocks:()=>[...$('resultText').querySelectorAll('.citation-copy')].filter(el=>el.closest('details')?.open??true),
    before:()=>hidePreview()});
  const previewed='[data-symbol],[data-target],'+nodeSelector;
  for(const id of ['resultPage','connections','model'])bindPreviews($(id),previewed);
  $('reader').addEventListener('focusin',e=>{if(mouse.matches&&e.target.matches('[data-target]:focus-visible'))preview(e.target)});
  $('reader').addEventListener('focusout',hidePreview);
  // A tap shows the definition where there is no pointer to rest on the symbol.
  $('reader').addEventListener('click',e=>{
    const symbol=e.target.closest(symbolSelector);
    if(symbol&&!getSelection().toString())preview(symbol);
  });

  const isInteractive=id=>!!(profile.interactive?.includes(id)||profile.visuals?.[id]?.interactive);
  function marks(id){
    const box=element('span','','marks');
    if(hasVisual(id))box.append(element('i',isInteractive(id)?'Interactive':'Figure'));
    if(claims[id]){
      const lean=element('i','Lean');
      lean.title='Lean · '+claims[id].coverage.replaceAll('_',' ');
      box.append(lean);
    }
    return box;
  }
  function entry(id,marked){
    const link=jump(isResult(id)?id:'node/'+id,'');
    // A section or a display has no page here. It opens in the paper.
    if(nodes[id].page&&!isResult(id)){link.href=reading+'#'+id;link.dataset.target=id}
    link.dataset.id=id;
    link.append(element('span',label(id)));
    if(marked&&isResult(id))link.append(marks(id));
    return link;
  }
  function fillMenu(){
    let part;
    for(const group of [...outline,{title:'Sources and evidence',results:sources}]){
      if(group.part)part=group;
      const keys=group.results;
      if(!keys.length)continue;
      if(part){list.append(element('h2',part.title));part=null}
      if(!group.part)list.append(element('h3',group.title));
      list.append(...keys.map(id=>entry(id,true)));
    }
    if(!list.children.length)list.append(element('p','No matches.'));
    mark();
  }
  function mark(){
    for(const link of list.querySelectorAll('a')){
      if(link.dataset.id===api.current)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
    }
  }
  fillMenu();
  const {open}=searchableMenu({bar:$('walk'),button,menu,filter,list,hidePreview});
  // Left and right move between results unless the search field owns the caret.
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
    if(e.target.closest?.('input,textarea,select,[contenteditable]'))return;
    const step={ArrowLeft:$('previousResult'),ArrowRight:$('nextResult')}[e.key];
    if(!step||e.shiftKey||!menu.hidden||step.hidden)return;
    e.preventDefault();
    location.assign(step.href);
  });
  document.addEventListener('pointerdown',e=>{
    if(!$('peek').contains(e.target))hidePreview();
  });

  // Each result can be unfolded to what it uses in turn, or to what depends on it in turn.
  function tree(keys,next,verb,top=true){
    const box=element('ul','');
    // In the order of the paper.
    for(const id of [...keys].sort((a,b)=>order.indexOf(a)-order.indexOf(b))){
      const item=element('li',''),link=entry(id),below=next(id);
      link.dataset.target=id;
      if(below.length){
        const toggle=element('button','');
        toggle.setAttribute('aria-expanded','false');
        toggle.setAttribute('aria-label','Show what '+nodes[id].number+' '+verb);
        toggle.title=toggle.getAttribute('aria-label');
        toggle.onclick=()=>{
          const shown=toggle.getAttribute('aria-expanded')==='true';
          toggle.setAttribute('aria-expanded',String(!shown));
          if(shown){item.lastElementChild.remove();return}
          const inner=tree(below,next,verb,false);
          item.append(inner);
          // At the top level the results below unfold too, so one click shows two steps of the proof.
          if(top)for(const child of inner.querySelectorAll(':scope>li>button'))child.click();
        };
        item.append(toggle);
      }
      item.append(link);
      box.append(item);
    }
    return box;
  }
  function related(node,id){
    const uses=k=>nodes[k].uses,users=k=>order.filter(r=>nodes[r].uses.includes(k));
    const none=()=>[];
    const rows=[
      ['Uses','Results that the proof uses',node.uses,uses,'uses'],
      ['Used by','Results whose proofs use this',users(id),users,'is used for'],
      ['Context','Results that the statement refers to',node.context,none],
      ['Context for','Results whose statements refer to this',order.filter(k=>nodes[k].context.includes(id)),none]]
      .map(([name,about,keys,next,verb])=>[name,about,keys.length?[tree(keys,next,verb)]:[]]);
    const cited=element('ul','');
    for(const k of node.sources){
      const row=element('li',''),pinpoint=node.places?.[k]??nodes[k].detail?.split('\n\n')[0];
      row.append(entry(k));
      if(pinpoint)row.append(element('p',pinpoint));
      window.renderMathInElement?.(row,{macros:profile.macros,throwOnError:false});
      cited.append(row);
    }
    return relations([...rows,['Sources','Works and evidence that this relies on',node.sources.length?[cited]:[]]]);
  }
  function walk(id){
    // A phone shows the number alone here. The title follows just below.
    const {number,title}=nodes[id],named=isResult(id)&&title!==number;
    button.replaceChildren(element('span',named?number:label(id)),...named?[element('span',' · '+title,'wide')]:[]);
    document.title=label(id)+' · '+baseTitle;
    const at=order.indexOf(id);
    for(const [box,key] of [[$('previousResult'),order[at-1]],[$('nextResult'),at<0?undefined:order[at+1]]]){
      box.hidden=!key;
      if(!key)continue;
      const back=box.id==='previousResult';
      box.href=url(key);
      box.title=label(key)+(back?' (←)':' (→)');
      box.setAttribute('aria-label',(back?'Previous: ':'Next: ')+label(key));
      const name=element('span',back?' '+nodes[key].number:nodes[key].number+' ','wide');
      box.replaceChildren(...back?['←',name]:[name,'→']);
    }
    mark();
  }
  const baseTitle=document.title;
  // An open proof stays open on the next result and after a reload, in every explorer of the site.
  const proofKey='proof-explorer:proof';
  let proofsShown=false; // Storage can be unavailable in private browsing.
  try{proofsShown=localStorage.getItem(proofKey)==='open'}catch{}
  function keepProofs(on){
    proofsShown=on;
    try{if(on)localStorage.setItem(proofKey,'open');else localStorage.removeItem(proofKey)}catch{}
  }
  function show(id){
    const node=nodes[id],{proofs}=results[id];
    hidePreview();
    $('resultPage').hidden=false;$('connections').hidden=true;
    $('resultTitle').replaceChildren(...node.title===node.number?[]:[element('span',node.number,'number'),' '],node.title);
    const actions=$('resultActions'),read=element('a',''),page=element('a','PDF · p. '+node.page+' ↗');
    read.append(element('span','Read in the paper','wide'),element('span','Paper','narrow'),' →');
    read.href=reading+'#'+id;
    page.href=pdf(node.page);page.target='_blank';page.rel='noopener';
    actions.replaceChildren(read,page);
    for(const [name,target,shown] of [['Figure ↓','figure',hasVisual(id)],['Lean ↓','formal',claims[id]]]){
      if(!shown)continue;
      const to=element('button',name);
      if(target==='figure'&&isInteractive(id))to.replaceChildren(element('span','Interactive figure ↓','wide'),element('span',name,'narrow'));
      to.onclick=()=>(target==='figure'?$('reader').querySelector('.spread'):$('formal')).scrollIntoView({block:'start'});
      actions.append(to);
    }
    actions.append(margin.toggle());
    passage(results[id],$('resultStatement'));
    // A result that sections prove names them where its proof would stand.
    const routes=[...$('resultStatement').querySelectorAll('.jumpbar')];
    $('resultProofs').replaceChildren(...routes,...proofs.map(proof=>{
      const box=element('details',''),body=element('div','','citation-copy');
      box.append(element('summary',proof.title),body);
      // A proof is set when it is first opened.
      const set=()=>{if(box.open&&!body.childNodes.length)passage(proof,body)};
      box.open=proofsShown;
      set();
      box.ontoggle=()=>{set();margin.refresh();keepProofs(box.open)};
      return box;
    }));
    margin.refresh();
    $('resultLinks').replaceChildren(related(node,id));
    walk(id);
  }
  function showSource(id){
    hidePreview();
    $('resultPage').hidden=true;$('connections').hidden=false;
    walk(id);
  }
  margin.start();
  return {show,showSource,isResult,holder,isSource:id=>sources.includes(id),placeURL:id=>(nodes[id]?.page||anchors.includes(id))&&!isResult(id)?new URL(reading+'#'+id,document.baseURI).href:null,open,identify:notation.identify,passage};
}
'use strict';
// A heading groups the links that follow it. In the Reader it is also a destination.
function searchableMenu({bar,button,menu,filter,list,pane,hidePreview,hover=[button,menu]}){
  const mouse=matchMedia('(hover:hover) and (pointer:fine)');
  const empty=document.createElement('p');
  empty.textContent='No matches.';
  empty.hidden=true;
  const rows=[...list.children].map(el=>{
    const id=el.dataset.id,node=nodes[id];
    return {el,words:[el.textContent,id,node?.number,node?.title,node?.detail].join(' ').toLowerCase(),
            level:el.matches('h2,.part')?0:el.matches('h3,.section')?1:el.matches('.subsection')?2:3};
  });
  list.append(empty);
  const visible=()=>[...list.querySelectorAll('a:not([hidden])')];
  let matches=[];
  function search(){
    const query=filter.value.trim().toLowerCase();
    matches=[];
    const parents=[];
    for(const {el,words,level} of rows){
      parents.length=level;
      el.hidden=!!query&&(!el.matches('a')||!words.includes(query));
      if(!el.hidden){
        parents.forEach(parent=>parent.hidden=false);
        if(el.matches('a'))matches.push(el);
      }
      if(level<3)parents[level]=el;
    }
    empty.hidden=!!visible().length;
    list.scrollTop=0;
  }
  filter.oninput=search;
  let hoverTimer,closeTimer,hovered=false;
  // Include a phone turned sideways even when its long edge exceeds 720px.
  const phone=matchMedia('(max-width:720px), (max-width:960px) and (max-height:480px)');
  const dismiss=document.createElement('button');
  dismiss.type='button';
  dismiss.className='dismissMenu';
  dismiss.textContent='×';
  dismiss.setAttribute('aria-label','Close menu');
  dismiss.onclick=()=>{close();button.focus({preventScroll:true})};
  filter.after(dismiss);
  const viewport=window.visualViewport;
  function fit(){
    if(menu.hidden)return;
    document.documentElement.classList.toggle('menuOpen',phone.matches);
    if(!phone.matches){fitMenu(list,pane,26);return}
    list.style.removeProperty('max-height');
    // On-screen keyboards can shrink or pan the visual viewport independently.
    if(viewport){
      menu.style.setProperty('--menu-top',viewport.offsetTop+'px');
      menu.style.setProperty('--menu-height',viewport.height*.9+'px');
    }
  }
  viewport?.addEventListener('resize',fit);
  viewport?.addEventListener('scroll',fit);
  window.addEventListener('scroll',fit,{passive:true});
  window.addEventListener('resize',fit);
  function open(typing=false){
    clearTimeout(hoverTimer);clearTimeout(closeTimer);
    hovered=false;
    hidePreview();
    menu.hidden=false;
    button.setAttribute('aria-expanded','true');
    fit();
    const current=list.querySelector('[aria-current]:not([hidden])');
    list.scrollTop=current?current.offsetTop-list.clientHeight/3:0;
    if(typing)filter.focus({preventScroll:true});
  }
  function close(){
    clearTimeout(hoverTimer);clearTimeout(closeTimer);
    menu.hidden=true;
    document.documentElement.classList.remove('menuOpen');
    button.setAttribute('aria-expanded','false');
    if(filter.value){filter.value='';search()}
  }
  button.onclick=e=>{
    if(menu.hidden||hovered)open(e.pointerType!=='touch'&&mouse.matches&&!phone.matches);
    else close();
  };
  for(const area of hover){
    area.onpointerenter=e=>{
      clearTimeout(closeTimer);
      if(!phone.matches&&mouse.matches&&e.pointerType==='mouse'&&menu.hidden)hoverTimer=setTimeout(()=>{open();hovered=true},120);
    };
    area.onpointerleave=e=>{
      clearTimeout(hoverTimer);
      if(!phone.matches&&e.pointerType==='mouse'&&!menu.contains(document.activeElement))closeTimer=setTimeout(close,550);
    };
  }
  list.addEventListener('click',e=>{if(e.target.closest('a')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)close()});
  bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))close()});
  document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target)&&!button.contains(e.target)&&(!bar.contains(e.target)||phone.matches))close()});
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
    if(e.key==='Escape'){
      hidePreview();
      if(!menu.hidden){e.preventDefault();close();button.focus({preventScroll:true})}
      return;
    }
    if(!e.shiftKey&&(e.key==='/'||e.key==='t')&&!e.target.closest?.('input,textarea,select,[contenteditable]')){
      e.preventDefault();open(true);return;
    }
    if(!bar.contains(e.target))return;
    const selected=()=>list.querySelector('a[aria-current]:not([hidden])');
    if(e.target===filter&&e.key==='Enter'){
      e.preventDefault();
      (filter.value.trim()?matches[0]:selected()||visible()[0])?.click();
      return;
    }
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key)||e.target===filter&&['Home','End'].includes(e.key))return;
    e.preventDefault();
    if(menu.hidden)open();
    const links=visible(),i=links.indexOf(document.activeElement),step=e.key==='ArrowDown'?1:-1;
    const first=filter.value.trim()?matches[0]:selected();
    const next=e.key==='Home'?links[0]:e.key==='End'?links.at(-1):i<0?first||links[0]:links[(i+step+links.length)%links.length];
    next?.focus();
  });
  return {open,close};
}
'use strict';
function createGuide($,element,jump,root){
  let key,frame=null,printed=false,selected={};
  // An embedded plate reports its own height.
  window.addEventListener('message',event=>{
    if(frame&&event.source===frame.contentWindow&&event.origin===location.origin&&event.data?.plateHeight>0)
      frame.style.height=event.data.plateHeight+'px';
  });
  const steps=profile.visuals, keys=Object.keys(steps);
  const controls=typeof createPlateControls==='function'?createPlateControls($,element):null;
  function show(id,claim,node,renderMath){
    key=id;
    const step=steps[key];
    if(!step)return;
    const plated=step.plate>0;
    showPlate($,element,step,node);
    for(const a of root.querySelectorAll('.chapters a:not(#indexLink)')){
      if(a.hash.slice(1)===key)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    frame=null;
    $('choices').classList.toggle('controls',!!profile.diagrams?.[step.diagram]?.states);
    if(step.diagram){
      const name=step.diagram;
      diagramControls($,element,profile.diagrams[name],selected[name]??0,i=>{selected[name]=i});
      $('figtitle').textContent=profile.diagrams[name].states?'Interactive figure':'Figure';
      $('kind').textContent='';
    }
    if(step.interactive){
      if(!printed||!plated){
        frame=element('iframe','');frame.src=step.interactive+'?embed';frame.title=plated?step.title:(step.alt||step.title);
        $('model').replaceChildren(frame);$('figtitle').textContent='Interactive figure';$('kind').textContent='';
      }
      if(plated){
        const toggle=element('button',printed?'Use the interactive figure':'Show the printed plate');
        toggle.type='button';toggle.onclick=()=>{printed=!printed;show(id,claim,node,renderMath)};
        $('choices').append(toggle);
      }
    }
    controls?.show(step.scene);
    // A working figure in place of the plate has nothing to enlarge.
    if(plated&&$('kind')&&!$('model').querySelector(':scope>a>img'))$('kind').textContent='';
    // Captions may contain TeX from either the statement or the native figure.
    if($('caption')?.textContent)renderMath?.($('caption'));
    const next=keys[(keys.indexOf(key)+1)%keys.length];
    $('text').append(jump(next,steps[next].title+' →'));
  }
  return {show,identify(){},save:()=>({controls:controls?.save(),printed,selected:{...selected}}),restore(state){
    if(state?.selected&&steps[key]?.diagram){
      selected={...state.selected};
      show(key,null,nodes[key]);
    }
    if(state&&steps[key]?.interactive&&steps[key].plate>0&&Boolean(state.printed)!==printed)$('choices').querySelector('button').click();
    if(state)controls?.restore(steps[key]?.scene,state.controls);
  }};
}

// Reuse the typeset vector drawing. Overlays use percentages of its viewBox.
let diagramSerial=0;
function diagramControls($,element,spec,index,save){
  const template=document.createElement('template');
  template.innerHTML=spec.svg;
  const svg=template.content.firstElementChild;
  const prefix='plate-'+(++diagramSerial)+'-';
  for(const el of svg.querySelectorAll('[id]'))el.id=prefix+el.id;
  for(const el of svg.querySelectorAll('*')){
    for(const attr of el.attributes){
      if(attr.localName==='href'&&attr.value.startsWith('#'))attr.value='#'+prefix+attr.value.slice(1);
      else if(attr.value.includes('url(#'))attr.value=attr.value.replaceAll('url(#','url(#'+prefix);
    }
  }
  svg.setAttribute('role','img');
  $('model').replaceChildren(svg);
  if(!spec.states){
    $('caption').textContent=spec.caption;
    return;
  }
  const overlay=document.createElementNS(svg.namespaceURI,'g');
  const drawing=document.createElementNS(svg.namespaceURI,'g');
  drawing.id=prefix+'source';
  drawing.append(...Array.from(svg.children).filter(el=>el.localName!=='defs'));
  const defs=document.createElementNS(svg.namespaceURI,'defs');
  defs.append(drawing);
  svg.append(defs,overlay);
  const projection=spec.projection;
  if(projection)$('choices').append(element('span',projection.prompt));
  const buttons=spec.states.map((state,i)=>{
    const button=element('button',state.label);
    button.type='button';
    button.onclick=()=>select(i);
    $('choices').append(button);
    return button;
  });
  function select(i){
    const state=spec.states[i];
    save(i);
    overlay.replaceChildren();
    // Crop the same vector drawing in viewBox coordinates. A fifth value
    // places a piece at a different horizontal position in this state.
    const box=svg.viewBox.baseVal;
    for(const [x,y,w,h,left=x] of state.pieces||[[0,0,100,100]]){
      const part=document.createElementNS(svg.namespaceURI,'svg');
      const use=document.createElementNS(svg.namespaceURI,'use');
      use.setAttribute('href','#'+drawing.id);
      part.setAttribute('viewBox',[box.x+x*box.width/100,box.y+y*box.height/100,
        w*box.width/100,h*box.height/100].join(' '));
      for(const [key,value] of Object.entries({x:left,y,width:w,height:h}))part.setAttribute(key,value+'%');
      part.setAttribute('overflow','hidden');
      part.append(use);
      overlay.append(part);
    }
    for(const [x,y,width,height] of state.focus||[]){
      const rect=document.createElementNS(svg.namespaceURI,'rect');
      for(const [key,value] of Object.entries({x,y,width,height}))rect.setAttribute(key,value+'%');
      rect.setAttribute('fill','var(--blue)');
      rect.setAttribute('stroke','var(--blue)');
      overlay.append(rect);
    }
    if(state.point){
      const marker=document.createElementNS(svg.namespaceURI,'circle');
      marker.setAttribute('cx',state.point[0]+'%');
      marker.setAttribute('cy',state.point[1]+'%');
      marker.setAttribute('r','5');
      marker.setAttribute('fill','var(--rust)');
      marker.setAttribute('stroke','var(--paper)');
      marker.setAttribute('stroke-width','1.5');
      overlay.append(marker);
    }
    for(const [x,y] of state.rings||[]){
      const ring=document.createElementNS(svg.namespaceURI,'circle');
      ring.setAttribute('cx',x+'%');
      ring.setAttribute('cy',y+'%');
      ring.setAttribute('r','3%');
      ring.setAttribute('fill','none');
      ring.setAttribute('stroke','var(--rust)');
      ring.setAttribute('stroke-width','2');
      overlay.append(ring);
    }
    $('caption').textContent=state.text;
    if(projection){
      const tuple=row=>row.length===1?String(row[0]):'('+row.join(', ')+')';
      const table=element('table','');
      table.className='projection';
      const head=table.createTHead().insertRow();
      for(const label of [projection.request,projection.witness])head.append(element('th',label));
      const body=table.createTBody();
      projection.tests.forEach(({label,indices},n)=>{
        const row=body.insertRow();
        row.append(element('th',label+' '+tuple(indices.map(i=>state.values[i]))));
        row.insertCell().textContent=state.matches[n].map(tuple).join(', ')||projection.missing;
      });
      $('caption').prepend(table);
    }
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
  }
  select(index);
}

'use strict';
// Each Reader pane owns its model, controls and current selection.
function createPlateControls($, element) {
  const INV_SQRT2PI = 1 / Math.sqrt(2 * Math.PI);

  // P(N ≤ x) for a standard normal N, to double precision and accurate in the lower tail (Hart 1968).
  function lower(x) {
    const a = Math.abs(x);
    let tail = 0;
    if (a < 7.07106781186547) {
      const top = [0.0352624965998911, 0.700383064443688, 6.37396220353165, 33.912866078383, 112.079291497871, 221.213596169931, 220.206867912376];
      const bottom = [0.0883883476483184, 1.75566716318264, 16.064177579207, 86.7807322029461, 296.564248779674, 637.333633378831, 793.826512519948, 440.413735824752];
      const horner = list => list.reduce((sum, c) => sum * a + c, 0);
      tail = Math.exp(-a * a / 2) * horner(top) / horner(bottom);
    } else if (a < 38) {
      tail = phi(a) / (a + 1 / (a + 2 / (a + 3 / (a + 4 / (a + 0.65)))));
    }
    return x > 0 ? 1 - tail : tail;
  }

  // P(lo < N < hi), without cancellation in the upper tail.
  function between(lo, hi) {
    return lo > 0 ? lower(-lo) - lower(-hi) : lower(hi) - lower(lo);
  }

  // An antiderivative of lower.
  function primitive(x) {
    return x * lower(x) + phi(x);
  }

  function phi(z) {
    return INV_SQRT2PI * Math.exp(-0.5 * z * z);
  }

  const scenes = {
    shells:
      '<p>Two letters, so the local density <i>f</i> lives on a line. It is constant on a ball of radius <i>R</i>, with the largest height that the scale <i>λ</i> allows. Change the ratio <i>C</i> of observed to released letters and compare <i>w</i>(<i>u</i>) with <i>t</i> outside the ball.</p>' +
      '<div class="figure-controls pm-presets">' +
        '<div id="cPresets" role="group" aria-label="Sample ratio presets">' +
          '<button type="button" data-c="1"><i>C</i> = 1</button>' +
          '<button type="button" data-c="3"><i>C</i> = 3</button>' +
          '<button type="button" data-c="inf"><i>C</i> = ∞</button>' +
        '</div>' +
        '<button type="button" id="bestBall">Best ball <i>R</i></button>' +
        '<button type="button" id="outerShell" aria-pressed="false">Add outer shell</button>' +
      '</div>' +
      '<div class="pm-sliders">' +
        '<label for="sliderC"><span><i>C</i> = <output id="valC"></output></span><input id="sliderC" type="range" min="1" max="10" step="0.2" value="3"></label>' +
        '<label for="sliderLam"><span><i>λ</i> = <output id="valLam"></output></span><input id="sliderLam" type="range" min="0.5" max="8" step="0.1" value="3"></label>' +
        '<label for="sliderR"><span><i>R</i> = <output id="valR"></output></span><input id="sliderR" type="range" min="0.2" max="3" step="0.05" value="1.2"></label>' +
      '</div>' +
      '<svg id="shellsSvg" viewBox="0 0 460 285" role="img" aria-label="The target, the smoothed density, the local density and the value w on a line"></svg>' +
      '<p id="result" class="figure-result" role="status"></p>' +
      '<p id="detail" class="pm-detail"></p>',

    band:
      '<p>For <i>N</i> = 3 binary draws, privacy puts every output law of the simulator between a common floor <i>g</i> = (<i>u</i>, <i>v</i>, <i>v</i>, <i>u</i>) and the cap <i>ag</i>. The bars show the target <i>P</i><sub><i>p</i></sub><sup>3</sup>, which can leave this band. The error is the larger of two misfits, target mass above the cap and floor mass above the target.</p>' +
      '<div class="figure-controls pm-presets">' +
        '<div id="aPresets" role="group" aria-label="Privacy factor presets">' +
          '<button type="button" data-a="1"><i>a</i> = 1</button>' +
          '<button type="button" data-a="10.6"><i>a</i> = 53/5</button>' +
          '<button type="button" data-a="16"><i>a</i> = 16</button>' +
        '</div>' +
        '<div id="pPresets" role="group" aria-label="Bernoulli parameter presets">' +
          '<button type="button" data-p="0"><i>p</i> = 0</button>' +
          '<button type="button" data-p="0.3333333333"><i>p</i> = 1/3</button>' +
          '<button type="button" data-p="0.5"><i>p</i> = 1/2</button>' +
        '</div>' +
      '</div>' +
      '<div class="pm-sliders">' +
        '<label for="sliderA"><span><i>a</i> = <i>e</i><sup><i>ε</i></sup> = <output id="valA"></output></span><input id="sliderA" type="range" min="1" max="20" step="0.1" value="6"></label>' +
        '<label for="sliderP"><span><i>p</i> = <output id="valP"></output></span><input id="sliderP" type="range" min="0" max="1" step="0.01" value="0.5"></label>' +
      '</div>' +
      '<svg id="bandSvg" viewBox="0 -14 460 229" role="img" aria-label="Four-bar privacy band for three binary outputs"></svg>' +
      '<p id="result" class="figure-result" role="status"></p>' +
      '<p id="detail" class="pm-detail"></p>'
  };

  let current = null;

  function show(scene) {
    if (!scene || !scenes[scene]) {
      current = null;
      return;
    }
    const model = $('model');
    const plate = model.firstElementChild;
    const heading = { figtitle: $('figtitle')?.textContent, kind: $('kind')?.textContent, caption: $('caption').textContent };
    const box = element('div', '', 'figure-body pm-figure');
    box.innerHTML = scenes[scene];
    const caption = scene === 'shells'
      ? 'Top: the target \\(\\varphi\\) (blue), the smoothed density \\(G*f\\) (rust) and their overlap (shaded). Bottom: \\(f\\) (rust) and, for finite \\(C\\), the chance \\(w(u)\\) (blue) that mass from \\(u\\) lands where \\(G*f<\\varphi\\). The dashed line is \\(t=\\int wf\\).'
      : 'Exact three-draw minimax error \\(R=1-B_{\\mathrm{law}}(3,a)=\\max\\{\\tfrac{7}{4(a+2)},\\tfrac{17}{9(a+3)}\\}\\), switching at \\(a=53/5\\).';

    // The printed plate stays one click away.
    let showingPlate = false, toggle = null;
    function mount() {
      model.replaceChildren(showingPlate ? plate : box);
      if ($('figtitle')) $('figtitle').textContent = showingPlate ? heading.figtitle : 'Interactive figure';
      if ($('kind')) $('kind').textContent = showingPlate ? heading.kind : '';
      $('caption').textContent = showingPlate ? heading.caption : caption;
      if (toggle) toggle.textContent = showingPlate ? 'Use the interactive figure' : 'Show the printed plate';
    }
    if (plate && $('choices')) {
      toggle = element('button', '');
      toggle.type = 'button';
      toggle.onclick = () => { showingPlate = !showingPlate; mount(); };
      $('choices').append(toggle);
    }
    mount();

    const el = id => box.querySelector('#' + id);

    if (scene === 'shells') {
      runShells(el);
    } else if (scene === 'band') {
      runBand(el);
    }
    const inner = current;
    current = {
      save: () => ({ ...inner.save(), showingPlate }),
      restore: s => { showingPlate = Boolean(plate && s.showingPlate); mount(); inner.restore(s); }
    };
  }

  function runShells(el) {
    let C = 3;
    let isInf = false;
    let lam = 3;
    let R = 1.2;
    let useOuter = false;

    const FAR = 14;       // beyond this radius both densities are below 1e-42
    const VIEW_X = 4.5;
    const LAST = 4.45;    // a shell drawn in the picture ends here at the latest
    const GAIN = 2e-5;    // the smallest gain that the text reports

    // Overlap, threshold and marginal value of f = h 1_S for S given by its intervals, at finite C.
    // The crossings of G*f and φ are bisected and every integral between them is in closed form.
    function evaluate(intervals, exact = true) {
      const step = exact ? 0.02 : 0.05;
      const s = Math.sqrt(C);
      let vol = 0;
      for (const [a, b] of intervals) vol += b - a;
      const h = 1 / (vol + 1 / lam);
      const smooth = z => {
        let sum = 0;
        for (const [a, b] of intervals) sum += between(s * (a - z), s * (b - z));
        return h * sum;
      };
      const lifted = z => smooth(z) - phi(z);
      // Grid points, and the turning points where G*f and φ come close and may cross twice within one step.
      const count = Math.round(FAR / step), nodes = [];
      let p = lifted(0), q = lifted(step);
      nodes.push([0, p]);
      for (let i = 1; i < count; i++) {
        const n = lifted((i + 1) * step);
        if (exact && Math.abs(q) < 0.01 && Math.sign(p) === Math.sign(q) && Math.sign(q) === Math.sign(n) && Math.abs(q) <= Math.abs(p) && Math.abs(q) <= Math.abs(n)) {
          let lo = (i - 1) * step, hi = (i + 1) * step;
          for (let k = 0; k < 40; k++) {
            const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3;
            if (Math.sign(q) * (lifted(a) - lifted(b)) > 0) lo = a; else hi = b;
          }
          nodes.push([(lo + hi) / 2, lifted((lo + hi) / 2)]);
        } else {
          nodes.push([i * step, q]);
        }
        p = q;
        q = n;
      }
      nodes.push([FAR, q]);
      const deficit = [];
      let mass = 0, t = 0, start = 0, before = nodes[0][1];
      const close = end => {
        if (before < 0) {
          let part = 0;
          for (const [a, b] of intervals)
            part += primitive(s * (b - start)) - primitive(s * (b - end)) - primitive(s * (a - start)) + primitive(s * (a - end));
          t += 2 * h * part / s;
          deficit.push([start, end]);
        } else {
          mass += 2 * between(start, end);
        }
      };
      for (let i = 1; i < nodes.length; i++) {
        const [z, now] = nodes[i];
        if ((now < 0) !== (before < 0)) {
          let lo = nodes[i - 1][0], hi = z;
          for (let k = 0; k < 48; k++) {
            const mid = (lo + hi) / 2;
            if ((lifted(mid) < 0) === (before < 0)) lo = mid; else hi = mid;
          }
          close(hi);
          start = hi;
          before = now;
        }
      }
      close(FAR);
      if (deficit.length && deficit.at(-1)[1] === FAR) deficit.at(-1)[1] = Infinity;
      const w = u => {
        let sum = 0;
        for (const [a, b] of deficit) sum += between(s * (a - u), s * (b - u)) + between(s * (-b - u), s * (-a - u));
        return sum;
      };
      return { h, mass: h * vol, H: mass + t, t, smooth, w };
    }

    // The known law: nothing is smoothed, and the overlap is that of φ with h 1_{|u|<R}.
    function evaluateKnown() {
      const h = 1 / (2 * R + 1 / lam);
      const cut = Math.min(R, clipRadius(h));
      return { h, mass: 2 * R * h, H: 2 * (h * cut + between(cut, R)), smooth: z => Math.abs(z) < R ? h : 0 };
    }
    function clipRadius(h) {
      return h < phi(0) ? Math.sqrt(-2 * Math.log(h / phi(0))) : 0;
    }
    // B_∞(λ) is the common value of 1 - h/λ and F(h).
    function knownOptimum() {
      let lo = 0, hi = phi(0);
      for (let k = 0; k < 60; k++) {
        const h = (lo + hi) / 2, r = clipRadius(h);
        if (2 * (h * r + between(r, Infinity)) < 1 - h / lam) lo = h; else hi = h;
      }
      return 1 - lo / lam;
    }

    const ball = r => [[-r, r]];
    const withShell = (a, b) => [[-R, R], [a, b], [-b, -a]];

    function bestBall() {
      const keep = R;
      const score = r => {
        R = r;
        return isInf ? evaluateKnown().H : evaluate(ball(r), false).H;
      };
      let best = 0.2, top = -1;
      for (let i = 0; i <= 56; i++) {
        const r = 0.2 + 0.05 * i, H = score(r);
        if (H > top) { top = H; best = r; }
      }
      let lo = Math.max(0.2, best - 0.05), hi = Math.min(3, best + 0.05);
      const golden = (Math.sqrt(5) - 1) / 2;
      for (let k = 0; k < 40; k++) {
        const a = hi - golden * (hi - lo), b = lo + golden * (hi - lo);
        if (score(a) < score(b)) lo = a; else hi = b;
      }
      R = keep;
      return (lo + hi) / 2;
    }

    // The best separate shell that a grid and a pattern search find in the picture.
    function findShell(alone) {
      const first = R + 0.05;
      const score = (a, width) => a < first || width < 0.002 || a + width > LAST ? -1 : evaluate(withShell(a, a + width), false).H;
      let a = 0, width = 0, top = -1;
      for (let x = first; x < LAST; x += 0.15)
        for (const y of [0.01, 0.04, 0.12, 0.3]) {
          const H = score(x, y);
          if (H > top) { top = H; a = x; width = y; }
        }
      if (top < 0) return null;
      for (let move = 0.08; move > 0.0005; move /= 2)
        for (let again = true; again;) {
          again = false;
          for (const [x, y] of [[a + move, width], [a - move, width], [a, width + move], [a, width - move], [a - move, width + move], [a + move, width - move]]) {
            const H = score(x, y);
            if (H > top + 1e-12) { top = H; a = x; width = y; again = true; }
          }
        }
      const res = evaluate(withShell(a, a + width));
      return res.H - alone.H >= GAIN ? { a, b: a + width, res } : null;
    }

    // The first radius beyond the ball, within the picture, where w exceeds t.
    function worthRadius(res) {
      for (let i = Math.round(R * 100) + 1; i <= 100 * VIEW_X; i++)
        if (res.w(i / 100) > res.t) return i / 100;
      return null;
    }

    function describe(alone, shell) {
      if (isInf)
        return 'At C = ∞ the law is known and nothing is smoothed, so G * f = f. The best density is min(φ, h₀), with overlap ' + knownOptimum().toFixed(4) + '. A constant density on a set stays below that.';
      if (C === 1)
        return 'At C = 1 the value w(u) falls strictly with |u|, so the points with w > t form one ball. The best shape is a ball.';
      if (shell)
        return 'The shell ' + shell.a.toFixed(2) + ' < |u| < ' + shell.b.toFixed(2) + ' raises the overlap from ' + alone.H.toFixed(5) + ' to ' + shell.res.H.toFixed(5) + '.';
      if (useOuter)
        return 'The search found no separate shell in this picture that raises the overlap by 0.00002 or more.';
      if (alone.w(R) > alone.t + 5e-4)
        return 'At the edge of the ball w is above t, so a slightly larger ball is better. Try “Best ball R”.';
      const worth = worthRadius(alone);
      if (worth !== null)
        return 'At |u| = ' + worth.toFixed(2) + ', beyond the ball, w is above t. Mass is worth placing there, and a thin enough shell raises the overlap. Try “Add outer shell”.';
      return 'Beyond the ball w stays at or below t in this picture. It exceeds t farther out, since w(u) → 1 and t < 1.';
    }

    function draw() {
      el('sliderC').value = String(C);
      el('sliderC').disabled = isInf;
      el('valC').textContent = isInf ? '∞' : C.toFixed(1);
      el('sliderLam').value = String(lam);
      el('valLam').textContent = lam.toFixed(1);
      el('sliderR').value = String(R);
      el('valR').textContent = R.toFixed(2);

      for (const b of el('cPresets').querySelectorAll('button')) {
        const active = b.dataset.c === 'inf' ? isInf : !isInf && Number(b.dataset.c) === C;
        b.setAttribute('aria-pressed', String(active));
      }

      const alone = isInf ? evaluateKnown() : evaluate(ball(R));
      const shell = useOuter && !isInf && C > 1 ? findShell(alone) : null;
      const intervals = shell ? withShell(shell.a, shell.b) : ball(R);
      const res = shell ? shell.res : alone;

      const outerBtn = el('outerShell');
      outerBtn.disabled = isInf || C === 1;
      outerBtn.setAttribute('aria-pressed', String(useOuter));

      // Two aligned panels share the axis u, z in [-VIEW_X, VIEW_X].
      const W = 460, padL = 36, padR = 14, plotW = W - padL - padR;
      const topY0 = 16, topH = 104, topBase = topY0 + topH;
      const botY0 = 152, botH = 104, botBase = botY0 + botH;
      const xOf = x => padL + ((x + VIEW_X) / (2 * VIEW_X)) * plotW;
      const maxTop = Math.max(0.44, isInf ? res.h * 1.05 : 0);
      const yTop = v => topBase - (Math.min(v, maxTop) / maxTop) * topH;
      const maxBot = Math.max(1.05, res.h * 1.15);
      const yBot = v => botBase - (Math.min(v, maxBot) / maxBot) * botH;

      const NS = 180;
      const phiPts = [], gfPts = [], ovPts = [], wPts = [];
      for (let i = 0; i <= NS; i++) {
        const x = -VIEW_X + (2 * VIEW_X * i) / NS;
        const px = xOf(x).toFixed(1);
        const pv = phi(x), gv = res.smooth(x);
        phiPts.push(px + ',' + yTop(pv).toFixed(1));
        gfPts.push(px + ',' + yTop(gv).toFixed(1));
        ovPts.push(px + ',' + yTop(Math.min(pv, gv)).toFixed(1));
        if (!isInf) wPts.push(px + ',' + yBot(res.w(x)).toFixed(1));
      }
      const ovPoly = xOf(-VIEW_X).toFixed(1) + ',' + topBase + ' ' + ovPts.join(' ') + ' ' + xOf(VIEW_X).toFixed(1) + ',' + topBase;

      const fBars = intervals.map(([a, b]) => {
        const xa = xOf(a), xb = xOf(b), y = yBot(res.h);
        return '<rect class="pm-fbar" x="' + xa.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.max(0.5, xb - xa).toFixed(1) + '" height="' + (botBase - y).toFixed(1) + '"/>';
      }).join('');

      const ticks = [-4, -2, 0, 2, 4].map(v => {
        const x = xOf(v).toFixed(1);
        return '<line class="pm-tick" x1="' + x + '" y1="' + botBase + '" x2="' + x + '" y2="' + (botBase + 4) + '"/>' +
          '<text class="pm-axis-label" x="' + x + '" y="' + (botBase + 16) + '" text-anchor="middle">' + v + '</text>';
      }).join('');

      const rX = xOf(R).toFixed(1);
      const mrX = xOf(-R).toFixed(1);
      const tY = isInf ? '' : yBot(res.t).toFixed(1);

      el('shellsSvg').innerHTML =
        '<line class="pm-axis" x1="' + padL + '" y1="' + topBase + '" x2="' + (W - padR) + '" y2="' + topBase + '"/>' +
        '<line class="pm-axis" x1="' + xOf(0).toFixed(1) + '" y1="' + topY0 + '" x2="' + xOf(0).toFixed(1) + '" y2="' + topBase + '"/>' +
        '<polygon class="pm-overlap" points="' + ovPoly + '"/>' +
        '<polyline class="pm-phi" points="' + phiPts.join(' ') + '"/>' +
        '<polyline class="pm-gf" points="' + gfPts.join(' ') + '"/>' +
        '<text class="pm-panel-title" x="' + (padL + 2) + '" y="' + (topY0 + 10) + '">Output z</text>' +
        '<text class="pm-legend-cool" x="' + (W - padR) + '" y="' + (topY0 + 10) + '" text-anchor="end">φ</text>' +
        '<text class="pm-legend-warm" x="' + (W - padR - 18) + '" y="' + (topY0 + 10) + '" text-anchor="end">G * f</text>' +
        // The guides leave out the row of labels between the panels.
        [rX, mrX].map(x => [[topY0, topBase], [botY0, botBase]].map(([from, to]) =>
          '<line class="pm-guide" x1="' + x + '" y1="' + from + '" x2="' + x + '" y2="' + to + '"/>').join('')).join('') +
        '<line class="pm-axis" x1="' + padL + '" y1="' + botBase + '" x2="' + (W - padR) + '" y2="' + botBase + '"/>' +
        '<line class="pm-axis" x1="' + xOf(0).toFixed(1) + '" y1="' + botY0 + '" x2="' + xOf(0).toFixed(1) + '" y2="' + botBase + '"/>' +
        fBars +
        (isInf ? '' :
          '<line class="pm-thresh" x1="' + padL + '" y1="' + tY + '" x2="' + (W - padR) + '" y2="' + tY + '"/>' +
          '<text class="pm-thresh-label" x="' + (padL - 4) + '" y="' + (Number(tY) + 3).toFixed(1) + '" text-anchor="end">t</text>' +
          '<polyline class="pm-w" points="' + wPts.join(' ') + '"/>' +
          '<text class="pm-legend-cool" x="' + (W - padR) + '" y="' + (botY0 - 6) + '" text-anchor="end">w(u)</text>') +
        '<text class="pm-panel-title" x="' + (padL + 2) + '" y="' + (botY0 - 6) + '">Input u</text>' +
        '<text class="pm-legend-warm" x="' + (W - padR - 44) + '" y="' + (botY0 - 6) + '" text-anchor="end">f(u)</text>' +
        ticks;

      el('result').textContent = 'Overlap H(f) = ' + res.H.toFixed(4) + ' · height h = ' + res.h.toFixed(3) +
        (isInf ? '' : ' · threshold t = ' + res.t.toFixed(3));
      el('detail').textContent = describe(alone, shell);
    }

    el('sliderC').oninput = e => { isInf = false; C = Number(e.target.value); if (C === 1) useOuter = false; draw(); };
    el('sliderLam').oninput = e => { lam = Number(e.target.value); draw(); };
    el('sliderR').oninput = e => { R = Number(e.target.value); draw(); };
    for (const b of el('cPresets').querySelectorAll('button')) {
      b.onclick = () => {
        isInf = b.dataset.c === 'inf';
        if (!isInf) C = Number(b.dataset.c);
        if (isInf || C === 1) useOuter = false;
        draw();
      };
    }
    el('bestBall').onclick = () => { R = bestBall(); draw(); };
    el('outerShell').onclick = () => { if (!isInf && C > 1) { useOuter = !useOuter; draw(); } };

    current = {
      save: () => ({ scene: 'shells', C, isInf, lam, R, useOuter }),
      restore: s => { C = s.C; isInf = s.isInf; lam = s.lam; R = s.R; useOuter = s.useOuter; draw(); }
    };
    draw();
  }

  function runBand(el) {
    let a = 6.0;
    let p = 0.5;
    const SWITCH = 53 / 5; // 10.6

    function draw() {
      el('sliderA').value = String(a);
      el('valA').textContent = a.toFixed(1) + ' (ε = ' + Math.log(a).toFixed(2) + ')';
      el('sliderP').value = String(p);
      el('valP').textContent = Math.abs(p - 1 / 3) < 1e-6 ? '1/3' : p.toFixed(2);

      for (const b of el('aPresets').querySelectorAll('button')) {
        b.setAttribute('aria-pressed', String(Number(b.dataset.a) === a));
      }
      for (const b of el('pPresets').querySelectorAll('button')) {
        b.setAttribute('aria-pressed', String(Number(b.dataset.p) === p));
      }

      const rMid = 7 / (4 * (a + 2));
      const rSing = 17 / (9 * (a + 3));
      const R = Math.max(rMid, rSing);
      const u = (1 - R) / a;
      const v = Math.max((0.75 - R) / 2, 4 / 9 - R) / a;
      const g = [u, v, v, u];
      const ag = g.map(val => a * val);
      const x = 2 * u + 2 * v;
      const q = 1 - p;
      const P = [q * q * q, 3 * p * q * q, 3 * p * p * q, p * p * p];

      let ovG = 0, ovAG = 0;
      for (let y = 0; y < 4; y++) {
        ovG += Math.min(P[y], g[y]);
        ovAG += Math.min(P[y], ag[y]);
      }
      const bestOv = Math.min(1 - x + ovG, ovAG);
      const errP = 1 - bestOv;

      // SVG 4-bar chart
      const W = 460, padL = 42, padR = 16, topY = 18, plotH = 160, baseY = topY + plotH;
      const plotW = W - padL - padR;
      const slotW = plotW / 4;
      const yOf = val => baseY - Math.min(val, 1) * plotH;

      let grid = '';
      for (const tick of [0, 0.25, 0.5, 0.75, 1]) {
        const ty = yOf(tick).toFixed(1);
        grid += '<line class="pm-grid" x1="' + padL + '" y1="' + ty + '" x2="' + (W - padR) + '" y2="' + ty + '"/>' +
          '<text class="pm-axis-label" x="' + (padL - 5) + '" y="' + (Number(ty) + 4).toFixed(1) + '" text-anchor="end">' + tick.toFixed(2) + '</text>';
      }

      let bars = '';
      for (let y = 0; y < 4; y++) {
        const cx = padL + (y + 0.5) * slotW;
        const bw = slotW * 0.54;
        const bx = cx - bw / 2;
        const yFloor = yOf(g[y]);
        const yCap = yOf(Math.min(1, ag[y]));
        const yP = yOf(P[y]);

        // Shaded privacy band [g(y), min(1, ag(y))]
        bars += '<rect class="pm-band-box" x="' + (bx - 5).toFixed(1) + '" y="' + yCap.toFixed(1) + '" width="' + (bw + 10).toFixed(1) + '" height="' + Math.max(1, yFloor - yCap).toFixed(1) + '"/>';
        // Target P_p^3(y) bar
        bars += '<rect class="pm-pbar" x="' + bx.toFixed(1) + '" y="' + yP.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(0.5, baseY - yP).toFixed(1) + '"/>';
        // Floor g(y) and cap ag(y) ticks
        bars += '<line class="pm-floor" x1="' + (bx - 7).toFixed(1) + '" y1="' + yFloor.toFixed(1) + '" x2="' + (bx + bw + 7).toFixed(1) + '" y2="' + yFloor.toFixed(1) + '"/>';
        bars += '<line class="pm-cap" x1="' + (bx - 7).toFixed(1) + '" y1="' + yCap.toFixed(1) + '" x2="' + (bx + bw + 7).toFixed(1) + '" y2="' + yCap.toFixed(1) + '"/>';
        // The value stands above the plot, clear of the bars and of the floor and cap lines.
        bars += '<text class="pm-axis-label" x="' + cx.toFixed(1) + '" y="' + (baseY + 18) + '" text-anchor="middle">y = ' + y + '</text>';
        bars += '<text class="pm-bar-val" x="' + cx.toFixed(1) + '" y="' + (topY - 15) + '" text-anchor="middle">' + P[y].toFixed(3) + '</text>';
      }

      el('bandSvg').innerHTML =
        grid +
        '<line class="pm-axis" x1="' + padL + '" y1="' + baseY + '" x2="' + (W - padR) + '" y2="' + baseY + '"/>' +
        bars;

      let regime;
      if (Math.abs(a - SWITCH) < 1e-9) {
        regime = 'Switch point a = 53/5: both middle-pair and singleton caps are active';
      } else if (a < SWITCH) {
        regime = 'Active interior cap: middle pair {1, 2} at p = 1/2';
      } else {
        regime = 'Active interior cap: singleton {1} at p = 1/3';
      }

      el('result').textContent = 'Worst error over all p: R = ' + R.toFixed(4) + ' · overlap at this p: ' + bestOv.toFixed(4) + ' (error ' + errP.toFixed(4) + ')';
      el('detail').textContent = regime + ' · floor g = (' + u.toFixed(3) + ', ' + v.toFixed(3) + ', ' + v.toFixed(3) + ', ' + u.toFixed(3) + '), mass x = ' + x.toFixed(3) + '.';
    }

    el('sliderA').oninput = e => { a = Number(e.target.value); draw(); };
    el('sliderP').oninput = e => { p = Number(e.target.value); draw(); };
    for (const b of el('aPresets').querySelectorAll('button')) {
      b.onclick = () => { a = Number(b.dataset.a); draw(); };
    }
    for (const b of el('pPresets').querySelectorAll('button')) {
      b.onclick = () => { p = Number(b.dataset.p); draw(); };
    }

    current = {
      save: () => ({ scene: 'band', a, p }),
      restore: s => { a = s.a; p = s.p; draw(); }
    };
    draw();
  }

  return {
    show,
    save: () => current?.save(),
    restore(scene, s) {
      if (s && s.scene === scene) current?.restore(s);
    }
  };
}
'use strict';
// SVG images are separate documents. Select their palette explicitly, including
// enlarged copies and term illustrations inside the second companion pane.
function setDiagramTheme(img){
  const mode=document.documentElement.dataset.theme==='carbon'?'carbon':'atlas';
  if(img.getAttribute('src')!==img.dataset[mode])img.src=img.dataset[mode];
}
function syncDiagramTheme(scope){
  scope.querySelectorAll('img[data-atlas][data-carbon]').forEach(setDiagramTheme);
}
function refreshDiagrams(){
  syncDiagramTheme(document);
  for(const host of document.querySelectorAll('.extraPane')){
    if(host.shadowRoot)syncDiagramTheme(host.shadowRoot);
  }
}
refreshDiagrams();
new MutationObserver(refreshDiagrams).observe(document.documentElement,{attributeFilter:['data-theme']});
const $ = id => document.getElementById(id);
const {claims,nodes,profile,plateCaptions} = JSON.parse($('sources').textContent);
// A paper can illustrate more results than its formal companion covers.
const hasVisual = id => Object.hasOwn(profile?.visuals ?? claims,id);
const hasGuide = id => Object.hasOwn(claims,id) || hasVisual(id);
// A paper with the full proof explorer has a page there for every result.
const hasPage = id => profile.results.includes(id);
const keyFor = id => createGuide.aliases?.[id] ?? id;
const firstKey = profile.start;
// A result without a title of its own is named by its number alone, and a source by its title.
const nodeName = ({number,title}) => title===number||number==='Source'?title:number+' · '+title;
const doc = profile.directory;
const pdf = page => doc+(profile?.pdf||'main.pdf')+'#page='+page;
const url = hash => location.pathname+'#'+hash;
const entries = Object.keys(nodes);
// Printed plates use the same guide links in the standard viewer and in a paper's own figure.
function showPlate($,element,step,node){
  const plated=step.plate>0,page=step.plate+1;
  $('number').textContent=node.number;
  $('page').href=pdf(node.page);$('page').textContent='Paper · p. '+node.page+' ↗';
  $('guideTitle').textContent=step.title;
  if($('figtitle'))$('figtitle').textContent=plated?'Plate '+step.plate:'Interactive figure';
  if($('kind'))$('kind').textContent=plated?'Enlarge plate':'';
  $('choices')?.replaceChildren();
  $('caption')?.replaceChildren();
  $('model').replaceChildren();
  if($('seeLean'))$('seeLean').hidden=true;
  $('plate').hidden=!plated;
  if(plated){
    const link=element('a',''),img=element('img','');
    link.href=doc+'visual_proof/'+(profile.guideFolder ?? 'pages')+'/page-'+(profile.guidePages?.[page-1] ?? page)+'.png';
    link.setAttribute('aria-haspopup','dialog');
    img.alt=step.alt;img.src=link.href;img.style.width='100%';link.append(img);
    $('model').append(link);
    $('plate').href=doc+'visual_proof/'+(profile.guidePDF ?? 'guide.pdf')+'#page='+page;
    $('plate').textContent='Visual guide · plate '+step.plate;
  }
  $('text').replaceChildren(element('h3',step.title));
  if(step.lesson)$('text').append(element('p',step.intro),element('p',step.lesson));
  else if($('caption'))$('caption').textContent=step.intro;
  else $('text').append(element('p',step.intro));
}
// Each companion owns its controls and selection, sharing immutable paper data.
const paneTemplate = document.getElementById('companion')?.cloneNode(true);
function createReader(root){
const $ = id => root.getElementById(id);
const paperLink = !paneTemplate && root.querySelector('.trail span a');
const passage = key => paperLink.getAttribute('href').split('#')[0]+'#'+key;
let chapter, claim, selection;
let picked;
const explorer=!paneTemplate&&createExplorer($,{element,jump,sourceCard,relations,get current(){return picked}});
figureType($('argument').parentElement);
const visual=createGuide($,element,jump,root);
function element(tag,text,cls){
  const el=document.createElement(tag);
  el.textContent=text;
  if(cls)el.className=cls;
  return el;
}
function jump(hash,text){
  const a=element('a',text);
  a.href=url(hash);
  return a;
}
function list(id,items,current,make){
  const box=$(id);
  box.replaceChildren();
  for(const key of items){
    const link=make(key);
    if(key===current)link.setAttribute('aria-current','true');
    box.append(link);
  }
  if(!items.length)box.textContent='No matches.';
  const active=box.querySelector('[aria-current]');
  if(active)box.scrollTop=Math.max(0,active.offsetTop-box.clientHeight/3);
}
const chaptersByName=new Map(Object.entries(claims).flatMap(([id,c])=>
  c.declarations.map(d=>[d.name,id])));
function sourceText(tokens){
  return tokens.map(t=>typeof t==='string'?t:t[1]).join('');
}
function renderLean(box,tokens){
  // Highlight lexical references without treating them as proof dependencies.
  box.replaceChildren(...tokens.map(token=>{
    if(typeof token==='string')return token;
    const [kind,text]=token;
    if(kind==='reference')return jump('lean/'+chaptersByName.get(text)+'/'+text,text);
    return element('span',text,'lean-'+kind);
  }));
}
const toggleIndex=$('toggleIndex');
function setIndex(open){
  toggleIndex.setAttribute('aria-expanded',String(open));
  toggleIndex.textContent=open?'‹ Hide list':'Show declarations ›';
  $('formal').classList.toggle('wide-code',!open);
  if(open)terms();
}
toggleIndex.onclick=()=>setIndex(toggleIndex.getAttribute('aria-expanded')!=='true');
function terms(){
  if(!claim)return;
  const q=$('term').value.trim().toLowerCase();
  list('declarations',claim.declarations.filter(d=>sourceText(d.signature).toLowerCase().includes(q)||d.name.toLowerCase().includes(q)),selection,
       d=>{
         const link=jump('lean/'+chapter+'/'+d.name,'');
         for(const part of d.name.split(/(?<=_)/))link.append(part,document.createElement('wbr'));
         return link;
       });
}
function declaration(name){
  selection=claim.declarations.find(d=>d.name===name)||claim.declarations[0];
  $('source').href=selection.url;
  $('backStep').href=url(chapter);
  renderLean($('proofCode'),selection.proof);
  renderLean(root.querySelector('#signature code'),selection.signature);
  const step=visual.stepTitle?.(selection.name);
  $('focusNote').textContent=step?'In the argument · '+step:nodes[chapter].number+' · '+nodes[chapter].title;
  terms();
}
// The proof page names the result that its Lean block belongs to. The block is open until the reader closes it.
const leanTitles={complete:'Lean proof of ',fragment:'Lean fragment for ',
  conditional_deduction:'Conditional deduction in Lean for ','conditional step':'Conditional step in Lean for ','related only':'Related Lean results for '};
function headLean(node){
  if(paneTemplate)return;
  $('leanTitle').textContent=(leanTitles[claim.coverage]||'Lean for ')+node.number;
}
// The links that stand around the argument, and the connections of the result.
function connections(key){
  if(explorer){picked=key;explorer.show(key);return}
  $('return').href=url(chapter);
  if($('indexLink'))$('indexLink').href=url('node/'+key);
  inspect(key);
}
// What the paper takes from a source, for the popup beside its link.
function sourceCard(node){
  const box=element('div','','source-card');
  box.append(element('h3',node.title));
  for(const text of (node.detail||'').split('\n\n'))if(text)box.append(element('p',text));
  if(node.citation)box.append(element('p',node.citation,'citation'));
  window.renderMathInElement?.(box,{throwOnError:false});
  return [element('small',node.number),box];
}
function sourceNotes(node){
  if(!node.conventions?.length)return document.createDocumentFragment();
  const notes=element('details','','source-notes');
  notes.append(element('summary','How the hypotheses match'));
  for(const check of node.conventions){
    notes.append(element('small',check.aspect),element('p',check.requirement),element('p',check.matched));
  }
  return notes;
}
// Rows of a pane: a label, what it means, and the links or texts beside it. Empty rows are left out.
function relations(rows){
  const list=element('dl','','relations');
  for(const [name,about,items] of rows){
    if(!items.length)continue;
    const term=element('dt',name),box=element('dd','');
    term.title=about;
    box.append(...items);
    list.append(term,box);
  }
  return list.children.length?list:document.createDocumentFragment();
}
// The title of a pane names what everything below it is about. Its number leads to the place in the paper.
function paneHead(number,name,actions){
  const head=element('header','','result-head'),title=element('h3',''),line=element('div','','result-actions');
  const text=element('span','','name');
  text.append(...name);
  if(number){number.classList.add('number');title.append(number,' ')}
  title.append(text);
  line.append(...actions);
  head.append(title,line);
  return head;
}
function inspect(key){
  if(!Object.hasOwn(nodes,key))return;
  picked=key;
  const node=nodes[key], box=$('map');
  const number=paneTemplate&&node.page?jump(key,node.number):element('span',node.number);
  if(paneTemplate&&node.page){number.dataset.passage='';number.title='Find this in the paper'}
  const heading=paneHead(number,node.title===node.number?[]:[node.title],[]),actions=heading.lastElementChild;
  box.replaceChildren(heading);
  if(node.detail||node.cited)box.append(element('p',node.detail||node.cited));
  if(node.citation){
    box.append(element('p',node.citation,'citation'));
    for(const href of node.urls){
      const ref=element('a',href.includes('doi.org')?'DOI ↗':'arXiv ↗');
      ref.href=href;box.append(ref);
    }
    box.append(sourceNotes(node));
  }
  if(node.page){
    if(claims[key]?.scope&&claims[key].scope!==node.detail)box.append(element('p',claims[key].scope,'result-scope'));
    if(hasPage(key)){
      const explore=jump(key,'Explore proof →'),page=$('fullProof')?.getAttribute('href').split('#')[0];
      if(page)explore.href=page+'#'+key;
      actions.append(explore);
    }
    if(paperLink){
      const read=element('a','Read in context →','passage');
      read.href=passage(key);
      actions.append(read);
    }
    const page=element('a','PDF · p. '+node.page+' ↗');
    page.href=pdf(node.page);page.target='_blank';page.rel='noopener';
    actions.append(page);
    // An empty status means that the paper records none. Then nothing is claimed.
    const status=node.statusText??(node.coverage==='absent'?'No Lean coverage':'Lean · '+node.coverage.replaceAll('_',' '));
    if(status)actions.append(element('span',status,'coverage'));
  }
  const leadsTo=type=>entries.filter(k=>nodes[k][type].includes(key));
  const rows=[['Uses','Results that the proof uses',node.uses],['Sources','Works and evidence that this relies on',node.sources],
      ['Context','Results that the statement refers to',node.context],['Used by','Results whose proofs use this',leadsTo('uses')],
      ['Cited by','Results that rely on this source',leadsTo('sources')],['Context for','Results whose statements refer to this',leadsTo('context')]];
  box.append(relations(rows.map(([name,about,keys])=>
    [name,about,keys.map(k=>jump('node/'+k,nodeName(nodes[k])))])));
  // The titles of sources can hold formulas, here and in the rows of other results.
  window.renderMathInElement?.(box,{macros:profile?.macros,throwOnError:false});
}
function show(which,renderMath=box=>window.renderMathInElement?.(box,{throwOnError:false})){
  chapter=which;
  const key=chapter, node=nodes[key];
  if(paperLink)paperLink.setAttribute('href',passage(key));
  claim=claims[key];
  $('formal').hidden=!claim;
  if(explorer)root.querySelector('.spread').hidden=!hasVisual(key);
  if(!claim){
    selection=undefined;
    if(hasVisual(key))visual.show(key,null,node,renderMath);
    connections(key);
    return;
  }
  $('number').textContent=node.number;
  $('page').href=pdf(node.page);$('page').textContent='Paper · p. '+node.page+' ↗';
  $('page').target='_blank';
  $('status').textContent=node.number+' · '+claim.coverage;
  $('scope').textContent=claim.scope;
  headLean(node);
  const record=$('record').querySelector('div');
  record.replaceChildren();
  for(const [heading,text] of Object.entries(claim.record)){
    const paragraph=element('p','');
    for(const part of text){
      if(typeof part==='string'){paragraph.append(part);continue}
      const [kind,value]=part;
      if(kind==='math')paragraph.append('\\('+value+'\\)');
      else{
        const snippet=element('code','');
        renderLean(snippet,value);
        paragraph.append(snippet);
      }
    }
    record.append(element('small',heading),paragraph);
  }
  renderMath(record);
  visual.show(key,claim,node,renderMath);
  $('term').value='';
  declaration();connections(key);
}
function route(){
  const [type,id,name]=location.hash.slice(1).split('/');
  const key=type==='lean'?keyFor(id):id;
  const place=type==='node'&&explorer.placeURL(key);
  if(place){location.replace(place);return}
  if(explorer.isSource(key)){
    // The page of a source: what the paper uses from it, and where.
    chapter=undefined;
    $('formal').hidden=root.querySelector('.spread').hidden=true;
    inspect(key);explorer.showSource(key);
    window.scrollTo(0,0);
    return;
  }
  let which=type==='lean'?key:keyFor(type);
  // The address of a display opens the result that holds it. A display or heading outside the results opens in the paper.
  if(type&&!id&&!hasPage(which)){
    which=explorer.holder(type)??which;
    const outside=!hasPage(which)&&explorer.placeURL(type);
    if(outside){location.replace(outside);return}
  }
  if(hasPage(which)){
    if(which!==chapter)show(which);
  }else if(hasPage(key)){if(key!==chapter)show(key)}
  // The bare address is the main result, also when the reader goes back to it.
  else if(!chapter||!type&&chapter!==firstKey)show(firstKey);
  let scroll;
  if(type==='lean'&&claim&&key===chapter){
    $('term').value='';
    // Open the block first. A closed list cannot scroll to its entry.
    $('leanBody').open=true;
    declaration(name);scroll='formal';
    visual.reveal?.(name);
  }else{
    if(type)window.scrollTo(0,0);
    if(type==='connections')explorer.open();
  }
  if(scroll){
    const target = matchMedia('(max-width:940px)').matches && name ? 'signature' : scroll;
    $(target).scrollIntoView({block:'start'});
    if(target==='signature' || target==='connections' || target==='formal'){
      $(target).tabIndex=-1;
      $(target).focus({preventScroll:true});
    }
  }
}
$('term').oninput=terms;
if(!paneTemplate){
  window.addEventListener('hashchange',route);
  $('reader').addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(link?.href===location.href){e.preventDefault();route()}
  });
  // The explorer sets formulas itself, so it waits for KaTeX.
  visual.identify((el,form,scope)=>explorer.identify(el,scope,form));
  visual.typeset?.(explorer.passage);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',route);else route();
}

return {element,jump,sourceCard,relations,paneHead,terms,show,inspect,declaration,sourceNotes,
  identifyGuide(fn){visual?.identify(fn)},
  typesetGuide(fn){visual?.typeset?.(fn)},
  visualState(){return visual.save()},
  restoreVisual(state){visual.restore(state)},
  get chapter(){return chapter},get picked(){return picked},get selection(){return selection}};
}
const primaryReader=createReader(document);

// One dialog per document, shared by the main reader and its stacked panes.
;((captions)=>{
  const base=new URL(doc+'visual_proof/',document.baseURI);
  const dialog=document.createElement('dialog');
  dialog.id='plateViewer';
  dialog.setAttribute('aria-label','Visual guide');
  dialog.innerHTML=`
    <div class="plateTools">
      <div class="plateGroup">
        <button id="platePrev" aria-label="Previous plate" title="Previous plate (←)">←</button>
        <span id="plateCount" aria-live="polite" aria-atomic="true"></span>
        <button id="plateNext" aria-label="Next plate" title="Next plate (→)">→</button>
      </div>
      <div class="plateGroup plateZoom">
        <button id="plateZoomOut" aria-label="Zoom out">−</button>
        <button id="plateFit">Fit</button>
        <button id="plateZoomIn" aria-label="Zoom in">+</button>
      </div>
      <button id="plateClose" autofocus title="Close (Esc)">Close ×</button>
    </div>
    <div id="plateViewport" tabindex="0" aria-label="Plate image">
      <img draggable="false" alt="">
      <p role="status" hidden>Unable to load this plate. <a>Open the guide PDF</a></p>
    </div>`;
  document.body.append(dialog);
  const view=$('plateViewport'),image=view.querySelector('img'),error=view.querySelector('p');
  const prev=$('platePrev'),next=$('plateNext'),close=$('plateClose');
  let number,scale,opener,gesture,backdrop=false;
  const folder=(profile?.guideFolder??'pages')+'/';
  // The plate that a link leads to: a page of the guide shown here, as a picture or in its PDF.
  function linked(address){
    if(!address.startsWith(base.href))return;
    const [file,hash='']=address.slice(base.href.length).split('#');
    const picture=file.startsWith(folder)&&file.slice(folder.length).match(/^page-(\d+)\.png$/);
    const printed=file.endsWith('.pdf')&&!file.includes('/')&&(!profile?.guidePDF||file===encodeURI(profile.guidePDF))&&hash.match(/^page=(\d+)$/);
    const n=Number((picture||printed)?.[1])-1;
    return n>=1&&n<=captions.length?n:undefined;
  }
  function anchor(x,y){
    const rect=image.getBoundingClientRect(),frame=view.getBoundingClientRect();
    const fx=rect.width?(frame.left+x-rect.left)/rect.width:.5;
    const fy=rect.height?(frame.top+y-rect.top)/rect.height:.5;
    return {fx,fy};
  }
  function zoom(value,x=view.clientWidth/2,y=view.clientHeight/2,focus=anchor(x,y)){
    scale=Math.min(8,Math.max(1,value));
    if(image.naturalWidth){
      // At Fit, one source pixel occupies at most one physical display pixel.
      // Measure the viewport without zoom scrollbars so Fit restores its original size.
      const density=window.devicePixelRatio||1;
      const available=Math.min(view.offsetWidth,view.offsetHeight*image.naturalWidth/image.naturalHeight);
      const pixels=Math.min(image.naturalWidth,Math.floor(available*density));
      image.style.width=(pixels*scale/density)+'px';
      view.scrollLeft=focus.fx*image.offsetWidth-x;
      view.scrollTop=focus.fy*image.offsetHeight-y;
    }
    $('plateZoomOut').disabled=scale===1;
    $('plateZoomIn').disabled=scale===8;
  }
  function page(n){
    if(n<1||n>captions.length)return;
    gesture=null;
    number=n;
    $('plateCount').textContent='Plate '+n+' / '+captions.length;
    const active=document.activeElement;
    prev.disabled=n===1;
    next.disabled=n===captions.length;
    if(active===prev&&prev.disabled)next.focus();
    if(active===next&&next.disabled)prev.focus();
    error.hidden=true;
    image.hidden=false;
    image.alt=captions[n-1];
    image.src=new URL(folder+'page-'+(profile?.guidePages?.[n] ?? n+1)+'.png',base);
    error.querySelector('a').hash='page='+(n+1);
    zoom(1);
  }
  image.onload=()=>zoom(scale);
  image.onerror=()=>{image.hidden=true;error.hidden=false};
  new ResizeObserver(()=>{if(dialog.open)zoom(scale)}).observe(view);
  image.onclick=e=>{
    if(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents||
       matchMedia('(pointer:coarse), (max-width:720px)').matches)return;
    const rect=view.getBoundingClientRect();
    zoom(scale===8?1:scale*2,e.clientX-rect.left,e.clientY-rect.top);
  };
  // Keep the original image point under the midpoint as both fingers move.
  function pair([a,b]){
    const r=view.getBoundingClientRect();
    return {x:(a.clientX+b.clientX)/2-r.left,y:(a.clientY+b.clientY)/2-r.top,
      distance:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))};
  }
  function single(t,swipe){
    return {x:t.clientX,y:t.clientY,left:view.scrollLeft,top:view.scrollTop,swipe};
  }
  view.addEventListener('touchstart',e=>{
    if(image.hidden||!image.naturalWidth)return;
    e.preventDefault();
    if(e.touches.length===1)gesture=single(e.touches[0],scale===1);
    else if(e.touches.length===2){
      const {x,y,distance}=pair(e.touches);
      gesture={focus:anchor(x,y),distance,scale};
    }else gesture=null;
  },{passive:false});
  view.addEventListener('touchmove',e=>{
    if(!gesture)return;
    e.preventDefault();
    if(gesture.focus&&e.touches.length===2){
      const {x,y,distance}=pair(e.touches);
      zoom(gesture.scale*distance/gesture.distance,x,y,gesture.focus);
    }else if(!gesture.swipe&&e.touches.length===1){
      view.scrollLeft=gesture.left+gesture.x-e.touches[0].clientX;
      view.scrollTop=gesture.top+gesture.y-e.touches[0].clientY;
    }
  },{passive:false});
  view.addEventListener('touchend',e=>{
    if(!gesture)return;
    const start=gesture;
    // Lifting one finger after a pinch can start a pan, never a page turn.
    gesture=e.touches.length===1?single(e.touches[0],false):null;
    if(!start.swipe||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;
    if(Math.abs(dx)>=Math.min(80,view.clientWidth*.15)&&Math.abs(dx)>1.5*Math.abs(dy))
      page(number-Math.sign(dx));
  });
  view.addEventListener('touchcancel',()=>{gesture=null});
  prev.onclick=()=>page(number-1);
  next.onclick=()=>page(number+1);
  $('plateZoomIn').onclick=()=>zoom(scale*2);
  $('plateZoomOut').onclick=()=>zoom(scale/2);
  $('plateFit').onclick=()=>zoom(1);
  close.onclick=()=>dialog.close();
  dialog.onpointerdown=e=>{backdrop=e.target===dialog};
  dialog.onclick=e=>{
    if(backdrop&&e.target===dialog)dialog.close();
    backdrop=false;
  };
  dialog.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    switch(e.key){
      case 'Escape':dialog.close();break;
      case 'ArrowLeft':page(number-1);break;
      case 'ArrowRight':page(number+1);break;
      case 'Home':page(1);break;
      case 'End':page(captions.length);break;
      case '+':case '=':zoom(scale*2);break;
      case '-':zoom(scale/2);break;
      case '0':zoom(1);break;
      default:return;
    }
    e.stopPropagation();e.preventDefault();
  };
  dialog.onclose=()=>opener?.focus({preventScroll:true});
  document.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||dialog.open)return;
    const link=e.composedPath().find(el=>el.tagName==='A');
    const n=link&&linked(link.href);
    if(!n)return;
    e.preventDefault();e.stopPropagation();
    opener=link;
    error.querySelector('a').href=link.getRootNode().getElementById('plate')?.href||link.href;
    dialog.showModal();
    page(n);
  },true);
})(plateCaptions);
