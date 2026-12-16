// Exact example from clebsch-rigidity/visual_proof/guide.pdf, plate 02.
(() => {
  const host = document.querySelector('#absence-demo');
  if (!host) return;

  const vertices = [[1,10,0], [1,9,1], [1,4,7], [1,8,5], [0,1,4], [1,1,7]];
  const chords = [];
  const letters = 'ABCDEF';
  const inset = document.querySelector('#chord-pairs');
  // Keep both drawings next to the slider when the columns stack.
  const stacked = matchMedia('(max-width: 960px)');
  const home = inset.parentElement;
  function arrange() {
    if (stacked.matches) host.before(inset);
    else home.querySelector('details').before(inset);
  }
  stacked.addEventListener('change', arrange);
  arrange();
  const corners = vertices.map((_,i) => {
    const angle = Math.PI*i/3 - Math.PI/2;
    return [105+78*Math.cos(angle),105+78*Math.sin(angle)];
  });
  function pairName([i,j]) { return letters[i]+letters[j]; }
  function drawHex(n, solution) {
    const current = solution?.support ?? chords[n-1]?.ends;
    const lines = chords.slice(0,n).map(({ends:[i,j]},k) => {
      const active = solution ? current.length===2 && current.includes(i) && current.includes(j) : k===n-1;
      const [x,y] = corners[i], [u,v] = corners[j];
      return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}"
        stroke="var(--blue)" stroke-width="${active?3.5:1.6}" opacity="${active?1:0.4}"/>`;
    });
    const nodes = corners.map(([x,y],i) => `<g transform="translate(${x} ${y})">
      <circle r="14" fill="${current?.includes(i)?'var(--blue)':'var(--ink)'}"/>
      <text y="6" text-anchor="middle" fill="var(--paper)">${letters[i]}</text></g>`);
    inset.innerHTML = `<svg viewBox="0 0 210 210" role="img" aria-label="Six labelled vertices, ${n} chords drawn">
      <circle cx="105" cy="105" r="78" stroke="var(--rule)" fill="none"/>
      ${lines.join('')}${nodes.join('')}</svg>
      <div>${solution ? 'Change '+current.map(i=>letters[i]).join(', ') : current ? 'Chord '+pairName(current) : 'Six vertices'}<br>
      <span>${solution ? 'One nearest codeword' : current ? '12 points on the line' : '15 possible pairs'}</span></div>`;
  }
  vertices.forEach(([a,b,c], i) => {
    vertices.forEach(([d,e,f], j) => {
      if (j > i) chords.push({ends:[i,j], contains: ([x,y,z]) =>
        ((b*f-c*e)*x + (c*d-a*f)*y + (a*e-b*d)*z) % 11 === 0});
    });
  });

  // Residue chart [1:Y:Z] and the separate line at infinity.
  const points = [];
  for (let z = 0; z <= 10; z++) {
    for (let y = 0; y <= 10; y++) points.push([1,y,z]);
    points.push([0,1,z]);
  }
  points.push([0,0,1]);
  const marks = points.map(p => ({
    p, vertex: vertices.findIndex(v => v.every((n,i) => n === p[i])),
    lines: chords.map(line => line.contains(p)),
  }));

  host.innerHTML = `
    <svg viewBox="0 0 440 380" role="img" aria-label="Residue chart of the projective plane modulo eleven" style="font:16px var(--mono);fill:var(--muted)"></svg>
    <div style="display:flex;align-items:center;gap:10px;font:16px var(--mono)">
      <button type="button" aria-label="Remove one chord">−</button>
      <input type="range" min="0" max="15" value="15" aria-label="Chords drawn" style="min-width:0;flex:1;accent-color:var(--blue)">
      <button type="button" aria-label="Add one chord">+</button>
      <button type="button" style="padding:0 10px"></button>
    </div>
    <div role="status" aria-live="polite" aria-atomic="true" style="margin-top:10px"></div>`;
  const tip = document.createElement('div');
  tip.id = 'syndrome-definition';
  tip.setAttribute('role','tooltip');
  tip.hidden = true;
  tip.textContent = 'A syndrome is the result of checking a received word against the code’s rules. Here it’s three numbers. All zeros mean the word is valid. Otherwise, the numbers tell us which changes could fix it.';
  document.body.append(tip);
  let activeTerm;
  function hideTerm() {
    tip.hidden = true;
    activeTerm = null;
  }
  function showTerm(button) {
    activeTerm = button;
    tip.hidden = false;
    const box = button.getBoundingClientRect();
    const left = box.left + (box.width-tip.offsetWidth)/2;
    tip.style.left = Math.max(12,Math.min(left,document.documentElement.clientWidth-tip.offsetWidth-12))+'px';
    tip.style.top = (box.top > tip.offsetHeight+10 ? box.top-tip.offsetHeight-8 : box.bottom+8)+'px';
  }
  function bindTerms(container) {
    for (const button of container.querySelectorAll('.term')) {
      button.setAttribute('aria-describedby',tip.id);
      button.onpointerenter = e => { if (e.pointerType==='mouse') showTerm(button); };
      button.onpointerleave = e => { if (e.pointerType==='mouse' && activeTerm===button) hideTerm(); };
      button.onfocus = () => { if (button.matches(':focus-visible')) showTerm(button); };
      button.onblur = () => { if (activeTerm===button) hideTerm(); };
      button.onclick = () => showTerm(button);
    }
  }
  bindTerms(home);
  document.addEventListener('keydown', e => { if (e.key==='Escape') hideTerm(); });
  document.addEventListener('pointerdown', e => { if (e.target!==activeTerm) hideTerm(); }, {passive:true});
  window.addEventListener('scroll',hideTerm,{passive:true});
  window.addEventListener('resize',hideTerm);

  const svg = host.querySelector('svg');
  const slider = host.querySelector('input');
  const [prev,next,jump] = host.querySelectorAll('button');
  const status = host.querySelector('[role=status]');
  for (const button of [prev,next,jump]) {
    Object.assign(button.style, {minWidth:'42px', minHeight:'44px', border:'1px solid var(--rule)'});
  }

  const label = (x,y,text) => `<text x="${x}" y="${y}" text-anchor="middle">${text}</text>`;
  let frame = label(200,18,'[1:Y:Z]') + label(408,18,'X=0') + label(14,42,'Z') + label(14,367,'Y');
  frame += '<path stroke="var(--rule)" d="M375 29V378 M36 345H364"/>';
  for (let k = 0; k <= 10; k += 2) {
    frame += label(50+30*k,367,k) + label(14,335-28*k,k);
  }

  // A point stands for all nonzero multiples of its displayed syndrome.
  // Pick a smallest spanning set, then find its coefficients mod 11.
  // Three independent columns suffice for every remaining point.
  function example(mark) {
    const chord = mark.lines.indexOf(true);
    const support = mark.vertex >= 0 ? [mark.vertex] :
      chord >= 0 ? chords[chord].ends : [0,1,2];
    const word = Array(6).fill(0);
    function fit(i) {
      if (i === support.length) {
        return mark.p.every((target,k) =>
          support.reduce((s,j) => s+word[j]*vertices[j][k],0)%11 === target);
      }
      for (let a=1; a<=10; a++) {
        word[support[i]] = a;
        if (fit(i+1)) return true;
      }
      return false;
    }
    if (!fit(0)) throw Error('Invalid check columns');
    return {support,word};
  }
  const decoder = document.createElement('div');
  decoder.className = 'decoder';
  decoder.innerHTML = `<div class="choices" role="group" aria-label="Choose a syndrome by distance">
    <button>1 change</button><button>2 changes</button><button>3 changes</button>
    </div><div class="witness" aria-live="polite"></div>`;
  host.append(decoder);
  const choices = [...decoder.querySelectorAll('button')];
  const witness = decoder.querySelector('.witness');
  const distance = mark => mark.vertex>=0 ? 1 : mark.lines.includes(true) ? 2 : 3;
  choices.forEach((button, i) => {
    const group = marks.filter(m => distance(m) === i+1);
    let index = 0;
    button.onclick = () => {
      draw(15, group[index]);
      index = (index+1)%group.length;
    };
  });

  function showWord(mark, solution) {
    hideTerm();
    choices.forEach((button,i) => button.setAttribute('aria-pressed', String(!!mark && distance(mark)===i+1)));
    if (!mark) {
      witness.innerHTML = '<p>Pick a point or choose a distance to see a word. Decoding uses all 15 lines.</p>';
      return;
    }
    const {support,word} = solution;
    const count = support.length;
    const reason = count===1 ? 'A labelled point. One change suffices.' :
      count===2 ? `On line ${pairName(support)}, away from the six vertices. Two changes suffice and one cannot.` :
      'Deep hole. No pair spans this point, so even the closest codeword differs in three places.';
    const options = mark.lines.flatMap((hit,i) => hit ? [pairName(chords[i].ends)] : []);
    const alternatives = count === 2 && options.length > 1
      ? ' You can correct this word on any of these pairs — '+options.join(', ')+'.' : '';
    const cells = word.map((n,i) => `<div class="${n?'changed':''}"><span>${letters[i]}</span>
      <b>${n}</b><span>${n?'↓':'·'}</span>0</div>`).join('');
    witness.innerHTML = `<div class="syndrome"><button type="button" class="term">Syndrome</button> [${mark.p.join(':')}]</div>
      <div class="word" aria-label="Received word ${word.join(' ')}. A nearest codeword is all zeros.">${cells}</div>
      <p>${reason}${alternatives}</p>`;
    bindTerms(witness);
  }
  svg.setAttribute('aria-label','Syndrome directions. Select a point to see a nearest codeword, or use the distance buttons below.');
  svg.addEventListener('click', event => {
    const cell = event.target.closest('[data-point]');
    if (cell) draw(15,marks[Number(cell.dataset.point)]);
  });

  function draw(n, selected) {
    const solution = selected && example(selected);
    drawHex(n, solution);
    showWord(selected, solution);
    slider.value = n;
    jump.textContent = n === 15 ? 'Reset' : 'All 15';
    prev.disabled = n === 0;
    next.disabled = n === 15;
    for (const button of [prev,next]) button.style.opacity = button.disabled ? '.4' : '1';
    let picture = frame;
    let missed = 0;
    for (const [index,mark] of marks.entries()) {
      const {p:[x,y,z],vertex,lines} = mark;
      const cx = x ? 50+30*y : 408;
      const cy = x || y ? 329-28*z : 365;
      const hits = lines.slice(0,n).filter(Boolean).length;
      if (!hits) missed++;
      const circle = (r,style) => `<circle cx="${cx}" cy="${cy}" r="${r}" ${style}/>`;
      if (vertex >= 0) {
        const fill = (selected ? solution.support.includes(vertex) : lines[n-1]) ? 'var(--blue)' : 'var(--ink)';
        picture += `<circle cx="${cx}" cy="${cy}" r="10.5" fill="${fill}"/>
          <text x="${cx}" y="${cy+5}" font-size="15" text-anchor="middle" fill="var(--paper)">${letters[vertex]}</text>`;
      } else if (!hits) {
        picture += circle(7,'fill="none" stroke="var(--rust)" stroke-width="2"');
      } else {
        picture += circle(4+hits,`fill="var(--blue)" fill-opacity="${0.25+0.23*hits}"`);
      }
      if (!selected && lines[n-1]) picture += circle(12,'fill="none" stroke="var(--blue)" stroke-width="1.6"');
      if (mark===selected) picture += circle(13,'fill="none" stroke="var(--ink)" stroke-width="2.5"');
      picture += `<circle cx="${cx}" cy="${cy}" r="14" fill="transparent" data-point="${index}" style="cursor:pointer"/>`;
    }
    svg.innerHTML = picture;
    const detail = selected ? 'Pick another point or try a different number of changes.' : n === 15
      ? 'The 12 deep-hole directions satisfy XZ = Y² modulo 11. Eleven lie in the square and one sits at the foot of the strip.'
      : n === 0
        ? 'The six labelled points are the starting points. Add a chord to see its twelve points.'
        : `The blue rings mark line ${pairName(chords[n-1].ends)}. Each new chord can pass through points already covered.`;
    status.innerHTML = `<div style="font:16px/1.6 var(--mono)">${n} / 15 chords · <span style="color:var(--rust)">${missed} missed</span></div>${detail}`;
  }
  slider.oninput = () => draw(slider.valueAsNumber);
  prev.onclick = () => draw(slider.valueAsNumber - 1);
  next.onclick = () => draw(slider.valueAsNumber + 1);
  jump.onclick = () => draw(slider.valueAsNumber === 15 ? 0 : 15);
  draw(15,marks.find(m => distance(m)===3));

  // Dye's definition, clebsch-rigidity, § The Clebsch hexagon.
  // The incidence test uses the same finite plane as the syndrome chart.
  // SVG positions below are schematic, chosen separately for each triple.
  const meetings = document.querySelector('.meetings');
  const sketch = meetings.querySelector('svg');
  const list = meetings.querySelector('.pair-list');
  const locate = meetings.querySelector('.show-point');
  const groups = [[],[]];
  function pairUp(remaining, indices) {
    if (!remaining.length) {
      const common = marks.find(m => indices.every(i => m.lines[i]));
      const pairs = indices.map(i => pairName(chords[i].ends));
      groups[common ? 0 : 1].push({pairs,common});
      return;
    }
    const first = remaining[0];
    for (const second of remaining.slice(1)) {
      const index = chords.findIndex(({ends:[a,b]})=>a===first && b===second);
      pairUp(remaining.filter(i=>i!==first && i!==second), [...indices,index]);
    }
  }
  pairUp(vertices.map((_,i)=>i), []);
  function renderPairing(sketch, {pairs,common}) {
    // Diagonals meet at (175, 95). The third line either passes through
    // this point or cuts the diagonals at two distinct points.
    const y = common ? 95 : 155;
    const segments = [[85,23,305,199],[265,23,45,199],[26,y,324,y]];
    const labels = (x,y,name) => `<circle cx="${x}" cy="${y}" r="16" fill="var(--ink)"/>
      <text x="${x}" y="${y+6}" fill="var(--paper)" text-anchor="middle">${name}</text>`;
    const intersections = common ? [[175,95]] : [[175,95],[100,155],[250,155]];
    const names = pairs.join(', ');
    sketch.setAttribute('aria-label',names + (common ? ' meet at one point' : ' meet at three distinct points'));
    sketch.innerHTML = segments.map(([x1,y1,x2,y2], i) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--blue)" stroke-width="2"/>
       ${labels(x1,y1,pairs[i][0])}${labels(x2,y2,pairs[i][1])}`).join('') +
      intersections.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="var(--rust)" stroke="var(--paper)" stroke-width="2"/>`).join('');
  }

  // The link and the interactive plate share the same incidence data.
  const preview = document.createElement('template');
  preview.id = 'hexagon-preview';
  for (const [i, group] of groups.entries()) {
    const panel = document.createElement('div');
    panel.innerHTML = '<svg role="img" viewBox="0 0 350 222"></svg><span></span>';
    renderPairing(panel.querySelector('svg'), group[0]);
    panel.querySelector('span').textContent = i ? '5 split' : '10 meet';
    preview.content.append(panel);
  }
  meetings.append(preview);

  function showMeeting(button, {pairs,common}) {
    list.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    renderPairing(sketch, {pairs,common});
    const names = pairs.join(', ');
    locate.hidden = !common;
    locate.onclick = () => {
      draw(15, common);
      choices[1].focus({preventScroll:true});
      host.scrollIntoView({block:'center'});
    };
    meetings.querySelector('[role=status]').textContent = common
      ? `${names} meet at [${common.p.join(':')}] in the plane modulo 11. The same syndrome direction admits three different two-symbol corrections.`
      : `${names} meet in pairs at three different points. No single syndrome direction lies on all three lines.`;
  }
  groups.forEach((items,i) => {
    const heading = document.createElement('h4');
    heading.textContent = i ? 'Five with three separate intersections' : 'Ten with a common point';
    const buttons = document.createElement('div');
    list.append(heading,buttons);
    for (const item of items) {
      const choice = document.createElement('button');
      choice.textContent = item.pairs.join(' ');
      choice.onclick = ()=>showMeeting(choice,item);
      buttons.append(choice);
    }
  });
  list.querySelector('button').click();
})();
