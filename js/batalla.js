// Selected foot positions on a nominal 105 x 68 m pitch. Frames at 30 fps.
// Columns: frame, then x/y for Batalla, Moreno, Olivera, Mafla.
// Manually linked tracks and interpolated occlusions. No broadcast images.
(() => {
  const tracks = [
    [330,76.1,25.6,85.8,28,86.7,21.5,83,36.6],
    [335,76.8,24.9,86.2,27.4,87.4,21.6,83.8,36],
    [340,77.3,24.8,86,28.9,88,21.6,84.5,35.6],
    [345,78,24.9,87.1,27.5,89.2,20.2,85.3,36],
    [350,78.9,24,87.5,27.1,89.5,20.3,85.9,35.4],
    [355,79,24.4,87.3,27.5,89,21.6,86.1,35.7],
    [360,78.6,25,86.7,28.4,88.1,22.8,85.5,36.8],
    [365,79.1,24.5,86.6,28.6,88.3,22.1,85.9,36.7],
    [370,79.6,23.8,87,28.4,87.7,23.2,86,36.7],
    [375,79.8,23.5,87.2,28,87.4,22.5,85.9,36.6],
    [380,80,23,87,28.6,86.8,21.8,85.8,36.7],
    [385,80.3,22.9,86.8,29.5,86.5,20.9,85.9,36.9],
    [390,81,22.2,87.4,28.5,85.3,22.4,86.2,36.8],
    [395,81.4,21.7,87.1,29.6,84.8,22.1,86.5,36.7],
    [400,81.7,21.5,87.2,29.5,84.4,21.9,86.7,36.6],
    [405,81.9,21.6,87.3,29.4,84.4,21.4,86.8,36.6],
    [410,82,22.8,87.6,29.3,84.4,21.9,86.9,36.5],
    [415,82.7,22.4,87.4,29.3,84.3,22.7,86.9,36.5],
    [420,83.6,21.7,86.9,29.2,84.5,23.1,86.8,36.5],
    [425,84.5,22,86.6,29.1,84.8,23.4,86.7,36.6],
    [430,85.5,22.3,86.4,28.4,85.3,23.9,86.6,36.5],
    [435,86.1,22.6,85.9,29.6,85.6,24.8,86.5,36.5],
    [440,86.8,22.8,85,30.4,86.1,25,86.5,36.5],
    [445,87.1,23.3,84.6,30.2,86.1,26.9,86.4,36.4],
    [450,87.4,23.7,84.5,29.9,87.1,25.2,86.4,36.4],
    [455,87.4,24.2,84.4,30.1,87.3,25.9,86.4,36.3],
    [460,87.5,24.1,84.4,29.7,87.6,26.5,86.3,36.3],
    [465,87,25.5,84.4,29.9,87.6,26.6,86.1,36.2],
    [470,86.6,25.7,84.4,29.9,87.5,26.6,86,36.1],
    [475,86.2,26.2,84.4,29.9,87.3,27,85.7,36.2],
    [480,86,26.4,84.5,29.9,87,27.9,85.7,36.2],
    [485,86.1,25.6,84.7,30,87.4,27.2,85.8,36.1],
    [490,85.7,25.7,84.8,29.8,87.4,27.2,85.8,35.9],
    [495,85.2,26,84.5,29.7,87.4,27.1,85.9,35.8],
    [500,85,26.4,84.3,29.6,87.3,27.1,86,35.8],
    [505,84.7,26.8,84.5,28.7,87.1,26.8,86,35.8],
    [510,84.4,27.1,84.3,28.4,86.7,26.8,86,36],
    [515,84.1,27.3,84.4,27.7,86.6,26.8,86.1,35.9],
    [520,84,27.4,84.2,27.9,86.7,26.4,86.3,36.1],
    [525,83.8,27.2,84.2,28,86.8,25.8,86.6,35.6],
    [530,83.7,27.1,84.4,28.1,86.7,25.9,86.9,35.3],
    [535,83.4,26.9,84.5,28,86.7,25.5,86.8,35],
    [540,82.9,26.6,84.5,27.9,86.7,25.3,86.9,34.6],
    [545,82.3,26.6,84.2,28.3,86.5,24.9,86.7,34.6],
    [550,81.7,26.8,84,28.4,86.1,25,86.4,34.5],
    [555,81.8,26.8,83.9,28.7,85.9,24.9,86.1,34.5],
    [560,82.2,26.5,83.8,28.9,85.9,25.2,86.1,34.3],
    [565,83.4,26.7,84.3,28.8,86.3,25.1,86.7,33.9],
    [570,84.5,26.9,85,28.7,86.9,25,87.3,33.4],
    [575,85.8,27.1,85.9,28.6,87.6,25.2,88,33],
    [580,86.4,27.6,86.2,28.4,87.8,25.4,88.2,32.8],
    [585,87.3,27.4,86.5,28,87.7,25.9,88.5,32.6],
    [590,88.7,26.7,87.1,27.6,88.2,25.9,89.1,32.4],
    [595,89.4,27.5,87.2,27.6,88.7,26,89.7,32.5],
    [600,90.6,27.2,87.2,27.8,88.8,26.3,90.2,31.8],
    [605,91.7,27.6,87.4,28,89.4,26.2,90.9,31.8],
    [610,93,27.7,87.6,28.2,89.7,26.5,91.7,31.7],
    [615,95.1,25.9,87.7,28.2,90.1,26.5,92.7,31],
    [620,96.3,26,87.9,28.3,90.4,26.6,93.6,30.8],
    [625,97.3,26.5,87.9,28.4,90.5,26.7,94.5,31.1],
    [628,98,26.6,88.1,28.6,90.8,26.8,95.2,31.1]
  ];
  const stops = [330,525,575,628];
  const copy = {
    en: {
      title: "How did Batalla get a free header?",
      intro: "I support Santa Fe. After watching us concede in the first leg of the Colombian league final, I tracked the run that split our centre-backs.",
      phases: ["Space", "Recovery", "Pass", "Header"],
      notes: ["Batalla finds space between the lines. Moreno is about ten metres away.", "Moreno closes the gap. The space Batalla had earlier is gone.", "As Charrupí delivers the pass, Batalla accelerates between the centre-backs.", "Batalla gets beyond Olivera. Mafla is closer, but has to cover from the side."],
      gap: "Gap to", time: "Clip time", play: "Play", pause: "Pause", replay: "Replay", field: "Estimated positions of Batalla and three Santa Fe defenders",
      more: "Method and limitations",
      method: "I used YOLO11m and ByteTrack to follow players in 23.7 seconds of Win Sports footage. I grouped shirt colours with K-Means, checked identities manually and mapped foot positions onto a 105 × 68 m pitch using field markings. I built the analysis with AI assistance.",
      limits: "This view shows four players from 11 s to the header at 20.9 s. Camera perspective, occlusions and interpolation affect the estimates. The line switches from Moreno to Olivera as Batalla breaks through. It measures the distance to the named defender. It cannot tell us who was assigned to mark Batalla.",
      source: "Replay code and coordinates", estimate: "Estimated distances", speed:"Half speed"
    },
    es: {
      title: "¿Cómo terminó Batalla cabeceando solo?",
      intro: "Soy hincha de Santa Fe. Después del gol en la ida de la final, seguí la carrera de Batalla para entender en qué momento se nos escapó entre los centrales.",
      phases: ["Espacio", "Cierre", "Pase", "Cabezazo"],
      notes: ["Batalla encuentra espacio entre líneas. Moreno está a unos diez metros.", "Moreno vuelve a estar cerca. Batalla ya perdió la ventaja inicial.", "Cuando Charrupí suelta el pase, Batalla acelera entre los centrales.", "Batalla le gana la espalda a Olivera. Mafla está más cerca, pero llega de costado."],
      gap: "Distancia a", time: "Tiempo del clip", play: "Reproducir", pause: "Pausa", replay: "Repetir", field: "Posiciones estimadas de Batalla y tres defensores de Santa Fe",
      more: "Método y limitaciones",
      method: "Usé YOLO11m y ByteTrack para seguir a los jugadores en 23,7 segundos de video de Win Sports. Agrupé camisetas por color con K-Means, revisé las identidades a mano y usé las líneas de la cancha para proyectar los pies sobre un campo de 105 × 68 m. Desarrollé el análisis con ayuda de IA.",
      limits: "El mapa muestra a cuatro jugadores desde el segundo 11 hasta el cabezazo a los 20,9 s. La perspectiva, las oclusiones y la interpolación afectan las estimaciones. La línea pasa de Moreno a Olivera durante la diagonal. Mide la distancia al defensor indicado. La jugada por sí sola no revela quién tenía la orden de marcar a Batalla.",
      source: "Código de la repetición y coordenadas", estimate: "Distancias estimadas", speed:"Cámara lenta"
    }
  };
  class BatallaReplay extends HTMLElement {
    disconnectedCallback() { cancelAnimationFrame(this.tick); }
    connectedCallback() {
      const s = copy[this.lang] || copy.en;
      const root = this.shadowRoot || this.attachShadow({mode:"open"});
      root.innerHTML = `<style>
        :host{display:block;margin:0 0 24px;container-type:inline-size}
        article{background:#0b0e13;border:1px solid var(--line-2);border-top:2px solid var(--amber);padding:clamp(12px,2.5cqw,22px)}
        header,.controls,.stat,button,summary,a,footer{font:12px/1.6 var(--mono)}
        header,footer,.controls{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
        header,summary,.stat strong{color:var(--amber)}footer,header span,.stat{color:#abb8c7}
        h3{font:600 clamp(28px,4cqw,40px)/1.1 var(--display);margin:12px 0 8px}
        p{margin:0 0 14px;max-width:74ch}
        .grid{display:grid;grid-template-columns:1.65fr 1fr;gap:20px;align-items:center}
        svg{width:100%;display:block;background:#0c2425}
        .controls{flex-wrap:nowrap;margin-top:8px}
        input{accent-color:var(--amber);min-width:0;flex:1;width:50px}
        button{background:transparent;color:var(--text);border:1px solid #40505e;cursor:pointer;padding:7px 9px}
        button:hover,button[aria-pressed=true]{color:var(--amber);border-color:var(--amber);background:#271e0e}
        .stops{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:10px 0}
        .stat strong{display:block;font:800 36px var(--display)}
        .note{min-height:4.6em;margin-bottom:0}
        summary{cursor:pointer;padding:12px 0}a{color:var(--blue)}
        footer{border-top:1px solid var(--line-2);padding-top:10px;font-size:11px}
        @container(max-width:710px){.grid{grid-template-columns:1fr;gap:12px}.stat{display:flex;align-items:center;justify-content:space-between}.stat strong{font-size:28px}.note{min-height:0}}
        </style>
        <article>
          <header>SANTA FE / BUCARAMANGA <span>COMPUTER VISION · 01</span></header>
          <h3>${s.title}</h3><p>${s.intro}</p>
          <div class="grid"><div>
            <svg viewBox="0 0 720 562" role="img" aria-label="${s.field}">
              <path d="M670 0V562 M340 562V22H670 M560 562V242H670 M340 279A183 183 0 0 0 340 571 M670 352H703V498H670" stroke="#567b76" fill="none" stroke-width="3"/>
              <circle cx="450" cy="425" r="4" fill="#739995"/>
              <polyline fill="none" stroke="#ffcd4f" stroke-width="4" opacity=".6"/>
              <line stroke="white" stroke-width="3" stroke-dasharray="7 5"/>
              <g></g>
            </svg>
            <div class="controls"><button class="play"></button><input type="range" min="330" max="628" value="575" aria-label="${s.time}"><span class="time"></span></div>
          </div><div>
            <div class="stat"><span></span><strong></strong></div>
            <div class="stops">${s.phases.map(x=>`<button>${x}</button>`).join("")}</div>
            <p class="note" aria-live="polite"></p>
          </div></div>
          <details><summary>${s.more}</summary><p>${s.method}</p><p>${s.limits}</p>
          <a href="https://github.com/mateo-penuela/mateo-penuela.github.io/blob/main/js/batalla.js">${s.source}</a></details>
          <footer><span>Python · OpenCV · YOLO11m · ByteTrack</span><span>${s.speed} ×0.5 · ${s.estimate}</span></footer>
        </article>`;
      const $ = x => root.querySelector(x);
      const slider = $("input"), play = $(".play"), buttons = [...root.querySelectorAll(".stops button")];
      const names = ["Batalla","Moreno","Olivera","Mafla"];
      const xy = (row,k) => [20*(row[1+2*k]-71.5),20*(row[2+2*k]-12.75)];
      let running = false, phase = -1;
      function draw(frame) {
        slider.value = frame;
        const next = tracks.findIndex(x => x[0]>=frame);
        const b = tracks[next], a = tracks[Math.max(0,next-1)];
        const row = a.map((x,i)=>x+(b[i]-x)*(frame-a[0])/(b[0]-a[0]||1));
        const pts = names.map((_,k)=>xy(row,k));
        const [x,y] = pts[0], k = frame<590 ? 1 : 2, [u,v] = pts[k];
        $("polyline").setAttribute("points",tracks.slice(Math.max(0,next-15),next).map(t=>xy(t,0)).concat([[x,y]]).join(" "));
        Object.entries({x1:x,y1:y,x2:u,y2:v}).forEach(([attr,n])=>$("line").setAttribute(attr,n));
        $("g").innerHTML = [3,2,1,0].map(i=>{
          const [px,py]=pts[i], color=i?"#ff6f76":"#ffcf43";
          const dx=[x>u+56?50:-88,-85,90,60][i], dy=[-52,60,-93,45][i];
          const tx=Math.max(60,Math.min(655,px+dx)),ty=py+dy;
          return `<path d="M${px} ${py}L${tx} ${ty}" stroke="${color}" stroke-width="2"/>
           <circle cx="${px}" cy="${py}" r="10" fill="${color}" stroke="#061418" stroke-width="3"/>
           <text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle" fill="${color}" stroke="#0c2425" stroke-width="6" paint-order="stroke" font-family="Arial" font-weight="bold" font-size="25">${names[i]}</text>`;
        }).join("");
        $(".stat span").textContent=s.gap+" "+names[k];
        $("strong").textContent="≈ "+Math.round(Math.hypot(x-u,y-v)/20)+" m";
        $(".time").textContent=(frame/30).toLocaleString(s===copy.es?"es-CO":"en-GB",{minimumFractionDigits:1,maximumFractionDigits:1})+" s";
        slider.setAttribute("aria-valuetext",$(".time").textContent);
        play.textContent=running?s.pause:frame===628?s.replay:s.play;
        const stage=stops.filter(t=>frame>=t).length-1;
        if(stage!==phase){
          phase=stage;
          buttons.forEach((el,i)=>el.setAttribute("aria-pressed",String(i===phase)));
          $(".note").textContent=s.notes[phase];
        }
      }
      const seek=frame=>{cancelAnimationFrame(this.tick);running=false;draw(frame)};
      slider.oninput=()=>seek(+slider.value);
      root.onkeydown=e=>e.stopPropagation();
      buttons.forEach((el,i)=>el.onclick=()=>seek(stops[i]));
      play.onclick=()=>{
        if(running)return seek(+slider.value);
        const start=performance.now(),from=+slider.value===628?330:+slider.value;
        running=true;
        const step=()=>{
          const f=from+Math.floor((performance.now()-start)*.015);
          if(f>=628)return seek(628);
          if(f!==+slider.value || play.textContent!==s.pause)draw(f);this.tick=requestAnimationFrame(step);
        };
        step();
      };
      draw(600);
    }
  }
  customElements.define("batalla-replay",BatallaReplay);
})();
