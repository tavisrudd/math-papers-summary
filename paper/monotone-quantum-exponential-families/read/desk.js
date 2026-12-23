'use strict';
(()=>{
const desk=$('desk'), paper=$('paperText'), sidebar=$('sidebar');
// SVG anchors expose an animated href, without HTMLAnchorElement.hash.
// Use the document base just as the browser would for native navigation.
function linkURL(link){
  return link instanceof SVGAElement?new URL(link.getAttribute('href'),link.baseURI):link;
}
function displayLabel(target){
  return (target.id.startsWith('tab:')?'Table ':'Equation ')+target.lastElementChild.textContent;
}
for(const link of paper.querySelectorAll('svg.drawing a[href]')){
  const url=linkURL(link);
  if(url.origin!==location.origin||url.pathname!==location.pathname||url.search!==location.search||
     !url.hash||!paper.contains($(url.hash.slice(1))))continue;
  link.dataset.ref='';
  const title=link.querySelector('title');
  if(title){
    const target=$(url.hash.slice(1));
    link.setAttribute('aria-label',target.matches('.equation')?displayLabel(target):title.textContent);
    title.remove(); // The Reader's reference popup replaces the browser tooltip.
  }
}
const small=matchMedia('(max-width:720px)');
const headings=[...paper.querySelectorAll('h1,h2')];
// The contents menu also lists parts and subsections. Notation and panes still go by section.
const outline=[...paper.querySelectorAll(':scope>:is(h1,h2,h3[id],h4[id]):not(.paragraph)')];
// A display is a place of its own if the paper puts a figure there, or, outside the results, if it records what it follows from.
const recorded=el=>hasVisual(el.id)||!el.closest('[data-for]')&&['uses','context','sources'].some(kind=>nodes[el.id]?.[kind]?.length);
// So is a subsection for which the paper names the result to show.
const focused=new Set(profile.focused);
const contexts=[...paper.querySelectorAll('[data-for],h1,h2,h3[id],h4[id],.equation[id]')].filter(el=>
  el.dataset.for||el.matches('h1,h2')||(el.matches('.equation')?recorded(el):focused.has(el.id)));
const placeFor=el=>el.dataset.for||(el.matches('.equation')?el.id:undefined);
let pending=false;
const {element,jump,sourceCard}=primaryReader;
const macros={...createGuide.macros,...profile.macros};
const layouts=document.querySelectorAll('.layouts [data-layout]');
const toggleStack=$('toggleStack');
toggleStack.onclick=()=>layout(desk.dataset.layout==='paper'?'stack':'paper');
// Retain the top paragraph through changes in line wrapping.
let place;
function remember(){
  place=null;
  if(!paper.clientWidth)return;
  const rect=paper.getBoundingClientRect();
  const top=rect.top+Math.min(40,rect.height/3);
  const el=document.elementFromPoint(rect.left+rect.width*.5,top)?.closest('p,h1,h2,h3,h4,figure,li,.equation,[data-for]');
  // Between two blocks, keep the next one in place.
  const kept=el&&paper.contains(el)?el:[...paper.children].find(block=>block.getBoundingClientRect().bottom>top);
  if(kept)place={el:kept,delta:kept.getBoundingClientRect().top-rect.top};
}
function restore(){
  if(place&&paper.clientWidth)paper.scrollTop+=place.el.getBoundingClientRect().top-paper.getBoundingClientRect().top-place.delta;
}
const widthKey='paper-desk:width';
let sideWidth,stackSplit;
const clampSplit=n=>Math.max(25,Math.min(75,Math.round(n)));
function saveWidth(percent){
  sideWidth=clampSplit(percent);
  try{localStorage.setItem(widthKey,String(sideWidth))}catch{}
}
function applySplit(){
  const stacked=desk.dataset.layout==='stack';
  const reversed=desk.classList.contains('reverse');
  const value=stacked?stackSplit:sideWidth==null?null:reversed?sideWidth:100-sideWidth;
  if(value==null)desk.style.removeProperty('--split');
  else desk.style.setProperty('--split',value+'%');
  $('divider').setAttribute('aria-valuenow',value??(small.matches?50:55));
}
function layout(which){
  remember();
  desk.dataset.layout=small.matches&&which==='side'?'stack':which;
  applySplit();
  const expanded=desk.dataset.layout!=='paper';
  const toolbar=expanded?$('lock').parentNode:$('paperPDF').parentNode;
  if(toggleStack.parentNode!==toolbar)toolbar.insertBefore(toggleStack,expanded?$('lock'):null);
  toggleStack.setAttribute('aria-expanded',expanded);
  toggleStack.title=(expanded?'Hide':'Show')+' companion stack';
  toggleStack.setAttribute('aria-label',toggleStack.title);
  $('divider').setAttribute('aria-orientation',desk.dataset.layout==='stack'?'horizontal':'vertical');
  for(const btn of layouts)btn.setAttribute('aria-pressed',btn.dataset.layout===desk.dataset.layout);
  $('swap').hidden=['paper','notes'].includes(which);
  restore();
}
for(const btn of layouts)btn.onclick=()=>layout(btn.dataset.layout);
$('swap').onclick=()=>{desk.classList.toggle('reverse');applySplit()};
small.addEventListener('change',()=>layout(desk.dataset.layout));
layout(small.matches?'stack':'side');
const bar=$('divider');
function divide(n){
  const rewrap=desk.dataset.layout==='side';
  if(rewrap)remember();
  const value=clampSplit(n);
  if(rewrap)saveWidth(desk.classList.contains('reverse')?value:100-value);
  else stackSplit=value;
  applySplit();
  if(rewrap)restore();
}
// Measure from the initial contact so grabbing the edge never moves the split.
let drag;
bar.title='Drag to resize. Tap for more paper, more companion, or equal panes.';
function beginDrag(point,id){
  const vertical=desk.dataset.layout==='stack';
  drag={id,axis:vertical?'clientY':'clientX',size:vertical?desk.clientHeight:desk.clientWidth,
    start:vertical?point.clientY:point.clientX,value:+bar.getAttribute('aria-valuenow'),moved:false};
}
function moveDrag(point,touch){
  const delta=point[drag.axis]-drag.start;
  if(!drag.moved&&touch&&Math.abs(delta)<6)return;
  drag.moved=true;
  divide(drag.value+100*delta/drag.size);
}
function endDrag(touch){
  if(!drag.moved&&touch){
    const morePaper=desk.classList.contains('reverse')?35:65;
    divide(drag.value===50?morePaper:drag.value===morePaper?100-morePaper:50);
  }
  drag=null;
}
bar.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||drag)return;
  beginDrag(e,e.pointerId);
  if(e.pointerType!=='touch'){e.preventDefault();bar.setPointerCapture(e.pointerId)}
};
bar.onpointermove=e=>{
  if(drag?.id===e.pointerId)moveDrag(e,e.pointerType==='touch');
};
bar.onpointerup=e=>{
  if(drag?.id===e.pointerId)endDrag(e.pointerType==='touch');
};
bar.onpointercancel=bar.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
// Touch events stay on the original separator even when WebKit cancels
// pointer capture. Suppress scrolling only on the handle.
bar.addEventListener('touchstart',e=>{
  if(e.touches.length!==1){drag=null;return}
  e.preventDefault();
  beginDrag(e.touches[0],'touch');
},{passive:false});
bar.addEventListener('touchmove',e=>{
  if(drag?.id!=='touch')return;
  e.preventDefault();
  moveDrag(e.touches[0],true);
},{passive:false});
bar.addEventListener('touchend',e=>{
  if(drag?.id!=='touch')return;
  moveDrag(e.changedTouches[0],true);
  endDrag(true);
  saveLayout();
});
bar.addEventListener('touchcancel',()=>{drag=null});
bar.ondblclick=e=>{if(!e.sourceCapabilities?.firesTouchEvents)divide(50)};
bar.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  divide(+bar.getAttribute('aria-valuenow')+(['ArrowUp','ArrowLeft'].includes(e.key)?-3:3));
};
// The place that was opened or chosen, and what the pane shows for it. It stays until the reader moves the paper.
// Late formulas and fonts move the text too, so only the reader's own means of scrolling end it.
let held;
const release=()=>{held=undefined};
paper.addEventListener('wheel',e=>{if(e.deltaY&&!e.ctrlKey)release()},{passive:true});
paper.addEventListener('touchmove',release,{passive:true});
// The scroll bar belongs to the paper itself. A click in the text scrolls nothing.
paper.addEventListener('pointerdown',e=>{if(e.target===paper)release()});
document.addEventListener('keydown',e=>{
  if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key)&&!e.target.closest?.('#companion,.extraPane,dialog,input,textarea,select,button'))release();
});
// What the pane shows for an address: the choice of the paper at its heading, else the result or display that stands there.
function shownAt(target){
  if(target.matches('h1'))return;
  if(target.dataset.for)return target.dataset.for;
  if(target.matches('h2')||focused.has(target.id)||hasVisual(target.id))
    return hasVisual(target.id)?target.id:createGuide.sections?.[target.id]??profile.sections[target.id];
  const around=target.closest('[data-for]');
  return around?around.dataset.for:target.matches('.equation')&&nodes[target.id]?target.id:undefined;
}
function scrollToElement(box,target){
  if(box===paper)release();
  box.scrollTop+=target.getBoundingClientRect().top-box.getBoundingClientRect().top-20;
}
function jumpPaper(id,shown){
  const target=$(id);
  if(!target||!paper.contains(target))return;
  if(desk.dataset.layout==='notes')layout(small.matches?'stack':'side');
  typesetAround(target);
  scrollToElement(paper,target);
  destination=id;
  const key=shown??shownAt(target);
  held=key&&{id,key};
  follow();
}
// A link to another of our papers shows its title, date and abstract, as the lists of papers do.
const otherPaper='a[href*="paper/"][href$="/"]',papers=JSON.parse(document.getElementById('papers')?.textContent||'{}');
function paperCard(link){
  const record=papers[link.pathname.match(/\/paper\/([\w-]+)\/$/)?.[1]];
  if(!record)return;
  const box=element('div','','other-paper'),text=element('div','','abstract');
  // Both are HTML that the site build made from the paper.
  text.innerHTML=record.abstract;
  box.append(Object.assign(element('h3',''),{innerHTML:record.title}),text);
  window.renderMathInElement?.(box,{throwOnError:false});
  return [element('small',`${longDate(record.released)} · ${record.pages} pages`),box];
}
const panels=[];
function targetPane(type){
  const match=panels.find(p=>p.mode===type&&!p.pinned)||panels.find(p=>p.mode===type);
  const target=match||panels[0];
  const rect=target.host.getBoundingClientRect(),box=sidebar.getBoundingClientRect();
  if(rect.top<box.top)sidebar.scrollTop+=rect.top-box.top;
  else if(rect.bottom>box.bottom)sidebar.scrollTop+=rect.bottom-box.bottom;
  return target;
}
function refreshStack(){
  for(const p of panels){
    p.close.disabled=panels.length===1;
  }
}
function addPane(type,key=panels[0].current){
  const host=element('div','','extraPane');
  const root=host.attachShadow({mode:'open'});
  for(const link of document.querySelectorAll('head link[rel=stylesheet]'))root.append(link.cloneNode());
  const frame=element('div','','book embedded');
  frame.append(paneTemplate.cloneNode(true));
  root.append(frame);
  const handle=element('div','','paneHandle');
  handle.tabIndex=0;
  handle.setAttribute('role','separator');
  handle.setAttribute('aria-label','Resize adjacent companion panes');
  handle.setAttribute('aria-orientation','horizontal');
  handle.setAttribute('aria-valuenow','50');
  function resize(delta){
    const upper=handle.previousElementSibling;
    const a=upper.offsetHeight,b=host.offsetHeight;
    const height=Math.max(140,Math.min(a+b-140,a+delta));
    const unit=(+upper.style.flexGrow||1)+(+host.style.flexGrow||1);
    upper.style.flexGrow=unit*height/(a+b);
    host.style.flexGrow=unit*(a+b-height)/(a+b);
    handle.setAttribute('aria-valuenow',Math.round(100*height/(a+b)));
  }
  handle.onpointerdown=e=>handle.setPointerCapture(e.pointerId);
  handle.onpointermove=e=>{
    if(handle.hasPointerCapture(e.pointerId))resize(e.clientY-handle.getBoundingClientRect().top-handle.offsetHeight/2);
  };
  handle.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();resize(e.key==='ArrowUp'?-18:18);
  };
  sidebar.append(handle,host);
  const pane=createPane(root,createReader(root),host);
  panels.push(pane);
  if(type==='ref'){pane.select(key,'links');pane.showReference(key)}
  else pane.select(key,type);
  if(profile.overview)follow();
  refreshStack();
  sidebar.scrollTop=sidebar.scrollHeight;
}
function removeLast(){
  const {host}=panels.pop();
  host.previousElementSibling.remove();
  host.remove();
}
function closePane(host){
  if(panels.length===1)return;
  if(host===panels[0].host){
    panels[0].restore(panels[1].save());
    host=panels[1].host;
  }
  const i=panels.findIndex(p=>p.host===host);
  panels.splice(i,1);
  host.previousElementSibling.remove();
  host.remove();
  refreshStack();
}
function createPane(root,api,host){
  const $=id=>root.getElementById(id)||document.getElementById(id);
  const {terms,show,declaration}=api;
  function inspect(id){
    api.inspect(id);
    companion.toggleAttribute('data-featured',hasVisual(id));
  }
  const companion=$('companion'),scroller=$('compScroll');
  // Text has gone under the heading of the pane.
  scroller.addEventListener('scroll',()=>companion.toggleAttribute('data-scrolled',scroller.scrollTop>4),{passive:true});
  const noLean=element('p','','no-lean');
  $('formal').after(noLean);
  // Share the interactive controls and their state across both views.
  const explorer=$('fullProof');
  // The figure belongs to the connections, below the links.
  $('connections').append(companion.querySelector('.spread'));
  if(root!==document)$('toggleStack').onclick=()=>layout('paper');
  const actions=companion.querySelectorAll('button[data-pane]');
  // Beside the title the connections can be those of the whole paper (overview.py).
  const overview=element('div','','paper-overview');
  $('map').before(overview);
  // Below the figure: the definitions that the texts use, then other papers.
  const definitions=element('div','','overview-terms');
  function showOverview(on){
    on=on&&!!profile.overview;
    if(companion.hasAttribute('data-overview')===on)return;
    if(on&&!overview.firstChild){
      fillOverview(overview,api);
      for(const name of Object.keys(profile.overview.terms)){
        const [title,card]=metaCard('term:'+name,true),section=element('div','','term-section'),lead=profile.overview.terms[name].section;
        section.dataset.term='term:'+name;
        section.append(element('h3',lead?.title||title),...lead?[prose(lead.text)]:[],card);
        definitions.append(section);
      }
      if(profile.overview.elsewhere.length)definitions.append(overviewSection('Where else it appears','overview-matters',profile.overview.elsewhere.map(prose)));
      if(profile.overview.related.length)definitions.append(relatedPapers());
      $('connections').append(definitions);
    }
    companion.toggleAttribute('data-overview',on);
    if(mode==='links')scroller.scrollTop=0;
  }
  let pinned=false,current,mode='links',restoreMode='links',reference,symbolRef;
  const close=companion.querySelector('.closePane');
  close.onclick=()=>visit(()=>closePane(host));
  for(const btn of actions){
    const group=element('span','','tabPair'),add=element('button','+','addPane');
    add.title='Open '+btn.textContent+' in a new pane';
    add.setAttribute('aria-label',add.title);
    add.onclick=()=>visit(()=>addPane(btn.dataset.pane,current));
    btn.before(group);group.append(btn,add);
  }
  if(root!==document)root.addEventListener('click',binding);
  bindPreviews(companion,symbolSelector+','+nodeSelector+',.source-links a,.term,[data-source],'+otherPaper);
  api.identifyGuide((el,form,scope)=>identify(el,scope,form));
  // A passage of the paper inside the figure. Its places keep their addresses in the paper itself.
  api.typesetGuide(({html,scopes},box=element('div','','citation-copy'))=>{
    box.innerHTML=html;
    for(const el of box.querySelectorAll('[id]'))el.removeAttribute('id');
    notation.render(box,()=>scopes);
    return box;
  });

  function pin(on){
    pinned=on;
    $('lock').setAttribute('aria-pressed',on);
    $('lock').textContent=on?'Unpin':'Pin';
  }
  $('lock').onclick=()=>{pin(!pinned);if(!pinned)follow()};
  const paneName=which=>[...actions].find(b=>b.dataset.pane===which).textContent;
  function pane(which){
    mode=which;
    if(which!=='ref')restoreMode=which;
    companion.dataset.pane=which;
    for(const btn of actions)btn.setAttribute('aria-pressed',btn.dataset.pane===which);
    scroller.scrollTop=0;
    if(which==='notation')glossary();
    if(which==='lean')terms();
  }
  function select(id,which){
    showOverview(false);
    const featured=hasGuide(id);
    if(featured&&api.chapter!==id)show(id,block=>renderBlock(block,document.getElementById(id)));

    if(current!==id||api.picked!==id){
      inspect(id);
    }
    current=id;
    if(panels[0]?.host===host)for(const el of contexts)el.classList.toggle('active',placeFor(el)===id);
    const n=nodes[id];
    $('locate').textContent=nodeName(n);
    $('locate').title='Find this statement in the paper';
    explorer.hidden=!hasPage(id);
    if(hasPage(id))explorer.hash=id;
    // An added pane that shows Lean stays with it, and says when a result has none.
    if(which==='visual'||which==='lean'&&!claims[id]&&root===document)which='links';
    companion.toggleAttribute('data-no-lean',!claims[id]);
    noLean.textContent='No Lean for '+n.number+'.';
    for(const btn of actions)btn.parentElement.hidden=btn.dataset.pane==='lean'&&!claims[id]&&which!=='lean';
    if(which==='notation'&&mode==='notation')return;
    pane(which);
  }
  $('locate').onclick=()=>visit(()=>jumpPaper(current,current));
  // Every reference has the same frame: its title, what the paper says there, and rows of links.
  const action=(text,onclick)=>Object.assign(element('button',text),{onclick});
  const back=()=>action('← Back to '+paneName(restoreMode),()=>{pane(restoreMode);follow()});
  // A link to a place in the paper, named like its heading or its result.
  function placeLink(key){
    const link=jump(key,'');
    link.dataset.passage='';
    if(nodes[key]?.page)link.append(nodeName(nodes[key]));
    else{
      const {label,name}=describe(document.getElementById(key),false);
      link.append(...label?[label+' · ']:[],...name);
    }
    return link;
  }
  const placeOf=el=>{const block=paragraphBlock(el);return block.dataset.for||sections.get(block)};
  function citing(id,known=new Set()){
    const target=$(id),places=new Set();
    for(const link of paper.querySelectorAll('a[data-ref]')){
      if(linkURL(link).hash!=='#'+id||target.contains(link))continue;
      const key=placeOf(link);
      if(key!==id&&!known.has(key))places.add(key);
    }
    return [...places];
  }
  // What the paper takes from a source: the place in it, the use, and how the hypotheses match.
  function sourceUses(sources){
    return sources.filter(([,node])=>node.detail||node.cited||node.conventions?.length).map(([,node])=>{
      const use=element('section','','source-context'),[pinpoint,purpose]=(node.detail||node.cited||'').split('\n\n');
      if(purpose){
        // The record names each use after the source, as in Beauville · quantum products.
        const topic=node.title.split(' · ').slice(1).join(' · ');
        if(sources.length>1&&topic)use.append(element('h4',topic[0].toUpperCase()+topic.slice(1)));
        use.append(element('p',purpose));
      }
      if(pinpoint)use.append(element('p',pinpoint,'pinpoint'));
      use.append(api.sourceNotes(node));
      renderMathInElement(use,{macros,throwOnError:false});
      return use;
    });
  }
  function referenceRows(target){
    const id=target.id,rows=[];
    if(id.startsWith('bib-')){
      const sources=Object.entries(nodes).filter(([,node])=>node.bib===id),keys=new Set(sources.map(([key])=>key));
      const cited=Object.keys(nodes).filter(key=>nodes[key].sources.some(source=>keys.has(source)));
      rows.push(['Used for','What the paper takes from this source',sourceUses(sources)],
        ['Cited by','Results that rely on this source',cited.map(placeLink)],
        [cited.length?'Also in':'Cited in','Other places that cite it',citing(id,new Set(cited)).map(placeLink)]);
      return rows;
    }
    if(target.matches('h1,h2,h3,h4')){
      const level=[...paper.children],start=level.indexOf(target),rank=el=>el.matches('.part')?1.5:+el.tagName[1];
      const end=level.findIndex((el,i)=>i>start&&el.matches('h1,h2,h3,h4')&&!el.matches('.paragraph')&&rank(el)<=rank(target));
      const inside=level.slice(start+1,end<0?undefined:end).filter(el=>el.matches('.statement')&&nodes[el.id]);
      rows.push(['Results','Results stated there',inside.map(el=>placeLink(el.id))]);
    }else{
      const around=placeOf(target),place=around===id?sections.get(paragraphBlock(target)):around;
      if(place&&place!==id&&place!=='paper-start')rows.push(['In','Where it stands',[placeLink(place)]]);
    }
    rows.push(['Cited in','Places that refer to it',citing(id).map(placeLink)]);
    return rows;
  }
  function showReference(id,link){
    const target=$(id);
    if(!target||!paper.contains(target))return;
    symbolRef=null;
    reference=id;
    const {label,name,copy}=describe(target,true,link),source=id.startsWith('bib-');
    const number=label&&jump(id,label);
    if(number){number.dataset.passage='';number.title='Find this in the paper'}
    const actions=[back(),action(source?'Go to bibliography →':'Go to passage →',()=>visit(()=>{pane(restoreMode);jumpPaper(id)}))];
    if(nodes[id])actions.push(action('See connections →',()=>visit(()=>targetPane('links').select(id,'links'))));
    const head=api.paneHead(number,source?copy.childNodes:name,actions);
    head.classList.toggle('entry',source);
    $('citation').replaceChildren(head,...source?[]:[copy],api.relations(referenceRows(target)));
    pane('ref');
  }
  function showMeta(kind){
    symbolRef=null;
    const [title,box]=metaCard(kind,true);
    $('citation').replaceChildren(api.paneHead(null,[title],[back()]),box);
    pane('ref');
  }
  for(const btn of actions)btn.onclick=()=>visit(()=>{
    const which=btn.dataset.pane;
    if(which==='ref')showReference(reference||current);
    else {pane(which);follow()}
  });
  function openResult(id,which){
    if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
    select(id,which);
    jumpPaper(id,id);
  }
  // Never remove height above the pointer while it is moving through the list.
  const list=$('glossary');
  let collapseTimer;
  list.onpointerenter=()=>clearTimeout(collapseTimer);
  list.onpointerleave=()=>{
    clearTimeout(collapseTimer);
    collapseTimer=setTimeout(()=>{
      for(const row of list.querySelectorAll('details[data-preview]')){
        delete row.dataset.preview;
        if(!row.matches(':focus-within'))row.open=false;
      }
    },450);
  };
  function glossary(sectionId=contents.dataset.key||'paper-start'){
    const box=$('glossary');
    const sameSection=box.dataset.scope===sectionId;
    if(sameSection&&box.dataset.debug===String(notation.debug))return;
    box.dataset.debug=String(notation.debug);
    box.dataset.scope=sectionId;
    const matches=symbols.filter(entry=>notation.visible(entry)&&sections.get(paragraphBlock($(entry.scope)))===sectionId);
    if(sameSection){
      for(const row of [...box.children].slice(1))row.remove();
    }else{
      const head=element('header','','glossary-head'),title=element('h2','Abstract');
      if(sectionId!=='paper-start'){
        // The contents menu has the heading with its formulas set, also before the text itself is typeset.
        const link=[...sectionLinks.children].find(a=>a.dataset.id===sectionId);
        title.replaceChildren(...link.cloneNode(true).childNodes);
      }
      head.append(title,margin.toggle());
      box.replaceChildren(head);
      scroller.scrollTop=0;
    }
    markSymbol(null);
    if(!matches.length)box.append(element('p','No notation has been annotated for this section.'));
    for(const entry of matches){
      const row=element('details',''), heading=element('summary',''), token=element('span','');
      katex.render(entry.forms[0],token,{macros});
      heading.append(token,element('span',entry.title));
      if(entry.state!=='reviewed')heading.append(element('span',notation.reviewLabel(entry),'notation-status'));
      row.dataset.entry=symbols.indexOf(entry);
      row.append(heading);
      row.onpointerenter=e=>{if(e.pointerType==='mouse')markSymbol(entry)};
      row.onpointerleave=()=>markSymbol(null);
      row.addEventListener('focusin',()=>{if(heading.matches(':focus-visible'))markSymbol(entry)});
      row.addEventListener('focusout',()=>markSymbol(null));
      let timer;
      heading.onpointermove=e=>{
        if(!mouse.matches||e.pointerType!=='mouse'||row.open)return;
        clearTimeout(timer);
        timer=setTimeout(()=>{
          if(row.open||!row.isConnected)return;
          row.dataset.preview='';
          row.open=true;
        },180);
      };
      heading.onpointerleave=()=>clearTimeout(timer);
      heading.onclick=e=>{
        clearTimeout(timer);
        if(row.hasAttribute('data-preview')){
          e.preventDefault();
          delete row.dataset.preview;
        }
      };
      row.ontoggle=()=>{
        if(!row.open||row.children.length>1)return;
        const body=definitionBox(entry);
        const go=element('button','Go to '+entry.origin+' →');
        go.onclick=()=>visit(()=>{jumpPaper(entry.source)});
        body.replaceChild(go,body.lastElementChild);
        row.append(body);
      };
      box.append(row);
    }
  }
  function revealSymbol(id){
    const section=sections.get(paragraphBlock(document.getElementById(symbols[id].scope)));
    glossary(section);
    const row=$('glossary').querySelector('details[data-entry="'+id+'"]');
    if(!row)return;
    delete row.dataset.preview;
    row.open=true;
    scrollToElement(scroller,row);
  }
  function symbolCard(id,form){
    if(!notation.visible(symbols[id]))return showReference(symbols[id]?.source||current);
    hidePreview();
    symbolRef=[id,form];
    const entry=symbols[id];
    reference=entry.source;
    const token=element('span',''),body=definitionBox(entry),origin=jump(entry.source,entry.origin);
    katex.render(entry.forms[form],token,{macros});
    for(const part of body.querySelectorAll('small'))part.remove();
    origin.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();e.stopPropagation();
      visit(()=>showReference(entry.source));
    };
    $('citation').replaceChildren(
      api.paneHead(token,[entry.title],[back(),action('Go to '+entry.origin+' →',()=>visit(()=>{pane(restoreMode);jumpPaper(entry.source)})),margin.toggle()]),
      body,api.relations([['Defined in','Where the paper introduces it',[origin]],['Scope','Where it has this meaning',[element('span',entry.frame)]]]));
    if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
    pane('ref');
  }

  function navigateLink(link,id){
    if($(id)&&paper.contains($(id))){
      if(link.closest('.statement h3')&&paper.contains(link))openResult(id,'links');
      else if(link.closest('.equation')&&paper.contains(link))jumpPaper(id);
      else{
        if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
        showReference(id,link);
      }
      return;
    }
    const [type,key,name]=id.split('/');
    if(type==='lean'&&claims[keyFor(key)]){
      if(keyFor(key)!==current)openResult(keyFor(key),'lean');
      $('term').value='';
      pane('lean');declaration(name);
      scrollToElement(scroller,$('signature'));
      const proof=$('proof-'+($(current)?.dataset.proof||current));
      if(name&&proof){
        const passage=passages.get(name);
        highlight(passage);
        scrollToElement(paper,passage||proof);
      }
    }else if(type==='node'){
      if(nodes[key].page)openResult(key,'links');
      else {showOverview(false);inspect(key);pane('links')}
      scroller.scrollTop=0;
    }else if(hasGuide(keyFor(type)))openResult(keyFor(type),'links');
  }

  function sync(key,atTitle){
    if(pinned)return;
    if(mode==='notation')glossary();
    if(mode==='ref'||!key)return;
    if(key!==current)select(key,mode);
    showOverview(atTitle);
  }
  function refreshNotation(){
    if(mode==='notation')glossary($('glossary').dataset.scope);
    if(mode==='ref'&&symbolRef&&!notation.visible(symbols[symbolRef[0]]))showReference(reference);
  }
  function configure(item,id){
    if(Number(item.weight)>0)host.style.flexGrow=item.weight;
    select(id,item.mode==='ref'?'links':item.mode);
    if(item.mode==='ref'){
      const ref=typeof item.reference==='string'&&paper.contains(document.getElementById(item.reference));
      showReference(ref?item.reference:id);
    }
    if(item.pinned){
      pin(true);
      if(mode==='notation'&&headings.some(h=>h.id===item.scope))glossary(item.scope);
    }
  }
  function save(){
    return {
      overview:companion.hasAttribute('data-overview'),
      mode, current, picked:api.picked, pinned, restoreMode, reference, symbolRef,
      scope:$('glossary').dataset.scope, opened:[...$('glossary').children].flatMap((el,i)=>el.open&&!el.hasAttribute('data-preview')?[i]:[]),
      declaration:api.selection?.name, scroll:scroller.scrollTop,
      visual:api.visualState(),weight:host.style.flexGrow,term:$('term').value
    };
  }
  function restore(state){
    host.style.flexGrow=state.weight;
    pin(state.pinned);
    select(state.current,state.mode==='ref'?state.restoreMode:state.mode);
    if(hasGuide(state.current))api.restoreVisual(state.visual);
    if(state.picked!==state.current&&nodes[state.picked])inspect(state.picked);
    showOverview(state.overview);
    if(claims[state.current]&&state.declaration){
      $('term').value='';declaration(state.declaration);
    }
    if(state.scope&&state.mode==='notation'){
      glossary(state.scope);
      [...$('glossary').children].forEach((el,i)=>{
        if(el.tagName==='DETAILS')el.open=state.opened.includes(i);
      });
    }
    if(state.mode==='ref'){
      if(state.symbolRef)symbolCard(...state.symbolRef);
      else showReference(state.reference);
    }

    scroller.scrollTop=state.scroll;

    $('term').value=state.term;
    if(mode==='lean')terms();
  }
  function leanStep(key,name,paragraph){
    select(key,'lean');declaration(name);scrollToElement(scroller,$('signature'));
    highlight(paragraph);scrollToElement(paper,paragraph);
  }
  if(root===document)select(firstKey,'links');
  return {host,close,configure,save,restore,sync,select,openResult,navigateLink,symbolCard,revealSymbol,showReference,showMeta,leanStep,refreshNotation,
    get mode(){return mode},get pinned(){return pinned},get current(){return current}};
}

function follow(){
  if(!paper.clientHeight)return;
  const top=paper.getBoundingClientRect().top+Math.min(125,paper.clientHeight*.29);
  const above=el=>el.getBoundingClientRect().top<=top;
  const h=headings.findLast(above)||headings[0];
  activeSection(h,outline.findLast(above)||h);
  // A display inside a result gives way to the result once it is out of view.
  const inView=el=>!el.matches('.equation')||!el.parentElement.closest('[data-for]')||el.getBoundingClientRect().bottom>paper.getBoundingClientRect().top;
  const context=contexts.findLast(el=>above(el)&&inView(el))||headings[0];
  let key=held?.key??placeFor(context);
  if(!key){
    key=createGuide.sections?.[context.id]??profile.sections[context.id];
    if(!key)key=contexts.slice(contexts.indexOf(context)+1).find(el=>el.dataset.for)?.dataset.for;
  }
  for(const p of panels)p.sync(key,!held&&context.id==='paper-start');
}
paper.onscroll=()=>{
  if(pending)return;
  pending=true;requestAnimationFrame(()=>{
    pending=false;
    // A search in the page, for one, scrolls without any of the events above.
    const place=held&&$(held.id)?.getBoundingClientRect(),box=paper.getBoundingClientRect();
    if(place&&(place.bottom<box.top||place.top>box.bottom))release();
    follow();
  });
};
// The number of a place in the paper, its name, and a copy of what stands there.
function describe(target,full=true,link){
  const id=target.id,title=target.matches('h1,h2,h3,h4'),copy=element('div','','citation-copy');
  const clone=el=>{
    const box=el.cloneNode(true);
    for(const extra of box.querySelectorAll('.permalink,.jumpbar,.lean-step'))extra.remove();
    return box;
  };
  typeset([paragraphBlock(target)]);
  let label='',name=[];
  if(title){
    const heading=clone(target),part=heading.querySelector(':scope>span:not(.math)'),first=heading.firstChild;
    if(target.matches('.part')&&part){label=part.textContent.trim();part.remove()}
    else if(first?.nodeType===3){
      const [,number,rest]=first.data.match(/^\s*([A-Z]|[A-Z]?\.?\d[\d.]*)[\s\u2002]+(.*)$/s)||[];
      if(number){label=(/^[A-Z]/.test(number)?'Appendix ':'Section ')+number.replace(/\.$/,'');first.data=rest}
    }
    name=[...heading.childNodes];
    if(!full)return {label,name,copy};
    // A part opens with the heading of its first section.
    let group=target.nextElementSibling;
    for(;group?.matches('h1,h2,h3,h4');group=group.nextElementSibling)copy.append(element('h3',group.textContent));
    if(group){typeset([paragraphBlock(group)]);copy.append(...clone(group).childNodes)}
  }else{
    copy.append(...clone(target).childNodes);
    // The paper's own links print the number of a figure, a table or an entry.
    const printed=[...paper.querySelectorAll('a[data-ref]')].find(link=>linkURL(link).hash==='#'+id&&!target.contains(link))?.textContent;
    const heading=target.matches('.statement')&&copy.querySelector('h3');
    if(heading){
      const number=heading.querySelector('a');
      label=number.textContent;number.remove();
      if(heading.firstChild?.nodeType===3)heading.firstChild.data=heading.firstChild.data.trimStart();
      name=[...heading.childNodes];heading.remove();
    }else if(id.startsWith('bib-')){
      label='['+(printed||[...target.parentNode.children].indexOf(target)+1)+']';
      // Some bibliographies print the label in the entry too.
      const text=document.createTreeWalker(copy,NodeFilter.SHOW_TEXT).nextNode();
      if(text)text.data=text.data.replace(/^\s*\[[^\]]+\]\s*/,'');
      for(const p of copy.querySelectorAll('p'))p.replaceWith(...p.childNodes);
    }else if(target.matches('.equation')){
      label=displayLabel(target);
      copy.lastElementChild.remove();
    }
    else{
      const kind={fig:'Figure',tab:'Table'}[id.split(':')[0]];
      label=kind&&printed?kind+' '+printed:printed||'From the paper';
    }
  }
  for(const el of copy.querySelectorAll('[id]'))el.removeAttribute('id');
  // Several areas can cite distinct parts of the same numbered result.
  const citation=link instanceof SVGAElement&&link.getAttribute('aria-label');
  if(label&&citation&&citation.startsWith(label+','))label=citation;
  return {label,name,copy};
}
for(const el of paper.querySelectorAll('.statement')){
  const key=el.id;
  if(!nodes[key])continue;
  const row=element('div','','jumpbar');
  const opts=claims[key]?['links','lean']:['links'];
  for(const type of opts){
    const title={lean:'Lean · '+nodes[key].coverage.replaceAll('_',' '),links:'Connections'}[type];
    const btn=element('button',title);
    btn.onclick=()=>visit(()=>targetPane(type).openResult(key,type));
    row.append(btn);
  }
  const proofKey=el.dataset.proof||key;
  for(const passage of paper.querySelectorAll('.written[data-for="'+CSS.escape(proofKey)+'"]')){
    const part=passage.dataset.part,joint=el.dataset.proofPart;
    if(joint&&part!==joint)continue;
    const proof=element('button',part&&!joint?'Proof '+part+' ↓':proofKey===key?'Proof ↓':'Joint proof ↓');
    proof.onclick=()=>visit(()=>jumpPaper(passage.id));
    row.append(proof);
  }
  if(claims[key]&&$('proof-'+key)&&!createGuide.proofLinks?.[key]){
    const formal=element('button','Lean · '+nodes[key].coverage.replaceAll('_',' '),'lean-step');
    formal.onclick=()=>visit(()=>targetPane('lean').select(key,'lean'));
    $('proof-'+key).append(formal);
  }
  el.append(row);
}
const toc=$('toc'),contents=$('contents'),menu=$('sectionList'),peek=$('peek');
const mouse=matchMedia('(hover:hover) and (pointer:fine)');
const sectionLinks=$('sectionLinks');
for(const heading of outline){
  const anchor=jump(heading.id,'');
  anchor.className='permalink';
  anchor.title='Permalink to '+heading.textContent;
  anchor.setAttribute('aria-label',anchor.title);
  anchor.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l2-2"/></svg>';
  heading.prepend(anchor);
}
for(const heading of paper.querySelectorAll(':scope>:is(h1,h2,h3[id],h4[id]):not(.paragraph),.statement[id]')){
  const result=heading.matches('.statement'),node=nodes[heading.id];
  const label=result?(node?nodeName(node):heading.querySelector('h3').textContent):heading.textContent;
  const link=jump(heading.id,heading.id==='paper-start'?'Title & abstract':label);
  link.dataset.id=heading.id;
  link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();e.stopPropagation();closeMenu();
    contents.focus({preventScroll:true});
    visit(()=>{
      jumpPaper(heading.id);
    });
  };
  link.className=result?'result':heading.matches('.part')?'part':heading.matches('h3,h4')?'subsection':heading.matches('.closing')?'section closing':'section';
  sectionLinks.append(link);
}
let activeHeading;
// The bar names the section, or the part while its own heading is at the top. The menu marks the exact place.
function activeSection(section,heading){
  if(activeHeading===heading)return;
  activeHeading=heading;
  contents.dataset.key=section.id;
  const shown=heading.matches('.part')?heading:section;
  for(const link of sectionLinks.querySelectorAll('a')){
    const id=link.hash.slice(1);
    if(id===heading.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
    if(id===shown.id)contents.replaceChildren(...link.cloneNode(true).childNodes);
  }
}
const {close:closeMenu}=searchableMenu({bar:toc,button:contents,menu,filter:$('sectionFilter'),list:sectionLinks,
  pane:$('manuscript'),hover:[toc],hidePreview:()=>hidePreview()});
document.addEventListener('pointerdown',e=>{if(!peek.contains(e.target))hidePreview()});
// Match authored spellings only in math, with the innermost scope winning.
const notation=createNotation(JSON.parse($('notation').textContent),macros);
const {symbols,identify}=notation;
for(const target of paper.querySelectorAll('.diagram-symbol')){
  if(!identify(target,target.dataset.scope,target.dataset.spelling))target.remove();
}
// Pointing at an entry of the notation list marks the symbol in the text, in every section that uses this definition.
function markSymbol(entry){
  for(const el of paper.querySelectorAll('.listed'))el.classList.remove('listed');
  if(!entry)return;
  const same=symbols.flatMap((other,id)=>notation.visible(other)&&other.title===entry.title&&other.meaning===entry.meaning&&other.source===entry.source?[`.katex-html [data-symbol="${id}"]`]:[]);
  for(const el of paper.querySelectorAll(same.join()))if(!el.closest('.symbol-notes'))el.classList.add('listed');
}
const definitionBox=(entry,spelling)=>notation.definitionBox(entry,spelling,'#'+entry.source,()=>{
  hidePreview();
  if(viewer.open)viewer.close();
  visit(()=>{
    if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
    targetPane('ref').showReference(entry.source);
  });
},scopesAt($(entry.scope)));
// The byline: the author, the release history of the paper and a note on this Reader. The facts come from the paper's records.
const paperMeta=JSON.parse(document.getElementById('paperMeta')?.textContent||'{}');
const longDate=day=>new Date(day+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
function outLink(text,href){
  const a=element('a',text);
  a.href=href;
  if(!href.startsWith('mailto:')){a.target='_blank';a.rel='noopener'}
  return a;
}
const doiLink=(text,doi)=>outLink(text,'https://doi.org/'+doi);
// How long the claimed version came before each later work of others that the record names.
function precedes(priority,versions){
  const version=versions.find(v=>v.version===priority.version),day=d=>Date.parse(d+'T00:00:00Z');
  return (priority.events||[]).filter(event=>!event.version&&day(event.date)>day(version.date)).map(event=>{
    const days=Math.round((day(event.date)-day(version.date))/864e5);
    return {version,event,gap:`${days} day${days===1?'':'s'}`};
  });
}
function priorityBox(priority,versions,full){
  const box=element('div','','meta-priority'),claim=element('p','');
  const byVersion=Object.fromEntries(versions.map(v=>[v.version,v]));
  const surname=(paperMeta.author?.name||'').split(' ').at(-1);
  claim.append(element('strong',priority.claim));
  if(priority.detail)claim.append(' '+priority.detail);
  box.append(claim);
  for(const {version,gap,event} of precedes(priority,versions)){
    const line=element('p','','meta-before');
    line.append(`${version.version} was public ${gap} before `,outLink(event.who,event.url),
      ' (',element('span',longDate(event.date),'when'),').');
    box.append(line);
  }
  if(full){
    const list=element('ol','','meta-timeline');
    for(const event of priority.events||[]){
      const own=byVersion[event.version],item=element('li','');
      item.classList.toggle('key',event.version===priority.version);
      const when=own?doiLink(longDate(own.date),own.doi):outLink(longDate(event.date),event.url);
      when.className='when';
      item.append(when,element('span',own?`${surname}, ${own.version}`:event.who,'who'),element('span',event.what,'what'));
      list.append(item);
    }
    box.append(list);
  }
  if(priority.guide)box.append(outLink(priority.guide.text+' ↗',priority.guide.url));
  return box;
}
// [title, body] for a byline target; the full form is the one in the companion pane.
function metaCard(kind,full){
  const box=element('div','','paper-meta');
  if(kind==='author'){
    const {name,role,email,github,site}=paperMeta.author;
    box.append(element('p',role,'meta-role'),primaryReader.relations([
      ['Email','Write to the author',email?[outLink(email,'mailto:'+email)]:[]],
      ['GitHub','Repositories of the papers and their proofs',github?[outLink(github.replace('https://',''),github)]:[]],
      ['Research','More about this research',site?[outLink('Papers and guides',site)]:[]]]));
    return [name,box];
  }
  if(kind.startsWith('term:')){
    const {title,text,pictures,more}=profile.overview.terms[kind.slice(5)],row=element('div','','pictures');
    for(const {image,carbon,alt,caption,title,mark} of pictures){
      const figure=element('figure',''),img=element('img',''),note=prose(caption),frame=element('div','','frame');
      img.alt=alt;
      if(carbon){
        img.dataset.atlas=image;
        img.dataset.carbon=carbon;
        setDiagramTheme(img);
      }else img.src=image;
      note.className='note';
      frame.append(img);
      if(mark){
        // A fine line from the point to its name, at the nearer upper corner.
        const right=mark.x>=50,X=right?97:3,svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),line=document.createElementNS(svg.namespaceURI,'path');
        svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
        line.setAttribute('d',`M${mark.x} ${mark.y}L${X} 12`);svg.append(line);
        const name=element('span',mark.text,right?'mark right':'mark'),point=element('i','','point');
        point.style.left=mark.x+'%';point.style.top=mark.y+'%';
        frame.append(svg,point,name);
      }
      figure.append(...title?[element('h4',title)]:[],frame,note);
      row.append(figure);
    }
    const about=prose(text);
    about.append(' ',outLink(more.text+' ↗',more.url));
    box.classList.add('term-card');
    box.append(about,row);
    return [title,box];
  }
  if(kind==='feedback'){
    box.append(element('p','This interactive Reader is experimental. Reports of errors and suggestions are welcome.'),
      outLink('Email feedback',paperMeta.feedback));
    return ['Experimental reader',box];
  }
  const {concept,versions,priority}=paperMeta.history,first=versions[0],last=versions.at(-1);
  const stamp=v=>`${longDate(v.date)} · ${v.version}`;
  if(priority)box.append(priorityBox(priority,versions,full));
  box.append(primaryReader.relations([
    ['First','First published',[doiLink(stamp(first),first.doi)]],
    ['Latest','The most recent version',last===first?[]:[doiLink(stamp(last),last.doi)]],
    ['DOI','Always resolves to the latest version',[doiLink(concept,concept)]]]));
  if(full&&versions.length>1){
    const all=element('details','','meta-versions'),list=element('ol','');
    all.append(element('summary',`Version history (${versions.length})`),list);
    for(const v of [...versions].reverse()){
      const item=element('li','');
      item.append(doiLink(v.version,v.doi),' ',element('span',longDate(v.date),'when'));
      list.append(item);
    }
    box.append(all);
  }
  return ['Versions',box];
}
// A text of the overview. [words](address) is a link and [words](term:name) opens a definition.
// The symbols are those of the paper: as at the title, unless the first result gives them a closer meaning.
function prose(text){
  const p=element('p','','context');
  text.split(/\[([^\]]+)\]\((https:\/\/[^\s)]+|term:[\w-]+|(?:result|source):[\w:-]+)\)/).forEach((part,i,parts)=>{
    if(i%3===0)p.append(part);
    if(i%3!==1)return;
    if(parts[i+1].startsWith('result:')){p.append(jump('node/'+parts[i+1].slice(7),part));return}
    if(parts[i+1].startsWith('source:')){
      const name=parts[i+1].slice(7),link=outLink(part,profile.overview.sources[name].url);
      link.dataset.source=name;p.append(link);return;
    }
    if(!parts[i+1].startsWith('term:')){p.append(outLink(part,parts[i+1]));return}
    // A button cannot break across lines, and these words stand in a sentence.
    const term=element('span',part,'term');
    term.tabIndex=0;term.setAttribute('role','button');
    term.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();term.click()}};
    term.dataset.meta=parts[i+1];
    term.onclick=()=>{
      hidePreview();
      const pane=term.closest('#companion');
      if(pane)scrollToElement(pane.querySelector('#compScroll'),[...pane.querySelectorAll('.term-section')].find(s=>s.dataset.term===term.dataset.meta));
    };
    p.append(term);
  });
  notation.render(p,()=>['paper-start',firstKey]);
  return p;
}
// The main results of the paper, its priority, and what stands around it.
function overviewSection(title,cls,items){
  const box=element('div','',cls);
  box.append(element('h3',title),...items);
  return box;
}
function relatedPapers(){
  return overviewSection('Related papers','overview-related',profile.overview.related.map(({title,href,relation})=>{
    const item=element('p','','related'),link=element('a','');
    // Titles are HTML that the build made from the papers.
    link.innerHTML=title;link.href=href;
    item.append(link,element('span',relation));
    window.renderMathInElement?.(item,{macros,throwOnError:false});
    return item;
  }));
}
function fillOverview(box,api){
  const {context,figure,matters,results,scopes,priority,guides}=profile.overview;
  const result=key=>jump('node/'+key,nodeName(nodes[key]));
  box.append(api.paneHead(null,['Overview'],[]));
  if(context)box.append(prose(context));
  // One line here. The claim and its timeline are in the release history.
  const claim=priority&&paperMeta.history.priority,dates=[];
  if(claim){
    for(const {version,gap,event} of precedes(claim,paperMeta.history.versions)){
      const line=element('p',`${claim.what?claim.what+' on ':''}${longDate(version.date)}, ${gap} before `);
      line.append(outLink(event.who,event.url));
      dates.push(line);
    }
    const more=element('button','Timeline and versions →');
    more.onclick=()=>visit(()=>showMetaPane('versions'));
    dates.push(more);
  }
  const reading=guides.map(({text,href})=>outLink(text+' ↗',href));
  if(claim?.guide)reading.push(outLink(claim.guide.text+' ↗',claim.guide.url));
  box.append(api.relations([
    [results.length>1?'Main results':'Main result','What the paper proves',results.flatMap((key,i)=>scopes[i]?[result(key),element('p',scopes[i],'scope-note')]:[result(key)])],
    ['Guides','Illustrated accounts of the proof',reading],
    ['Priority','When the result was public',dates]]));
  if(matters.length)box.append(overviewSection('Why it matters','overview-matters',matters.map(prose)));
  // The figure below belongs to the first result. Say so, and what it shows.
  const intro=element('div','','figure-intro'),about=prose(figure?.text||'');
  about.append(' ',jump('node/'+firstKey,'See '+nodes[firstKey].number+' →'));
  intro.append(element('h3',figure?.title||'Figure for '+nodes[firstKey].number),about);
  box.append(intro);
  window.renderMathInElement?.(box,{macros,throwOnError:false});
}
function showMetaPane(kind){
  if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
  targetPane('ref').showMeta(kind);
}
const {preview,hidePreview,bindPreviews}=createPeek(peek,link=>{
  if(link.dataset.meta){
    const [title,box]=metaCard(link.dataset.meta,false);
    return [element('small',title),box];
  }
  if(!menu.hidden)return;
  if(link.matches(otherPaper))return paperCard(link);
  if(link.dataset.source){
    const {title,citation,text}=profile.overview.sources[link.dataset.source],box=element('div','','source-card');
    box.append(element('h3',title),element('p',citation,'citation'),prose(text));
    return [element('small','Source'),box];
  }
  if(link.hasAttribute('data-notation-symbol')&&!link.matches(symbolSelector))return;
  if(link.matches(symbolSelector)){
    const entry=symbols[link.dataset.symbol];
    return [definitionBox(entry,entry.forms[link.dataset.form])];
  }
  const id=linkURL(link).hash.slice(1).replace(/^node\//,''),target=$(id);
  if(nodes[id]&&!nodes[id].page)return sourceCard(nodes[id]);
  if(!target||!paper.contains(target)||target.contains(link))return;
  const {label,name,copy}=describe(target,true,link),heading=element('small','');
  heading.append(label,...name.length&&label?[' · ']:[],...name);
  copy.inert=true;
  return [heading,copy];
});
bindPreviews(paper,'a[data-ref],[data-symbol],[data-meta],'+otherPaper);
paper.addEventListener('focusin',e=>{
  if(e.target.matches(':is(a[data-ref],[data-meta],'+otherPaper+'):focus-visible')&&mouse.matches)preview(e.target);
});
paper.addEventListener('focusout',hidePreview);
sidebar.addEventListener('scroll',hidePreview);
const viewer=$('figureViewer'), viewport=$('figureViewport');
let scale=1;
function zoomFigure(factor,x=viewport.clientWidth/2,y=viewport.clientHeight/2){
  const image=viewport.querySelector('.diagram');
  const rect=image.getBoundingClientRect(),frame=viewport.getBoundingClientRect();
  const fx=(frame.left+x-rect.left)/rect.width,fy=(frame.top+y-rect.top)/rect.height;
  scale=Math.max(1,Math.min(8,factor));
  image.style.width=scale*100+'%';
  $('zoomOut').disabled=scale===1;
  $('zoomIn').disabled=scale===8;
  viewport.scrollLeft=fx*image.offsetWidth-x;
  viewport.scrollTop=fy*image.offsetHeight-y;
}
$('zoomIn').onclick=()=>zoomFigure(scale*2);
$('zoomOut').onclick=()=>zoomFigure(scale/2);
$('zoomFit').onclick=()=>zoomFigure(1);
// The modal backdrop targets the dialog itself. Ignore drags out of the image.
let backdropDown=false;
viewer.addEventListener('pointerdown',e=>{backdropDown=e.target===viewer});
viewer.addEventListener('click',e=>{
  if(backdropDown&&e.target===viewer)viewer.close();
  backdropDown=false;
});
viewport.onclick=e=>{
  if(e.target.closest('.diagram-symbol'))return;
  if(e.target.tagName!=='IMG')return;
  const rect=viewport.getBoundingClientRect();
  zoomFigure(scale===8?1:scale*2,e.clientX-rect.left,e.clientY-rect.top);
};
function enlarge(button){
  hidePreview();
  const diagram=button.closest('.diagram').cloneNode(true);
  const image=diagram.querySelector('img');
  diagram.querySelector('.enlarge').replaceWith(image);
  image.style.width='100%';
  image.loading='eager';
  image.removeAttribute('width');image.removeAttribute('height');
  $('figureLabel').textContent=button.dataset.figure;
  viewport.replaceChildren(diagram);
  viewer.append(peek);
  viewer.showModal();
  zoomFigure(1);
  if(viewport.clientWidth<800){
    zoomFigure(viewport.clientWidth<500?4:2);
    viewport.scrollTo(0,0);
  }
}
bindPreviews(viewport,symbolSelector);
viewer.onclose=()=>{if(viewer.open)return;hidePreview();desk.before(peek);viewport.replaceChildren()};
function diagramPreview(e){
  const token=e.target.closest('.diagram-symbol'+symbolSelector);
  if(token)preview(token);
}
for(const container of [desk,viewer]){
  container.addEventListener('focusin',e=>{
    if(e.target.matches('.diagram-symbol:focus-visible'))diagramPreview(e);
  });
  container.addEventListener('focusout',e=>{if(e.target.matches('.diagram-symbol'))hidePreview()});
}
viewer.addEventListener('click',diagramPreview);
function binding(e){
  if(e.target.closest('.diagram-symbol')){diagramPreview(e);return}
  const figure=e.target.closest('.enlarge');
  if(figure){enlarge(figure);return}
  const meta=e.target.closest('[data-meta]');
  if(meta&&paper.contains(meta)){hidePreview();visit(()=>showMetaPane(meta.dataset.meta));return}
  const symbol=e.target.closest(symbolSelector);
  if(symbol&&paper.contains(symbol)&&!window.getSelection().toString()){
    visit(()=>{
      const notation=panels.some(p=>p.mode==='notation')&&targetPane('notation');
      if(notation.mode==='notation')notation.revealSymbol(symbol.dataset.symbol);
      else targetPane('ref').symbolCard(symbol.dataset.symbol,symbol.dataset.form);
    });
    return;
  }
  const link=e.target.closest('a');
  if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  hidePreview();
  const url=linkURL(link);
  if(!url.hash||url.origin!==location.origin||url.pathname!==location.pathname)return;
  if(link instanceof SVGAElement&&!link.hasAttribute('data-ref'))return;
  e.preventDefault();
  const id=url.hash.slice(1);
  if(link.hasAttribute('data-passage')||link.classList.contains('permalink')){
    visit(()=>jumpPaper(id));
    return;
  }
  const bib=id.startsWith('node/')&&nodes[id.slice(5)]?.bib;
  if(bib){
    visit(()=>targetPane('ref').showReference(bib));
    return;
  }
  const type=link instanceof SVGAElement?'ref':id.startsWith('lean/')?'lean':id.startsWith('node/')?'links':
    hasGuide(keyFor(id))||link.closest('.statement h3')?'links':'ref';
  visit(()=>targetPane(type).navigateLink(link,id));
}
desk.addEventListener('click',binding);
// These are editorial correspondences with individual proof passages.
const passages=new Map();
function connect(key,position,title,name){
  const paragraph=$('proof-'+key).querySelectorAll(':scope > p')[position];
  const button=element('button',title+' · Lean ↗','lean-step');
  paragraph.after(button);
  passages.set(name,paragraph);
  button.onclick=()=>visit(()=>{
    if(desk.dataset.layout==='paper')layout(small.matches?'stack':'side');
    targetPane('lean').leanStep(key,name,paragraph);
  });
}
function highlight(p){
  paper.querySelector('.focused')?.classList.remove('focused');
  p?.classList.add('focused');
}
for(const [key,links] of Object.entries(createGuide.proofLinks??{})){
  for(const [position,title,name] of links)connect(key,position,title,name);
}
// Use the paper's existing paragraphs, figures and proof blocks as units.
// This keeps all prose and anchors available to browser search on first paint.
const blocks=[...paper.children].filter(el=>!el.matches('script'));
// A paragraph can introduce a new use of a section symbol until the next heading.
const sections=new Map(),paragraphScopes=new Map();
const notationHeadings=new Set(symbols.map(entry=>entry.scope));
let paragraphScope;
let section,observer;
for(const block of blocks){
  if(block.matches('h1,h2'))section=block.id;
  sections.set(block,section);
  if(block.matches('h1,h2,h3,h4'))paragraphScope=undefined;
  if(profile?.notationScopes?.includes(block.id)||
     block.matches('h3,h4')&&notationHeadings.has(block.id))paragraphScope=block.id;
  if(paragraphScope)paragraphScopes.set(block,paragraphScope);
}
const ready=new WeakSet(), runs=[];
function paragraphBlock(el){
  while(el&&el.parentElement!==paper)el=el.parentElement;
  return el;
}
// The definitions that hold at a node of the paper: its section, its paragraph scope, then every element around it.
function scopesAt(node){
  const block=paragraphBlock(node),around=[];
  for(let el=node;el&&el!==paper;el=el.parentElement)if(el.id)around.unshift(el.id);
  return ()=>[sections.get(block),paragraphScopes.get(block),...around];
}
// Sidebar math inherits the original paper passage, including local overrides.
function renderBlock(block,context){
  notation.render(block,context?scopesAt(context):node=>scopesAt(node)());
}
function fit(ranges=runs){
  const limits=ranges.map(({el})=>el.parentElement.clientWidth || el.closest('[data-for],li,figure')?.clientWidth);
  ranges.forEach(({el,width},i)=>el.classList.toggle('wide-inline',width+6>limits[i]));
}
function typeset(requested){
  const batch=requested.filter(el=>el&&!ready.has(el));
  if(!batch.length)return;
  // Anchor the first visible paragraph when math above it changes height.
  const top=paper.getBoundingClientRect().top;
  let anchor,offset;
  if(paper.scrollTop&&batch.some(el=>el.getBoundingClientRect().top<top)){
    anchor=blocks.find(el=>el.getBoundingClientRect().bottom>top);
    offset=anchor?.getBoundingClientRect().top;
  }
  const from=runs.length;
  for(const block of batch){
    observer?.unobserve(block);
    ready.add(block);
    renderBlock(block);
  }
  // Batch DOM measurements after all writes, never between formula renders.
  for(const block of batch){
    for(const el of block.querySelectorAll('.math.inline')){
      const width=Math.max(...[...el.querySelectorAll('.katex-html>.base')].map(b=>b.offsetWidth));
      if(width>140)runs.push({el,width});
    }
  }
  fit(runs.slice(from));
  if(anchor)paper.scrollTop+=anchor.getBoundingClientRect().top-offset;
  margin.schedule();
}
// The notes in the margin, shared with the proof explorer.
const margin=createMargin({container:paper,blocks:()=>blocks,isReady:block=>ready.has(block),notation,macros,
  onDebug:()=>panels.forEach(pane=>pane.refreshNotation()),
  before(){remember();hidePreview()},after(){fit();restore()}});
function typesetAround(target){
  const idx=blocks.indexOf(paragraphBlock(target));
  if(idx>=0)typeset(blocks.slice(Math.max(0,idx-2),idx+8));
}
// Store a paragraph and its distance from the viewport edge. Pixel offsets
// from the start of the paper change as earlier equations are typeset.
history.scrollRestoration='manual';
let destination;
function snapshot(){
  const edge=paper.getBoundingClientRect().top;
  const block=paper.clientHeight?blocks.find(el=>el.getBoundingClientRect().bottom>edge):null;
  return {
    reader:true, held, block:blocks.indexOf(block), delta:block?block.getBoundingClientRect().top-edge:0,
    panes:panels.map(p=>p.save()),sidebarScroll:sidebar.scrollTop,
    focus:[...passages].find(([,p])=>p.classList.contains('focused'))?.[0]
  };
}
function visit(action){
  const previous=snapshot();
  destination=null;
  action();
  const address=new URL(location.href);
  if(destination)address.hash=destination;
  const state=snapshot();
  if(address.href===location.href&&JSON.stringify(previous)===JSON.stringify(state))return;
  history.replaceState(previous,'',location.href);
  history.pushState(state,'',address);
}
function restoreVisit(state){
  closeMenu();hidePreview();
  if(!state?.reader)return;
  const target=blocks[state.block];
  if(target){
    if(desk.dataset.layout==='notes')layout(small.matches?'stack':'side');
    typesetAround(target);
    paper.scrollTop+=target.getBoundingClientRect().top-paper.getBoundingClientRect().top-state.delta;
  }
  if(state.panes){
    while(panels.length>state.panes.length)removeLast();
    while(panels.length<state.panes.length)addPane('links');
    state.panes.forEach((saved,i)=>panels[i].restore(saved));
    sidebar.scrollTop=state.sidebarScroll;
    refreshStack();
  }
  highlight(passages.get(state.focus));
  held=state.held;
  follow();
}
// Save workspace preferences per paper. The URL still chooses the passage.
const storageKey='paper-desk:v1:'+location.pathname;
function saveLayout(){
  const panes=panels.map(p=>{
    const {mode,current,pinned,scope,weight,reference}=p.save();
    return {mode,weight,reference,pinned,current:pinned?current:undefined,scope:pinned?scope:undefined};
  });
  try{
    localStorage.setItem(storageKey,JSON.stringify({
      layout:desk.dataset.layout,reverse:desk.classList.contains('reverse'),
      stackSplit,panes
    }));
  }catch{} // Storage can be unavailable in private browsing.
}
function loadLayout(){
  let saved;
  try{saved=JSON.parse(localStorage.getItem(storageKey))}catch{}
  // Only a side-by-side split measures width. Keep the stacked height local.
  let width;
  try{width=JSON.parse(localStorage.getItem(widthKey))}catch{}
  if(Number.isFinite(width))sideWidth=clampSplit(width);
  else if(Number.isFinite(saved?.split)&&saved.layout!=='stack'){
    saveWidth(saved.reverse?saved.split:100-saved.split);
  }
  const height=saved?.stackSplit??(saved?.layout==='stack'?saved.split:null);
  if(Number.isFinite(height))stackSplit=clampSplit(height);
  applySplit();
  // The figure used to have a pane of its own. It is part of the connections.
  for(const p of saved?.panes||[])if(p?.mode==='visual')p.mode='links';
  if(!saved||!Array.isArray(saved.panes)||!saved.panes.length||
     !saved.panes.every(p=>p&&['lean','notation','links','ref'].includes(p.mode))){
    // Leave at least the 155px pane minimum after the 11px divider.
    if(innerWidth<1100||sidebar.clientWidth<420||sidebar.clientHeight<5*155+11)return;
    saved={panes:[{mode:'links',weight:4},{mode:'notation',weight:1}]};
  }
  const key=panels[0].current;
  saved.panes.forEach((item,i)=>{
    const id=item.pinned&&Object.hasOwn(nodes,item.current)?item.current:key;
    if(i)addPane(item.mode,id);
    const p=panels[i];
    p.configure(item,id);
    if(i){
      const above=panels[i-1].host.offsetHeight;
      const total=above+p.host.offsetHeight;
      if(total)p.host.previousElementSibling.setAttribute('aria-valuenow',Math.round(100*above/total));
    }
  });
  sidebar.scrollTop=0;
  desk.classList.toggle('reverse',!!saved.reverse);
  applySplit();
  if(['side','stack','paper','notes'].includes(saved.layout))layout(saved.layout);
  refreshStack();
}
const start=()=>{
  const id=location.hash.slice(1);
  // Overview links copied into a new tab retain their node/ prefix.
  jumpPaper(id.startsWith('node/')?id.slice(5):id||'paper-start');
};
window.addEventListener('popstate',e=>restoreVisit(e.state));
// Native fragment navigation scrolls after popstate. Align it once that finishes.
window.addEventListener('hashchange',()=>{if(!history.state?.reader)start()});
document.addEventListener('DOMContentLoaded',()=>{
  renderMathInElement(menu,{macros,throwOnError:false,strict:false});
  panels.push(createPane(document,primaryReader,$('companion')));
  refreshStack();
  for(const heading of paper.querySelectorAll('.written h4')){
    const lead=heading.nextElementSibling;
    if(lead?.tagName==='P')lead.prepend(heading,' ');
  }
  start();
  loadLayout();
  if(profile.overview)follow();
  margin.start();
  // Capture committed choices, including drags and keyboard resizing.
  for(const type of ['click','pointerup','keyup'])document.addEventListener(type,saveLayout);
  window.addEventListener('popstate',saveLayout);
  // Native fragment scrolling can precede the math fonts and change scrollTop.
  let navigated=false;
  const input=new AbortController();
  for(const type of ['wheel','touchstart','keydown','pointerdown','popstate'])
    window.addEventListener(type,()=>{navigated=true;input.abort()},{capture:true,signal:input.signal});
  document.fonts.ready.then(()=>{
    fit();
    if(!navigated&&desk.dataset.layout!=='notes')start();
    let width=paper.clientWidth;
    new ResizeObserver(()=>{
      if(width!==paper.clientWidth){
        width=paper.clientWidth;
        fit();
        if(width&&!navigated&&location.hash)start();
      }
    }).observe(paper);
    observer=new IntersectionObserver(entries=>{
      typeset(entries.filter(e=>e.isIntersecting).map(e=>e.target));
    },{root:paper,rootMargin:'900px 0px'});
    for(const block of blocks)if(!ready.has(block))observer.observe(block);
  });
});
window.addEventListener('beforeprint',()=>typeset(blocks));
})();
