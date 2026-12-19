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
function createGuide($,element,jump,root){
  const model=$('model'),choices=$('choices'),caption=$('caption');
  const lessons={
    holes:[2,'The fifteen chords miss twelve points on a conic','Projective plane',
      'Each numbered point is a column of the parity-check matrix. The hexagon shows which positions are paired. Join the six columns in pairs. Each chord covers twelve directions, including its endpoints. Add the chords and watch which points remain.',
      'After all fifteen chords, the twelve rings left over satisfy XZ = Y². For this example they form a conic. The rigidity theorem goes further. If the missed points of any six-arc over 𝔽₁₁ lie on a conic, the arc is a Clebsch hexagon up to projectivity.',
      'prop:decoding-oracle'],
    decode:[1,'Each deep hole has twenty nearest codewords','Syndrome direction',
      'A syndrome is the vector left by the parity check. Choose a dot, use the arrow keys or try the examples below. The six columns show a received word above a nearest codeword. Cycle through the corrections to see which positions change.',
      'A numbered point needs one column. Every other covered point needs two, with a choice of one pair per chord through it. At a ring no pair works. Every triple is a basis, so all twenty triples give different nearest corrections.',
      'def:hexagon'],
    triples:[3,'Ten of the fifteen pairings give concurrent chords','Pairings of six',
      'A point outside the hexagon cannot be on two chords sharing a vertex. Three chords through one point therefore pair up all six vertices. Step through the fifteen pairings.',
      'Ten pairings give a common point. These ten Brianchon points define the Clebsch hexagon among six-arcs. In the chord-defect identity each contributes one, leaving 22 − 10 = 12 uncovered directions over 𝔽₁₁.',
      'thm:conference-two-graphs'],
    signs:[9,'Switching preserves the sign of every triple','Conference matrix',
      'Choose a triple of positions. Its three highlighted entries multiply to the sign of its support. Switch any position to negate its row and column. Either zero or two highlighted factors change.',
      'The twenty triples split into two classes of ten. Complementary triples have opposite signs. Negating the whole matrix exchanges the classes, so the decoder determines the partition without choosing a positive class.',
      'thm:rigidity']
  };
  // Columns in manuscript order. Normalize each direction at its first nonzero entry.
  const A=[[1,10,0],[1,9,1],[1,4,7],[1,8,5],[0,1,4],[1,1,7]];
  const seq=n=>Array.from({length:n},(_,i)=>i),ids=seq(6);
  const points=seq(133).map(i=>i<121?[1,i%11,Math.floor(i/11)]:i<132?[0,1,i-121]:[0,0,1]);
  const mod=x=>(x%11+11)%11;
  const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x].map(mod);
  const dot=(a,b)=>mod(a.reduce((v,x,i)=>v+x*b[i],0));
  const det=(a,b,c)=>dot(a,cross(b,c));
  const extend=t=>ids.filter(i=>i>t[t.length-1]).map(i=>[...t,i]);
  const pairs=ids.flatMap(i=>extend([i])),triples=pairs.flatMap(extend);
  const lines=pairs.map(([a,b])=>cross(A[a],A[b]));
  const incidence=points.map(p=>seq(15).filter(i=>!dot(lines[i],p)));
  const matchings=pairs.flatMap(([a,b],i)=>a?[]:pairs.flatMap(([c,d],j)=>{
    if(j<=i||!c||b===c||b===d)return [];
    const k=pairs.findIndex(edge=>edge.every(v=>![a,b,c,d].includes(v)));
    return k>j?[[i,j,k]]:[];
  }));
  const B=['0+++++','+0++--','++0-+-','++-0-+','+-+-0+','+--++0'];
  const initial=()=>({inspect:false,count:15,index:0,leader:0,pairing:1,triple:0,mask:0,global:1});
  let state,scene,identify;
  function symbol(label,form,scope){
    const el=element('span',label);identify?.(el,form,scope);return el;
  }
  function row(cls='r-result'){
    const div=element('div','',cls);model.append(div);return div;
  }
  function button(box,name,fn,on){
    const b=element('button',name);
    if(on!==undefined)b.setAttribute('aria-pressed',on);
    b.onclick=()=>{
      const focus=b.matches(':focus-visible');
      const buttons=()=>[...$('reader').querySelectorAll('#model button,#choices button')];
      const i=buttons().indexOf(b);fn();draw();
      if(focus)buttons()[i]?.focus({preventScroll:true});
    };
    box.append(b);return b;
  }
  function step(name,fn){button(choices,name,fn)}
  function canvas(title,plane=false){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox',plane?'0 0 312 286':'0 0 306 258');
    svg.setAttribute('role','img');svg.setAttribute('aria-label',title);
    if(plane)svg.classList.add('plane');
    if(plane&&(scene==='decode'||state.inspect)){
      svg.classList.add('selectable');
      svg.setAttribute('tabindex','0');
      svg.setAttribute('role','slider');
      svg.setAttribute('aria-label','Syndrome direction');
      svg.setAttribute('aria-valuemin','0');
      svg.setAttribute('aria-valuemax','132');
      svg.setAttribute('aria-valuenow',state.index);
      svg.setAttribute('aria-valuetext',points[state.index].join(' : '));
      svg.onkeydown=e=>{
        const shift={ArrowRight:1,ArrowLeft:-1,ArrowUp:11,ArrowDown:-11,
                     Home:-state.index,End:132-state.index}[e.key];
        if(shift===undefined)return;
        e.preventDefault();
        state.index=Math.max(0,Math.min(132,state.index+shift));state.leader=0;
        draw();model.querySelector('svg').focus({preventScroll:true});
      };
    }
    model.append(svg);
    return (tag,props,label='')=>{
      const el=document.createElementNS(svg.namespaceURI,tag);
      Object.entries(props).forEach(([key,v])=>el.setAttribute(key,v));
      el.textContent=label;svg.append(el);return el;
    };
  }
  const blue='var(--blue)',red='var(--rust)',ink='var(--ink)';
  function hexagon(box,count,support){
    const edge=pairs[count-1],active=support||edge||[];
    const xy=ids.map(i=>[92+68*Math.sin(Math.PI*i/3),92-68*Math.cos(Math.PI*i/3)]);
    const mark=canvas('The six column indices. Highlighted positions '+active.join(', '));
    const svg=model.lastElementChild;
    svg.setAttribute('viewBox','0 0 184 184');
    box.append(svg);
    mark('circle',{cx:92,cy:92,r:68,stroke:'var(--rule)',fill:'none'});
    pairs.slice(0,count).forEach(([i,j],k)=>{
      const strong=support?active.length===2&&active.includes(i)&&active.includes(j):k===count-1;
      mark('line',{x1:xy[i][0],y1:xy[i][1],x2:xy[j][0],y2:xy[j][1],
        stroke:blue,'stroke-width':strong?4:1.5,opacity:strong?1:.32});
    });
    xy.forEach(([cx,cy],i)=>{
      mark('circle',{cx,cy,r:15,fill:active.includes(i)?blue:ink});
      mark('text',{x:cx,y:cy+6,style:'fill:var(--paper)'},i);
    });
    const label=support?'Change '+support.join(', '):count?'Chord '+edge.join('–'):'Six columns';
    box.append(element('div',label,'r-label'));
  }
  function plane(existing){
    const decoding=scene==='decode'||state.inspect, count=decoding?15:state.count;
    const selected=decoding?state.index:-1;
    const hits=incidence[state.index];
    const options=hits.length===5?[[A.findIndex(v=>v.every((a,k)=>a===points[state.index][k]))]]:
      hits.length?hits.map(j=>pairs[j]):triples;
    const support=decoding?options[state.leader]:null;
    const missing=incidence.filter(arr=>!arr.some(i=>i<count)).length;
    const wrap=row('r-charts'),side=element('div','','r-side');
    const mark=canvas('The projective plane modulo eleven. Pick a direction to decode.',true);
    const grid=model.lastElementChild;
    grid.setAttribute('viewBox','0 0 370 338');
    wrap.append(grid,side);
    hexagon(side,count,support);
    const heading=element('div','','r-count');
    side.append(heading);
    if(decoding){
      heading.append(symbol('Distance','w(s)','sec:intro'),' '+support.length,
        element('div',options.length+(options.length===1?' nearest word':' nearest words')));
    }else{
      heading.append(count+(count===1?' chord':' chords'),element('div',missing+' missed directions'));
      if(count===15)heading.append('|',symbol('U(A)','\\cU(A)','paper-start'),'| = 12');
    }
    mark('text',{x:155,y:17},'[1 : Y : Z]');
    mark('text',{x:337,y:17},'X = 0');
    mark('path',{d:'M302 24V334 M26 295H289',stroke:'var(--rule)'});
    for(let i=0;i<11;i+=2){
      mark('text',{x:36+24*i,y:315},i);
      mark('text',{x:13,y:282-24*i},i);
    }
    mark('text',{x:13,y:17},'Z');
    mark('text',{x:295,y:315},'Y');
    points.forEach((p,i)=>{
      const x=i<121?36+i%11*24:337,y=i<121?277-Math.floor(i/11)*24:i===132?320:277-(i-121)*24;
      const linesHere=incidence[i],vertex=linesHere.length===5;
      const multiplicity=linesHere.filter(j=>j<count).length;
      const latest=!decoding&&linesHere.includes(count-1);
      const circle=(r,fill,stroke='none',w=0,opacity=1)=>mark('circle',{cx:x,cy:y,r,fill,stroke,'stroke-width':w,'fill-opacity':opacity});
      if(vertex){
        const column=A.findIndex(v=>v.every((a,k)=>a===p[k]));
        circle(9,latest||support?.includes(column)?blue:ink);
        mark('text',{x,y:y+5,style:'fill:var(--paper);font-size:var(--svg-small)'},column);
      }else if(!multiplicity)circle(5.6,'none',red,1.8);
      else circle(3+multiplicity,blue,'none',0,.25+.23*multiplicity);
      if(latest)circle(11,'none',blue,1.5);
      if(i===selected)circle(11,'none',ink,2.4);
      const hit=mark('rect',{x:x-11.8,y:y-11.8,width:23.6,height:23.6,fill:'transparent','data-point':i});
      const tip=document.createElementNS(hit.namespaceURI,'title');
      tip.textContent='['+p.join(' : ')+']';hit.append(tip);
      hit.onclick=()=>{state.index=i;state.leader=0;state.inspect=true;draw()};
    });
    if(decoding){
      decoder(options);
      if(scene==='holes')step('Back to chords',()=>state.inspect=false);
      return;
    }
    if(existing){
      model.prepend(wrap);
      existing.children[0].disabled=count===0;
      existing.children[2].disabled=count===15;
      existing.children[3].textContent=count===15?'Clear':'All 15';
    }else{
      const controls=element('div','','r-range');
      const slider=element('input');
      slider.type='range';slider.min=0;slider.max=15;slider.value=count;
      slider.setAttribute('aria-label','Chords drawn');
      const adjust=n=>{
        state.count=n;
        // Keep the live range in place through pointer capture.
        for(const el of [...model.children])if(el!==controls)el.remove();
        plane(controls);
      };
      const less=button(controls,'−',()=>state.count--);
      less.setAttribute('aria-label','Remove a chord');less.disabled=!count;
      controls.append(slider);
      const more=button(controls,'+',()=>state.count++);
      more.setAttribute('aria-label','Add a chord');more.disabled=count===15;
      button(controls,count===15?'Clear':'All 15',()=>state.count=state.count===15?0:15);
      slider.oninput=()=>adjust(Number(slider.value));
      model.append(controls);
    }
    caption.textContent=count===15?'The twelve red rings satisfy XZ = Y² modulo 11. Select any point to decode a word.':
      count?'Blue rings mark the twelve points of the latest chord. Darker dots lie on more chords. Select a point to decode using all fifteen.':
      'The six numbered points are the columns. Add chords to cover the plane or select a point to decode.';
  }
  function decoder(options){
    const s=points[state.index],support=options[state.leader];
    // Extend a support to a basis. Cramer's rule gives zero on the added columns.
    function solve(indices){
      const basis=[...indices,...ids.filter(k=>!indices.includes(k))].slice(0,3);
      const columns=basis.map(k=>A[k]);
      const inv=seq(11).find(x=>mod(x*det(...columns))===1);
      return ids.map(k=>basis.includes(k)?mod(inv*det(...basis.map(j=>j===k?s:A[j]))):0);
    }
    const word=solve(options[0]),error=solve(support);
    const nearest=word.map((n,k)=>mod(n-error[k]));
    row('coordinate').append(symbol('Syndrome s','s','sec:intro'),' = ('+s.join(', ')+')');
    const cells=row('r-word');
    for(const [title,values] of [['Position',ids],['Received',word],['',error.map(n=>n?'↓':'·')],['Nearest',nearest]]){
      cells.append(element('span',title));
      values.forEach((n,k)=>cells.append(element('span',n,error[k]?'r-change':'')));
    }
    const n=options.length;
    row('r-counter').textContent='Nearest word '+(state.leader+1)+' of '+n;
    for(const [size,label] of [[5,'Vertex'],[1,'One chord'],[2,'Two'],[3,'Three'],[0,'Deep hole']]){
      button(choices,label,()=>{
        do state.index=(state.index+1)%133;while(incidence[state.index].length!==size);
        state.leader=0;
      },size===incidence[state.index].length);
    }
    if(n>1)step('Next nearest',()=>state.leader=(state.leader+1)%n);
    caption.textContent=(support.length===1?'One column gives this syndrome.':
      support.length===2?'Each chord through this point gives a different two-position correction.':
      'No pair reaches this point. Each of the twenty triples gives a different nearest word.')+
      ' Subtract ('+error.join(', ')+') modulo 11.';
  }
  function triplesView(){
    const k=state.pairing,edges=matchings[k];
    const [a,b,c]=edges.map(j=>lines[j]);
    const p=points.find(v=>!dot(v,a)&&!dot(v,b));
    const test=dot(c,p);
    const mark=canvas('Three pairs of columns. '+(test?'The three lines meet in three different points.':'All three lines meet at a single point.'));
    const svg=model.lastElementChild;
    svg.setAttribute('viewBox','0 0 306 218');
    // A schematic of incidence, with concurrence decided in the finite field.
    const y=test?156:108;
    const positions=[[53,28,253,188],[253,28,53,188],[23,y,283,y]];
    const xy=[];

    edges.forEach((j,h)=>{
      const [a,b]=pairs[j], [x1,y1,x2,y2]=positions[h];
      xy[a]=[x1,y1];xy[b]=[x2,y2];
      mark('line',{x1,x2,y1,y2,stroke:[blue,red,ink][h],'stroke-dasharray':['none','9 5','3 4'][h],'stroke-width':3});
    });
    xy.forEach(([x,y],i)=>{
      mark('circle',{cx:x,cy:y,r:16,fill:'var(--paper)',stroke:blue});
      mark('text',{x,y:y+6},i);
    });
    for(const [cx,cy] of test?[[153,108],[93,y],[213,y]]:[[153,108]]){
      mark('circle',{cx,cy,r:7,fill:red,stroke:'var(--paper)','stroke-width':2,'data-meeting':1});
    }
    row().textContent=edges.map(j=>pairs[j].join('')).join('  ·  ');
    row().textContent='First two meet at ['+p.join(' : ')+']';
    row('coordinate').textContent='Third line at this point = '+test;
    row().append('Pairing '+(k+1)+' / 15 · ',test?'three intersections':'one triple point');
    step('Previous',()=>state.pairing=(k+14)%15);
    step('Next pairing',()=>state.pairing=(k+1)%15);
    caption.textContent='The sketch shows incidence, with the intersections marked in red. The first two lines are solid and dashed. Evaluate the third line modulo 11 using the cross product of its columns. Zero means all three meet. Across the fifteen pairings, ten give zero.';
  }
  function signs(){
    const t=triples[state.triple],other=ids.filter(i=>!t.includes(i));
    const sign=(i,j)=>i===j?0:(B[i][j]==='+'?1:-1)*state.global*
      ((state.mask>>i&1)===(state.mask>>j&1)?1:-1);
    const pm=x=>x>0?'+':x<0?'−':'0';
    const grid=row('matrix');
    for(const i of ids)for(const j of ids){
      const active=t.includes(i)&&t[(t.indexOf(i)+1)%3]===j;
      grid.append(element('span',pm(sign(i,j)),active?'selected':''));
    }
    const switches=row('r-switch');
    for(const i of ids)button(switches,i+'',()=>state.mask^=1<<i,Boolean(state.mask>>i&1));
    for(const [a,b,c] of [t,other]){
      const factors=[sign(a,b),sign(b,c),sign(c,a)];
      row().append(symbol('c','c_{ijk}','paper-start'),element('sub',''+a+b+c),
        ' = '+factors.map(v=>'('+pm(v)+'1)').join(' ')+' = '+pm(factors.reduce((x,y)=>x*y))+'1');
    }
    step('Next triple',()=>state.triple=(state.triple+1)%20);
    step('Negate matrix',()=>state.global*=-1);
    caption.replaceChildren('The six buttons switch positions 0 through 5 in ',symbol('B','B','paper-start'),
      '. The second product uses the complementary triple. The starting matrix is the paper’s displayed representative.');
  }
  function draw(){
    if(!scene)return;
    model.replaceChildren();choices.replaceChildren();
    ({holes:plane,decode:plane,triples:triplesView,signs})[scene]();
    step('Reset',()=>state=initial());
  }
  function show(key,claim,node){
    scene=profile.visuals[key];state=initial();
    $('number').textContent=node.number;
    $('page').href=pdf(node.page);$('page').textContent='Paper · p. '+node.page+' ↗';
    $('seeLean').hidden=!claim;
    if(claim){
      $('seeLean').href=url('lean/'+key);
      $('seeLean').textContent='Lean · '+claim.coverage.replaceAll('_',' ')+' ↓';
    }
    for(const a of root.querySelectorAll('.chapters a:not(#indexLink)')){
      if(scene&&profile.visuals[a.hash.slice(1)]===scene)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    $('plate').hidden=!scene;
    model.closest('figure').hidden=!scene;
    if(!scene){
      $('guideTitle').textContent=node.title;
      $('text').replaceChildren(element('h3',node.title),element('p',claim.scope));
      return;
    }
    const [plate,title,heading,intro,lesson,next]=lessons[scene];
    $('guideTitle').textContent=title;$('figtitle').textContent=heading;$('kind').textContent=scene==='triples'?'incidence sketch':'exact example';
    $('plate').href=doc+'visual_proof/guide.pdf#page='+(plate+1);
    $('plate').textContent='Visual guide · plate '+plate;
    $('text').replaceChildren(element('h3',title),element('p',intro),element('p',lesson),
      jump(next,lessons[profile.visuals[next]][1]+' →'));
    draw();
  }
  return {show,identify(fn){identify=fn},save:()=>({...state}),restore(s){state={...s};draw()}};
}
'use strict';
const $ = id => document.getElementById(id);
const {claims,nodes,profile,plateCaptions} = JSON.parse($('sources').textContent);
// A paper can illustrate more results than its formal companion covers.
const hasVisual = id => Object.hasOwn(profile?.visuals ?? claims,id);
const hasGuide = id => Object.hasOwn(claims,id) || hasVisual(id);
const defaultPane = id => hasVisual(id)?'visual':claims[id]?'lean':'links';
const chapterFor = id => profile ? id : id.slice(4);
const keyFor = chapter => profile ? chapter : 'thm:'+chapter;
const firstKey = profile?.start || 'thm:graph';
const doc = profile?.directory || '../conference-noise-metastability/';
const pdf = page => doc+(profile?.pdf||'main.pdf')+'#page='+page;
const url = hash => location.pathname+'#'+hash;
const entries = Object.keys(nodes);
// Each companion owns its controls and selection, sharing immutable paper data.
const paneTemplate = document.getElementById('companion')?.cloneNode(true);
function createReader(root){
const $ = id => root.getElementById(id);
const paperLink = !paneTemplate && root.querySelector('.trail span a');
const passage = key => paperLink.getAttribute('href').split('#')[0]+'#'+key;
const fmt = n => String(n).replace('-', '−');
const names = ['r₁','r₂','r₃','−c₁','−c₂','−c₃'];
const steps = {
  graph: [
    ['Find the floor','Nine clocks sit on a grid. Neighbours in a common row or column attract, the rest repel. The tenth attracts all nine. Their signed matrix satisfies \\(C^2=9I\\). A vector of ten unit phases has squared length 10, so \\(E=-z^*Cz/2\\) is at least −15. Equality means \\(Cz=3z\\).','phaseEnergy_eq_neg_fifteen_iff'],
    ['Stay on the floor','Reverse one row (rᵢ) or column (cⱼ). Flipping every sign gives the same state up to rotation, so we use −cⱼ for columns. Any two such sign vectors \\(s_a,s_b\\) lie in the +3 eigenspace. Combine them a quarter turn apart.','phaseEnergy_quadratureCircle'],
    ['Account for every path','The converse uses the grid. Every +3 eigenvector has cell entries of the form \\(a_i+b_j\\). If both lists vary, their differences are perpendicular. The four possible sums form a rectangle on the unit circle, giving a row sign and a column sign. If only one list varies, two of its three values are opposite after fixing the apex.','groundState_onCircle'],
    ['Count the arcs','Any five sign vectors are independent. Two distinct pair spans can therefore meet away from zero only on a shared sign line. Each of the 15 circles splits at its two binary states. That leaves 30 open arcs.','groundStateLocus_decomposition']
  ],
  bridge: [
    ['Split the ten clocks','Write rᵢ for a reversed row and −cⱼ for a reversed column with every sign flipped. The two oriented signs agree at four clocks and disagree at six. Reverse the negative entries of the first sign. The two groups now rotate in opposite directions, with relative angle \\(2τ\\).','agreementSet_card'],
    ['Square the coupling','Only the cross terms between groups acquire the factor \\(c=\\cos(2τ)\\). The diagonal and off-diagonal parts anticommute, so the mixed terms vanish when we square the switched coupling. With \\(G\\) the square of its unscaled off-diagonal part,','switchedCoupling_cos_two_mul_sq'],
    ['Read off the rates','The paper reduces three coupled pairs of directions to two-dimensional blocks. The normal rates are \\(3±\\sqrt{1+8\\cos^2(2τ)}\\), three of each, and 6 twice. Common rotation and motion along the arc account for the other two directions.','Halmos:two-subspaces'],
    ['Approach a junction','At the midpoint the three slow rates are 2. At either end they fall to zero. The arc alone no longer describes the soft directions. The next step is to measure the quartic energy near the junction.','lem:comparison']
  ]
};
let a=0, b=1, side=1, next=0, chapter, claim, selection;
const angles = Array.from({length:6},(_,i)=>Math.PI*i/3-Math.PI/2);
const points = angles.map(t=>[148+109*Math.cos(t),150+109*Math.sin(t)]);
function arc(i,j,s) {
  const [x,y]=points[i], [u,v]=points[j], scale=s*24/Math.hypot(u-x,v-y);
  const h=(x+u)/2-(v-y)*scale, k=(y+v)/2+(u-x)*scale;
  return {path:'M'+x+' '+y+' Q'+h+' '+k+' '+u+' '+v,
    at:t=>[(1-t)**2*x+2*t*(1-t)*h+t*t*u,(1-t)**2*y+2*t*(1-t)*k+t*t*v]};
}
function sign(i,j) {
  const reverse = j>0 && (i<3 ? Math.floor((j-1)/3)===i : (j-1)%3===i-3);
  return (reverse?-1:1)*(i<3?1:-1);
}
let afterDraw;
function draw() {
  const bridge=chapter==='bridge', deg=+$('travel').value, t=deg/180, tau=side*t*Math.PI/2;
  let svg='';
  if(!bridge){
    for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(const s of [1,-1])
      svg+='<path class="edge" d="'+arc(i,j,s).path+'"/>';
    for(const s of [-side,side]) svg+='<path class="chosen '+(s===side?'active':'')+'" d="'+arc(a,b,s).path+'"/>';
    const [x,y]=arc(a,b,side).at(t);
    points.forEach(([u,v],i)=>{
      const tx=148+136*Math.cos(angles[i]),ty=150+136*Math.sin(angles[i])+7+(i===5?-7:i===4?7:0);
      svg+='<circle cx="'+u+'" cy="'+v+'" r="9" fill="var(--blue)"/><text x="'+tx+'" y="'+ty+'">'+names[i]+'</text>';
    });
    svg+='<circle cx="'+x+'" cy="'+y+'" r="8" fill="var(--rust)" stroke="var(--paper)" stroke-width="2"/>';
  }else{
    const gap=Math.sqrt(1+8*Math.cos(2*tau)**2);
    [3-gap,3+gap,6].forEach((v,i)=>{
      const y=29+94*i;
      svg+='<text x="12" y="'+y+'" style="text-anchor:start">'+['λ− × 3','λ+ × 3','6 × 2'][i]+'</text><text x="251" y="'+y+'">'+v.toFixed(2)+'</text>';
      for(let j=0;j<(i===2?2:3);j++)svg+='<path d="M12 '+(y+17+j*15)+'h260" stroke="var(--rule)" stroke-width="8"/><path d="M12 '+(y+17+j*15)+'h'+260*v/6+'" stroke="var(--'+(i?'blue':'rust')+')" stroke-width="8"/>';
    });
  }
  // Nine cells and the apex. Display z itself, without removing a common rotation.
  for(let j=0;j<10;j++){
    const x=j?372+(j-1)%3*86:458, y=j?115+Math.floor((j-1)/3)*78:37;
    const p=sign(a,j),q=sign(b,j),color=p===q?'blue':'rust';
    const turn=Math.atan2(q*Math.sin(tau),p*Math.cos(tau))*180/Math.PI;
    svg+='<g transform="translate('+x+' '+y+')"><circle r="32" class="dial"/><path d="M0 -32v5M0 32v-5M32 0h-5M-32 0h5" stroke="var(--muted)"/><g transform="rotate('+turn+')" fill="var(--'+color+')"><path d="M-2 0V-16H-6L0-26L6-16H2V0Z"/><circle r="4"/></g></g>';
  }
  $('scene').innerHTML=svg;
  $('scene').setAttribute('aria-label',(bridge?'Eight restoring rates':'A schematic of the doubled complete graph')+' and ten phases from '+names[a]+' to '+names[b]);
  $('pair').textContent=names[a]+' → '+names[b]+'   ·   τ = '+fmt(side*deg/2)+'°';
  $('energy').textContent='E = −15';
  $('start').textContent=names[a]; $('end').textContent=names[b];
  $('travel').setAttribute('aria-valuetext',fmt(side*deg/2)+' degrees');
  $('caption').innerHTML=bridge ? (t===0||t===1?'At the junction, three rates reach zero. These bars show the limits from the open arc.':'The eight bars share a scale from 0 to 6. Move toward either end to see the three slow rates fall together.') :
    'Choose two vertices in turn. The <b>four blue hands</b> agree in the two sign vectors. The <strong>six red hands</strong> disagree and turn the other way. Crossings in the drawing are not junctions.';
  afterDraw?.(bridge);
}
function choose(i) {
  if(!next){
    if(i===b)b=a;
    a=i;
    next=1;
  }else if(i!==a){b=i;next=0}
  $('figtitle').textContent=next?'Choose the second state':'The graph & the ten phases';
  draw();
}
figureType($('argument').parentElement);
const visual=profile && createGuide($,element,jump,root);
const selectors=document.createElement('div');
selectors.className='vertices';
if(!visual){
$('scene').after(selectors);
points.forEach(([x,y],i)=>{
  const btn=document.createElement('button');
  btn.style.left=x/6+'%';btn.style.top=y/3.1+'%';
  btn.setAttribute('aria-label','Select vertex '+names[i]);
  btn.onclick=()=>choose(i);
  selectors.append(btn);
});
$('travel').oninput=draw;
$('middle').onclick=()=>{$('travel').value=90;draw()};
$('flip').onclick=()=>{side*=-1;draw()};
$('reset').onclick=()=>{a=0;b=1;side=1;next=0;if(chapter==='graph')$('figtitle').textContent='The graph & the ten phases';$('travel').value=64;draw()};

}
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
  c.declarations.map(d=>[d.name,chapterFor(id)])));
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
  const step=steps[chapter]?.find(s=>s[2]===selection.name);
  $('focusNote').textContent=step?'In the argument · '+step[0]:nodes[keyFor(chapter)].number+' · '+nodes[keyFor(chapter)].title;
  terms();
}
// The proof page names the result that its Lean block belongs to. The block is open until the reader closes it.
const leanTitles={complete:'Lean proof of ',fragment:'Lean fragment for ',
  conditional_deduction:'Conditional deduction in Lean for ','conditional step':'Conditional step in Lean for ','related only':'Related Lean results for '};
function headLean(node){
  if(paneTemplate)return;
  $('leanTitle').textContent=(leanTitles[claim.coverage]||'Lean for ')+node.number;
}
let picked;
function index(){
  const q=$('query').value.trim().toLowerCase();
  list('nodes',entries.filter(k=>[k,nodes[k].number,nodes[k].title,nodes[k].detail].join(' ').toLowerCase().includes(q)),picked,
       k=>jump('node/'+k,nodes[k].number+' · '+nodes[k].title));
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
function inspect(key){
  if(!Object.hasOwn(nodes,key))return;
  picked=key;
  const node=nodes[key], box=$('map');
  const heading=element('div','','result-meta');
  heading.append(element('small',node.number));
  if(node.page){
    // An empty status means that the paper records none. Then nothing is claimed.
    const status=node.statusText??(node.coverage==='absent'?'No Lean coverage':'Lean · '+node.coverage.replaceAll('_',' '));
    if(status)heading.append(element('span',status,'coverage'));
  }
  box.replaceChildren(heading,element('h3',node.title));
  if(node.detail)box.append(element('p',node.detail));
  if(node.citation){
    box.append(element('p',node.citation,'citation'));
    for(const href of node.urls){
      const ref=element('a',href.includes('doi.org')?'DOI ↗':'arXiv ↗');
      ref.href=href;box.append(ref);
    }
    box.append(sourceNotes(node));
    window.renderMathInElement?.(box,{throwOnError:false});
  }
  if(node.page){
    const links=element('div','','result-actions');
    if(hasGuide(key)){
      if(claims[key]&&claims[key].scope!==node.detail)box.append(element('p',claims[key].scope,'result-scope'));
      const explore=jump(chapterFor(key),'Explore proof →');
      explore.dataset.explore=key;
      links.append(explore);
    }
    if(paperLink){
      const read=element('a','Read in context →','passage');
      read.href=passage(key);
      links.append(read);
    }
    const page=element('a','PDF · p. '+node.page+' ↗');
    page.href=pdf(node.page);page.target='_blank';page.rel='noopener';
    links.append(page);
    box.append(links);
  }
  const leadsTo=type=>entries.filter(k=>nodes[k][type].includes(key));
  for(const [title,keys] of [['Uses in the proof',node.uses],['Sources & evidence',node.sources],
      ['Used in proofs',leadsTo('uses')],['Cited by',leadsTo('sources')],['Context for this statement',node.context],
      ['Provides context for',leadsTo('context')]]){
    if(!keys.length)continue;
    box.append(element('small',title));
    for(const k of keys)box.append(jump('node/'+k,nodes[k].number+' · '+nodes[k].title));
  }
  index();
}
function show(which,renderMath=box=>window.renderMathInElement?.(box,{throwOnError:false})){
  chapter=which;
  const key=keyFor(which), node=nodes[key], bridge=which==='bridge';
  if(paperLink)paperLink.setAttribute('href',passage(key));
  claim=claims[key];
  $('formal').hidden=!claim;
  if(!claim){
    selection=undefined;
    $('return').href=url(chapter);
    $('indexLink').href=url('node/'+key);
    visual.show(key,null,node,renderMath);
    $('query').value='';
    inspect(key);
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
  $('return').href=url(chapter);
  $('indexLink').href=url('node/'+key);
  if(visual)visual.show(key,claim,node,renderMath);
  else{
    for(const a of root.querySelectorAll('[data-step]')){
      const active=a.dataset.step===which;
      $('title-'+a.dataset.step).hidden=!active;
      if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    }
    selectors.hidden=bridge;
    $('figtitle').textContent=bridge?'Normal rates & phases':'The graph & the ten phases';
    $('plate').href=doc+'visual_proof/noise_visual_proof.pdf#page='+(bridge?3:2);
    $('plate').textContent='Visual guide · plate '+(bridge?'2':'1');
    $('seeLean').href=url('lean/'+chapter);
    $('seeLean').textContent=bridge?'Lean fragment ↓':'Lean proof ↓';
    $('text').replaceChildren();
    steps[chapter].forEach(([title,body,ref],i)=>{
      const block=element('details','');
      block.open=i===1;
      block.append(element('summary','0'+(i+1)+'   '+title),element('p',body));
      if(i===1)block.append(element('div',bridge?'\\[W^2=9I-\\sin^2(2τ)G\\]':'\\[z=s_a\\cos τ+i\\,s_b\\sin τ\\]'),
        element('p',bridge?'This squared identity is where the Lean fragment ends.':'Each clock has squared length cos² τ + sin² τ = 1. The combination stays in the +3 eigenspace, so it stays at the minimum.'));
      block.append(Object.hasOwn(nodes,ref)?jump('node/'+ref,nodes[ref].title+' ↓'):jump('lean/'+chapter+'/'+ref,'See this step in Lean ↓'));
      $('text').append(block);
    });
    renderMath($('text'));
    draw();
  }
  $('query').value=$('term').value='';
  declaration();inspect(key);
}
function route(){
  const [type,key,name]=location.hash.slice(1).split('/');
  const which=type==='lean'?key:type;
  if(hasGuide(keyFor(which))){
    if(which!==chapter)show(which);
  }else if(!chapter)show(chapterFor(hasGuide(key)?key:firstKey));
  let scroll;
  if(type==='lean'&&claim&&key===chapter){
    $('term').value='';
    // Open the block first. A closed list cannot scroll to its entry.
    $('leanBody').open=true;
    declaration(name);scroll='formal';
    const i=steps[chapter]?.findIndex(step=>step[2]===name);
    if(i>=0) $('text').children[i].open=true;
  }else if(type==='node'){
    $('query').value='';
    inspect(key);scroll='connections';
  }else if(hasGuide(keyFor(type)))scroll='reader';
  if(scroll){
    const target = matchMedia('(max-width:940px)').matches && name ? 'signature' : scroll;
    $(target).scrollIntoView({block:'start'});
    if(target==='signature' || target==='connections' || target==='formal'){
      $(target).tabIndex=-1;
      $(target).focus({preventScroll:true});
    }
  }
}
$('query').oninput=index;
$('term').oninput=terms;
if(!paneTemplate){
  window.addEventListener('hashchange',route);
  $('reader').addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(link?.href===location.href){e.preventDefault();route()}
  });
  route();
}

return {element,jump,terms,index,show,inspect,declaration,sourceNotes,
  onDraw(callback){afterDraw=callback},
  identifyGuide(fn){visual?.identify(fn)},
  visualState(){return visual?visual.save():{a,b,side,next,angle:$('travel').value}},
  restoreVisual(state){
    if(visual)return visual.restore(state);
    ({a,b,side,next}=state);
    $('travel').value=state.angle;
    if(chapter==='graph')$('figtitle').textContent=next?'Choose the second state':'The graph & the ten phases';
    draw();
  },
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
    image.src=new URL('pages/page-'+(profile?.guidePages?.[n] ?? n+1)+'.png',base);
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
    if(!link||!link.href.startsWith(base.href))return;
    const match=link.href.slice(base.href.length).match(/^(?:[^/]+\.pdf#page=(\d+)|pages\/page-(\d+)\.png)$/);
    if(!match)return;
    const n=Number(match[1]||match[2])-1;
    if(n<1||n>captions.length)return;
    e.preventDefault();e.stopPropagation();
    opener=link;
    error.querySelector('a').href=link.getRootNode().getElementById('plate')?.href||link.href;
    dialog.showModal();
    page(n);
  },true);
})(plateCaptions);
