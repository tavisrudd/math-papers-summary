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
// Section 4. At each corner of the projected limiting well, w = −uv.
// Number corners by the position of −3 in d, hence of +2 among Y₁,…,Y₄.
function barrierSaddles(host,annotate=()=>{}) {
  const corners = [[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v]) => {
    const w = -u*v;
    const d = [u+v+w,u-v-w,-u-v+w,-u+v-w];
    return {u,v,w,d,Y:[...d.map(x => -1-x),2,2]};
  });
  const positions = Array.from({length:6}, (_,i) =>
    [270+66*Math.sin(i*Math.PI/3),95-66*Math.cos(i*Math.PI/3)]);
  const signed = x => x < 0 ? '−'+(-x) : '+'+x;
  const tuple = values => '('+values.map(signed).join(', ')+')';
  host.innerHTML = `
    <p>Corner <i>j</i> puts −3 in slot <i>j</i> of the rescaled differences. That slot joins 5 and 6 in the positive triple. Slots 1–4 correspond to d₀–d₃ in the paper.</p><div style="display:flex;justify-content:space-between;align-items:baseline;gap:1em">
      <span>Select a corner.</span>
      <i style="color:var(--muted);white-space:nowrap">local argument</i>
    </div>
    <svg viewBox="0 0 360 254" role="group" aria-label="Four limiting saddles and their sign partitions"
         style="width:100%;max-width:435px;margin:.2em auto;display:block;font:var(--svg) 'STIX Two Text',serif;text-anchor:middle;fill:var(--ink)">
      <path d="M31 39H143V151H31Z" stroke="var(--blue)" stroke-width="1.6"
            fill="var(--blue)" fill-opacity=".055"/>
      <path d="M12 95H151m-5 -4 5 4 -5 4M87 168V20m-4 5 4 -5 4 5"
            fill="none" stroke="var(--muted)" stroke-width="1.1"/>
      <text x="128" y="86" font-style="italic">u</text>
      <text x="101" y="22" font-style="italic">v</text>
      <circle cx="87" cy="95" r="3" fill="var(--ink)"/>
      <path d="M165 95H187m-6 -5 6 5 -6 5" stroke="var(--ink)" stroke-width="1.4" fill="none"/>
      <circle cx="270" cy="95" r="66" stroke="var(--rule)" stroke-width="1.5" fill="none"/>
      <g data-shapes aria-hidden="true"></g>
      ${corners.map(({u,v,w},i) => `
        <g role="button" tabindex="0" aria-label="Corner ${i+1}, u ${u}, v ${v}, w ${w}"
           transform="translate(${87+56*u} ${95-56*v})" style="cursor:pointer">
          <rect x="-26" y="-26" width="52" height="52" fill="transparent"/>
          <circle r="15" stroke="var(--blue)" stroke-width="1.8"/>
          <text y="6">${i+1}</text>
        </g>`).join('')}
      <g data-values aria-hidden="true"></g>
    </svg>
    <div role="status" aria-atomic="true" style="text-align:center;color:var(--blue)"></div>
    <div style="margin-top:.65em">At each limiting saddle, <i>w</i> = −<i>u</i><i>v</i>. For <i>h₀</i> = 1, the map <i>d</i> ↦ −1 − <i>d</i> sends −3 to +2 and +1 to −2. Append +2 twice. The six entries of <i>Y</i> and their cubes each sum to zero.</div>
    <div style="margin-top:.65em;padding-top:.55em;border-top:1px solid var(--rule);color:var(--muted)">Physical skewness tends to zero near the saddles. The 3∶1 ratio holds in the rescaled differences. At the physical saddles, |<i>z</i>| is of order √τ times |<i>x</i>| or |<i>y</i>|.</div>`;
  const buttons = [...host.querySelectorAll('g[role=button]')];
  function select(index) {
    const {u,v,w,d,Y} = corners[index];
    const group = sign => Y.flatMap((y,i) => sign*y>0 ? [i] : []);
    const blue = 'var(--blue)', rust = 'var(--rust)';
    buttons.forEach((button,i) => {
      button.setAttribute('aria-pressed',String(i===index));
      button.querySelector('circle').setAttribute('fill',i===index?rust:'var(--paper)');
      button.querySelector('circle').setAttribute('stroke',i===index?rust:blue);
      button.querySelector('text').setAttribute('fill',i===index?'var(--paper)':blue);
    });
    host.querySelector('[data-shapes]').innerHTML = [1,-1].map(sign => {
      const color = sign>0?rust:blue;
      const points = group(sign).map(i=>positions[i].join(',')).join(' ');
      return `<polygon points="${points}" stroke="${color}" stroke-width="2.25"
               stroke-dasharray="${sign>0?'none':'6 3'}" fill="${color}" fill-opacity=".075"/>`;
    }).join('')+positions.map(([x,y],i) => `
      <circle cx="${x}" cy="${y}" r="13" fill="${Y[i]>0?rust:blue}"/>
      <text x="${x}" y="${y+6}" fill="var(--paper)">${i+1}</text>`).join('');
    host.querySelector('[data-values]').innerHTML = `
      <text x="10" y="192" style="text-anchor:start">(u, v, w) = ${tuple([u,v,w])}</text>
      <text x="350" y="192" style="text-anchor:end">+ solid · − dashed</text>
      <path d="M8 203H352" stroke="var(--rule)"/>
      <text x="20" y="224" font-style="italic">d̃</text>
      <text x="20" y="248" font-style="italic">Y</text>
      ${Y.map((y,i) => `<g fill="${y>0?rust:blue}" transform="translate(${62+52*i} 0)">
        ${i<4?`<text y="224">${signed(d[i])}</text>`:''}
        <text y="248">${signed(y)}</text></g>`).join('')}`;
    host.querySelector('[role=status]').textContent =
      'Positive positions '+group(1).map(i=>i+1).join(', ')+' · Negative positions '+group(-1).map(i=>i+1).join(', ');
    annotate();
  }
  buttons.forEach((button,i) => {
    button.onclick = () => select(i);
    button.onkeydown = e => {
      if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i)}
    };
  });
  select(2);
}
// A scene belongs to one figure. Multiple companion panes can be open at once.
function mountBarrier(host,scene,annotate=()=>{},prose=host.closest("section")) {
  if(scene==='cayley') return barrierSaddles(host,annotate);
  const el=id=>host.querySelector('#'+id);
  const {PI,cos,sin,sqrt}=Math, blue='var(--blue)', rust='var(--rust)', muted='var(--muted)';
  const line=(x,y,X,Y,c=muted,w=1,dash='')=>
    `<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}" fill="none"/>`;
  const circle=(x,y,r,c,fill='none',dash='')=>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="1.6" stroke-dasharray="${dash||'none'}"/>`;
  const dot=(x,y,c=rust,r=5)=>circle(x,y,r,'var(--paper)',c);
  const label=(x,y,t,c='var(--ink)')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${t}</text>`;
  const curve=(fn,c,w=2)=>`<polyline fill="none" stroke="${c}" stroke-width="${w}" points="${Array.from({length:201},(_,i)=>fn(i/200).join(',')).join(' ')}"/>`;
  const vector=(x,y,r,a,c,hollow=false)=>{
    const X=x+r*cos(a),Y=y-r*sin(a);
    return line(x,y,X,Y,c,2.5)+circle(X,Y,4,c,hollow?'var(--paper)':c);
  };
  if(scene==='split'){
    const redraw=()=>{
      const s=el('s').value/1000;
      el('sval').value=s.toFixed(3)+' rad';
      let g=circle(135,137,102,muted);
      [s,1.398278*s,s,0].forEach((b,i)=>{
        const a=i*PI/2;
        g+=label(135+124*cos(a),143-124*sin(a),'ABCW'[i]);
        g+=vector(135,137,102,a-b,blue);
        if(i!==3&&s>0){
          const point=t=>[135+91*cos(t),137-91*sin(t)];
          g+=curve(t=>point(a-b+2*b*t),muted,2)+vector(135,137,102,a+b,rust,true);
        }
      });
      el('phases').innerHTML=g+circle(135,137,6,'var(--paper)','var(--paper)')+line(129,137,141,137,muted,2)+line(135,131,135,143,muted,2)
        +label(336,72,'Separation',muted)+label(336,104,'A, C   ·   2s')
        +label(336,125,(2*s).toFixed(3)+' rad')+label(336,162,'B   ·   2ωs')
        +label(336,183,(2*1.398278*s).toFixed(3)+' rad')+label(336,220,'W   ·   0');
      el('separation').textContent=s===0?'At zero splitting both halves of each pair coincide. Only four tips remain.':
        'A, B and C each have two groups. W remains a single group. The cross marks the pivot.';
      annotate();
    };
    el('s').oninput=redraw; redraw();
  } else if(scene==='pass'){
    let free=true;
    const redraw=()=>{
      const l=el('lambda').value/100, cost=t=>2*t*t-(free?t**4:0);
      el('lval').value=l.toFixed(2);
      const xy=(u,v)=>[205+93*u,163-93*v];
      let g=line(52,163,358,163)+line(205,15,205,311)+label(371,168,'u')+label(218,21,'v')
        +circle(205,163,93*sqrt(2),muted,'none','5 4');
      for(const c of [.2,.45,.7,.9,.98]){
        g+=curve(t=>{
          const a=2*PI*t,r=free?sqrt(2*c/(1+sqrt(1-c*sin(2*a)**2))):sqrt(c);
          return xy(r*cos(a),r*sin(a));
        },blue,1.15);
      }
      if(free){
        g+='<rect x="112" y="70" width="186" height="186" stroke="'+blue+'" stroke-width="2" fill="none"/>';
        for(const u of [-1,1]) for(const v of [-1,1]) g+=dot(...xy(u,v),blue);
      } else g+=circle(205,163,93,blue);
      el('well').innerHTML=g+line(205,163,...xy(1.5,1.5),rust,2.5)+dot(...xy(l,l),rust,6)
        +line(306,72,330,81,muted)+label(186,184,'0')+label(357,87,'(1, 1)',muted);
      el('well').innerHTML+=label(88,30,'u² + v² = 2',muted)+line(94,37,120,62,muted);
      const X=t=>38+t*224,Y=v=>164-v*32;
      const plot=adjusted=>{
        const active=adjusted===free;
        const points=curve(t=>{
          const a=t*1.5;
          return [X(a),Y(2*a*a-(adjusted?a**4:0))];
        },active?blue:muted,active?2.6:1.5);
        return active?points:points.replace('<polyline','<polyline stroke-dasharray="5 4"');
      };
      el('profile').innerHTML=line(38,9,38,193)+line(38,164,388,164)
        +[1,2,4].map(v=>label(20,Y(v)+5,v)+line(38,Y(v),377,Y(v),muted,.7,'3 6')).join('')
        +label(20,170,'0')+label(X(1),188,'1')+label(X(sqrt(2))-6,204,'√2')+label(396,169,'λ')
        +line(X(1),Y(2),X(1),164,muted,1,'3 3')+line(X(sqrt(2)),164,X(sqrt(2)),185,muted)
        +plot(!free)+plot(free)+circle(X(1),Y(1),4,blue,'var(--paper)')+circle(X(1),Y(2),4,blue,'var(--paper)')
        +label(X(1)-11,Y(2)-7,'2')+label(X(1)+14,Y(1)-8,'1')+dot(X(l),Y(cost(l)),rust,6);
      const number=x=>x.toFixed(3).replace('-','−');
      el('cost').textContent='λ = '+l.toFixed(2)+'   ·   w = '+number(free?-l*l:0)+'   ·   Cost '+number(cost(l));
      el('crossing').textContent=free?'The red point climbs to cost 1 at λ = 1, then drops below zero beyond √2.':
        'The cost reaches 2 at λ = 1 and keeps rising. The dashed curve shows the reduction available by adjusting w.';
      el('well').setAttribute('aria-label',free?'Adjusted cost. Four corners on the dashed circle attain the minimum crossing cost of one.':'Fixed w. The level curves are circles. Every point of the dashed circle costs two.');
      el('profile').setAttribute('aria-label',el('crossing').textContent+' '+el('cost').textContent);
      prose.querySelector('[data-adjusted]').hidden=!free;
      prose.querySelector('[data-fixed]').hidden=free;
      for(const id of ['free','fixed']) el(id).setAttribute('aria-pressed',String(free===(id==='free')));
      annotate();
    };
    el('free').onclick=()=>{free=true;redraw()};
    el('fixed').onclick=()=>{free=false;redraw()};
    el('lambda').oninput=redraw; redraw();
  } else if(scene==='sync'){
    const redraw=()=>{
      const a=el('theta').value*PI/180;
      el('tval').value=el('theta').value+'°';
      let g='';
      [-a,PI/2-2*a,PI-3*a,3*PI/2].forEach((angle,i)=>{
        const x=55+100*i;
        g+=circle(x,42,33,muted)+vector(x,42,30,angle,i===3?rust:blue)+label(x,99,'ABCW'[i]);
      });
      const xy=t=>[48+319*t,154+62*sin(t*PI/2)**3];
      el('clocks').innerHTML=g+label(205,135,'ΔE / (8a<tspan baseline-shift="sub" font-size="70%">∗</tspan>²ρ<tspan baseline-shift="sub" font-size="70%">∗</tspan>)')+line(48,154,367,154)+line(48,154,48,216)+label(26,159,'0')
        +label(26,222,'−1')+label(60,238,'0°')+label(363,238,'90°')
        +curve(xy,blue,2.5)+dot(...xy(2*a/PI),rust,6);
      el('tval').value+= ' · '+(-Math.pow(sin(a),3)).toFixed(3).replace('-','−');
      annotate();
    };
    el('theta').oninput=redraw; redraw();
  } else if(scene==='orbit'){
    const z=b=>-Math.acos(cos(b)**2);
    const ratio=b=>b===0?-sqrt(2):z(b)/b;
    const X=b=>64+310*b/(PI/2),Y=r=>165+245*(-1-r);
    const redraw=()=>{
      const b=el('angle').value*PI/180;
      el('bval').value=el('angle').value+'°';
      // With W fixed, invert the four successive differences at x=y=b.
      const angles=c=>[c,PI/2-2*b,PI-2*b+c,3*PI/2];
      let g='';
      angles(z(b)).forEach((a,i)=>{
        const x=55+i*100;
        g+=circle(x,40,33,muted)+vector(x,40,30,a,blue)+vector(x,40,30,angles(-b)[i],rust,true)
          +(Math.abs(a-angles(-b)[i])<1e-8?circle(x+30*cos(a),40-30*sin(a),1.4,blue,blue):'')
          +label(x,96,'ABCW'[i]);
      });
      g+=dot(84,121,blue)+label(114,126,'Orbit',blue)
        +circle(212,121,4,rust)+label(272,126,'Straight path',rust)
        +line(64,151,64,283)+label(32,147,'z / b')+label(36,170,'−1')+label(36,Y(-sqrt(2))+5,'−√2')
        +line(64,165,374,165,rust,2)+line(64,283,374,283)
        +curve(t=>[X(t*PI/2),Y(ratio(t*PI/2))],blue,2.5)
        +line(X(b),153,X(b),283,muted,1,'4 4')
        +dot(X(b),Y(ratio(b)),blue,6)+circle(X(b),165,4,rust,'var(--paper)')
        +label(64,305,'0°')+label(219,305,'45°')+label(349,305,'90° · t → ∞');
      el('routes').innerHTML=g;
      el('ratio').textContent=b===0?'At zero the ratios are undefined. Their limits are −√2 and −1. The square itself is an equilibrium.':
        b===PI/2?'The arrows coincide in the infinite-time limit. Both ratios approach −1.':
        'Orbit   z / b = −'+(-ratio(b)).toFixed(3)+'   ·   Straight path   z / b = −1. The arrows at B and W agree throughout.';
      annotate();
    };
    el('angle').oninput=redraw; redraw();
  }
}
'use strict';
function createGuide($,element,jump,root){
  const model=$('model'),text=$('text');
  let scene, identify;
  const scope={split:'sec:branch',pass:'sec:pass',sync:'sec:pass',orbit:'sec:skewness',cayley:'sec:appendix'};
  const tex={τ:'\\tau','h₀':'h_0',ω:'\\omega',λ:'\\lambda',θ:'\\theta',ρ:'\\rho_*'};
  // Only annotate literal labels in this illustration. SVG redraws replace
  // the label nodes, so attach the bindings again on each slider change.
  function annotate(){
    if(!identify)return;
    const walker=document.createTreeWalker(model,NodeFilter.SHOW_TEXT);
    const labels=[];
    for(let n; n=walker.nextNode();){
      if(n.parentElement.closest('[data-symbol],output,[role=status]'))continue;
      if(n.parentElement.closest('svg')&&!n.parentElement.matches('text'))continue;
      if(/[A-Za-zωλθρτ]/.test(n.data))labels.push(n);
    }
    for(const n of labels){
      const svg=n.parentElement.matches('text'), pieces=[];
      let end=0;
      for(const m of n.data.matchAll(/(?<![A-Za-z])(?:h₀|[ABCWbstuvwxyzYdωθλρτ])(?![A-Za-z])/g)){
        const symbol=svg?document.createElementNS(n.parentElement.namespaceURI,'tspan'):document.createElement('span');
        const form=scene==='cayley'&&m[0]==='d'?'\\widetilde d':tex[m[0]]||m[0];
        if(!identify(symbol,form,scope[scene]))continue;
        symbol.textContent=m[0];
        pieces.push(n.data.slice(end,m.index),symbol);
        end=m.index+m[0].length;
      }
      if(end)n.replaceWith(...pieces,n.data.slice(end));
    }
  }

  function show(key,claim,node,renderMath){
    scene=profile.visuals[key];
    const lesson=profile.scenes[scene];
    const plate={split:1,pass:key==='sec:pass'?3:2,sync:5,cayley:4}[scene];
    $('plate').hidden=!plate;
    if(plate){
      $('plate').href=doc+'visual_proof/guide.pdf#page='+(plate+1);
      $('plate').textContent='Visual guide · plate '+plate;
    }
    $('number').textContent=node.number;
    $('page').href=pdf(node.page);
    $('page').textContent='Paper · p. '+node.page+' ↗';
    $('seeLean').hidden=!claim;
    if(claim){
      $('seeLean').href=url('lean/'+key);
      $('seeLean').textContent='Lean · '+claim.coverage.replaceAll('_',' ')+' ↓';
    }
    for(const a of root.querySelectorAll('.chapters a:not(#indexLink)')){
      if(scene && profile.visuals[a.hash.slice(1)]===scene)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }

    const title=lesson?.title || node.title;
    $('guideTitle').textContent=title;
    model.hidden=!lesson;
    model.replaceChildren();
    if(lesson){
      // The profile contains trusted markup from the local guide templates.
      model.innerHTML=lesson.figure;
      text.innerHTML=lesson.text;
      mountBarrier(model,scene,annotate,text);
      text.prepend(element('h3',title));
    }else{
      text.replaceChildren(element('h3',title),element('p',claim?.scope || ''));
    }
    renderMath(text);
  }

  // Each companion pane restores its own copy of the figure.
  const ranges=()=>Array.from(model.querySelectorAll('input[type=range]'));
  const choices=()=>Array.from(model.querySelectorAll('[aria-pressed]'));
  const pressed=el=>el.getAttribute('aria-pressed')==='true';
  function save(){
    return {scene,values:ranges().map(el=>el.value),buttons:choices().map(pressed)};
  }
  function restore(state){
    if(!scene || state?.scene!==scene)return;
    choices().forEach((el,i)=>{
      if(state.buttons[i] && !pressed(el))el.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    });
    ranges().forEach((el,i)=>{
      if(state.values[i]===undefined || el.value===state.values[i])return;
      el.value=state.values[i];
      el.dispatchEvent(new Event('input',{bubbles:true}));
    });
  }
  return {show,save,restore,identify(fn){identify=fn;annotate()}};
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
