// Ground arc r1 -> r2 from the visual guide, plate 1. The eight normal
// eigenvalues are from conference-noise-metastability/body.tex, lines 131–135.
(() => {
  const panel = document.querySelector('#clocks-demo');
  if (!panel) return;
  const face = (x,y,i) => `<g transform="translate(${x} ${y})">
    <circle r="29" fill="var(--paper)" stroke="var(--muted)" stroke-width="1"/>
    <path d="M0 -28v4M28 0h-4M0 28v-4M-28 0h4" stroke="var(--muted)"/>
    <g class="hand" fill="${i < 6 ? 'var(--rust)' : 'var(--blue)'}">
      <path d="M-2 2L-1.5 -17H-5L0 -24L5 -17H1.5L2 2Z"/><circle r="3.5"/>
    </g></g>`;
  const bars = Array.from({length:8}, (_,i) => {
    const y = 40+i*20+(i>=3?9:0)+(i>=6?9:0);
    return `<g transform="translate(357 ${y})">
      <path d="M0 0H116" stroke="var(--rule)" stroke-width="8"/>
      <rect y="-4" height="8" fill="${i<3 ? 'var(--rust)' : 'var(--blue)'}"/>
      <text x="128" y="5"></text></g>`;
  });
  panel.innerHTML = `<svg viewBox="0 0 530 220" role="img" aria-label="Ten clock hands and the eight restoring strengths along one arc">
    <text x="4" y="16">Ten phases</text><text x="355" y="16">Restoring strength</text>
    ${Array.from({length:9},(_,i)=> face(36+72*(i%3),58+66*Math.floor(i/3),i)).join('')}
    ${face(269,124,9)}${bars.join('')}</svg>
    <label for="arc">Move along one minimum-energy arc</label>
    <input type="range" id="arc" min="0" max="180" value="90" step="1">
    <div class="stops"><button data-angle="0">Junction A</button><button data-angle="90">Midpoint</button><button data-angle="180">Junction B</button></div>
    <p aria-live="polite"></p>`;
  const slider = panel.querySelector('input');
  const hands = panel.querySelectorAll('.hand');
  const strengths = panel.querySelectorAll('rect');
  function draw() {
    // Subtract the common phase τ so the reference oscillator stays upright.
    const angle = Number(slider.value);
    hands.forEach((hand,i) => hand.setAttribute('transform',
      'rotate(' + (i<3 ? 180-angle : i<6 ? -angle : 0) + ')'));
    const gap = 3*Math.sqrt(1-8/9*Math.sin(angle*Math.PI/180)**2);
    strengths.forEach((bar,i) => {
      const value = i<3 ? 3-gap : i<6 ? 3+gap : 6;
      bar.setAttribute('width', value*116/6);
      bar.nextElementSibling.textContent = value.toFixed(2);
    });
    const end = angle === 0 || angle === 180;
    slider.setAttribute('aria-valuetext', (angle/1.8).toFixed(1)+'% along the arc');
    panel.querySelector('p').textContent = end
      ? 'Five remain. Three restoring strengths have fallen to zero. Noise has more room to move here.'
      : 'All eight directions push back. Move to either end and watch the three rust bars shrink to zero.';
  }
  slider.oninput = draw;
  panel.querySelectorAll('button').forEach(button => button.onclick = () => {
    slider.value = button.dataset.angle;
    draw();
  });
  draw();

  const trace = JSON.parse(document.querySelector('#trajectory').textContent);
  const replay = document.querySelector('#replay');
  replay.innerHTML = `<div class="reference">
    <svg viewBox="0 0 304 220" aria-label="Reference pattern of the nearest valley" role="img">
      ${Array.from({length:9},(_,i)=> face(36+72*(i%3),58+66*Math.floor(i/3),i)).join('')}
      ${face(269,124,9)}</svg>
    <div><strong></strong><br><span></span></div></div>
    <div class="history">
      <svg role="img" aria-label="Nearest valley from 1 to 6 against rescaled time. Long clusters of points are separated by brief transitions."></svg>
      <input type="range" aria-label="Time in the recording" step="1" min="0" max="${trace.length-1}" value="0">
      <div class="transport"><button>Play</button><button>Next switch</button><button>Restart</button>
      <output></output></div></div>`;
  const chart = replay.querySelector('.history svg');
  const scrub = replay.querySelector('input');
  const [play, next, reset] = replay.querySelectorAll('button');
  const refs = replay.querySelectorAll('.hand');
  const steps = [];
  let last = null;
  trace.forEach(([,state,m],i) => {
    if (m > 0.95 && state !== last) {
      steps.push(i);
      last = state;
    }
  });
  let width, cursor, marker, animation;
  const xAt = u => 26 + (width-42)*u/30;
  const yAt = state => 16+(6-state)*29;
  function layout() {
    width = Math.max(200,chart.clientWidth);
    chart.setAttribute('viewBox',`0 0 ${width} 206`);
    const rows = Array.from({length:6},(_,i) =>
      `<text x="2" y="${yAt(i+1)+5}">${i+1}</text>
      <path stroke="var(--rule)" d="M26 ${yAt(i+1)}H${width-16}"/>`);
    const ticks = [];
    for(let u=0;u<=30;u+=width<430?10:5)
      ticks.push(`<text x="${xAt(u)}" y="194" text-anchor="middle">${u}</text>`);
    // Plot the observed dots, without inventing intermediate valley visits.
    const paths = ['', ''];
    for (const [u,state,m] of trace)
      paths[Number(m>0.95)] += `M${xAt(u).toFixed(2)} ${yAt(state)}h0.1`;
    chart.innerHTML = `${rows.join('')}${ticks.join('')}
      <g stroke-linecap="round" stroke-width="4.5">
        <path stroke="var(--muted)" opacity=".55" d="${paths[0]}"/>
        <path stroke="var(--blue)" d="${paths[1]}"/>
      </g>
      <line stroke="var(--rust)" y1="3" y2="172" stroke-width="1.5"/>
      <circle r="6" fill="var(--rust)" stroke="var(--paper)" stroke-width="2"/>`;
    cursor = chart.querySelector('line');
    marker = chart.querySelector('circle');
    show(scrub.valueAsNumber);
  }
  function show(i) {
    scrub.value = i;
    const [u,state,m] = trace[i];
    const pattern = (state<=3?'row ':'column ')+((state-1)%3+1);
    refs.forEach((hand,j) => {
      const reversed = j<9 && (state<=3 ? Math.floor(j/3)===state-1 : j%3===state-4);
      hand.setAttribute('transform', reversed?'rotate(180)':'rotate(0)');
      hand.setAttribute('fill', reversed?'var(--rust)':'var(--blue)');
    });
    for(const key of ['x1','x2']) cursor.setAttribute(key,xAt(u));
    marker.setAttribute('cx',xAt(u));
    marker.setAttribute('cy',yAt(state));
    replay.querySelector('strong').textContent = `Valley ${state} · ${pattern}`;
    replay.querySelector('span').textContent = `${m>0.95?'Overlap':'Outside'} · ${m.toFixed(5)}`;
    replay.querySelector('output').textContent = 'u = '+u.toFixed(2);
    scrub.setAttribute('aria-valuetext',`Time ${u.toFixed(2)}, nearest valley ${state}, overlap ${m}`);
    next.disabled = i>=steps[steps.length-1];
  }
  function stop() {
    cancelAnimationFrame(animation);
    animation = null;
    play.textContent = 'Play';
  }
  play.onclick = () => {
    if (animation != null) return stop();
    if (scrub.valueAsNumber===trace.length-1) show(0);
    const start = performance.now()-scrub.valueAsNumber*20;
    play.textContent = 'Pause';
    function frame(now) {
      const i = Math.max(0,Math.floor((now-start)/20));
      if (i>=trace.length-1) {show(trace.length-1); stop(); return;}
      if (i!==scrub.valueAsNumber) show(i);
      animation = requestAnimationFrame(frame);
    }
    animation = requestAnimationFrame(frame);
  };
  next.onclick = () => {stop(); show(steps.find(i=>i>scrub.valueAsNumber));};
  reset.onclick = () => {stop(); show(0);};
  scrub.oninput = () => {stop(); show(scrub.valueAsNumber);};
  chart.onclick = e => {
    stop();
    const u = (e.clientX-chart.getBoundingClientRect().left-26)/(width-42);
    show(Math.max(0, Math.min(trace.length-1,Math.round(u*trace.length))));
  };
  document.addEventListener('visibilitychange', () => { if(document.hidden) stop(); });
  layout();
  new ResizeObserver(layout).observe(chart);
})();
