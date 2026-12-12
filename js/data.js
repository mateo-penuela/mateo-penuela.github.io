/* All site content lives here, in English and Spanish.
   Rule: only real, existing work is shown as a project. Ideas go in the watchlist. */
window.SITE = {
  links: {
    github: "https://github.com/mateo-penuela",
    linkedin: "https://www.linkedin.com/in/mateo-pe%C3%B1uela",
    email: "mateops2000@gmail.com"
  },

  tape: [
    ["MACHINE LEARNING", "▲", "up"], ["DATA SCIENCE", "▲", "up"], ["DEEP LEARNING", "▲", "up"],
    ["ENERGY", "▲", "up"], ["COMMODITIES", "▲", "up"], ["TIME SERIES", "▲", "up"],
    ["MSc GEMS", "IN PROGRESS", "flat"], ["ENERGY MARKETS", "WATCHING", "new"],
    ["PYTHON", "▲", "up"], ["SCIKIT-LEARN", "▲", "up"], ["PYTORCH", "▲", "up"],
    ["SQL", "▲", "up"], ["LLM TOOLS", "▲", "up"]
  ],

  /* Amazon fire hotspots per year (SINCHI data, thesis Table 9; 2022 = Jan–Nov) */
  hotspots: [[2000,155],[2001,1743],[2002,1966],[2003,6010],[2004,11831],[2005,4548],[2006,3967],[2007,14439],[2008,5801],[2009,5014],[2010,4995],[2011,4818],[2012,4027],[2013,4982],[2014,6068],[2015,3919],[2016,34129],[2017,27777],[2018,46790],[2019,27310],[2020,70857],[2021,43418],[2022,103217]],
  thesisPdf: "docs/Penuela_2022_Chiribiquete_thesis.pdf",

  en: {
    tagline: "Data science for energy and commodity markets.",
    role: "MSc Geo-Energy with Machine Learning & Data Science · Imperial College London",
    cmdHint: "type a command · PROFILE · ENERGY · SPORTS · BUILD · LOG · CONTACT",
    cvLabel: "↓ Download CV (PDF)",
    cmdUnknown: "Unknown command. Try ENERGY, SPORTS or HELP.",
    nav: { profile: "Profile", energy: "Energy desk", sports: "Sports desk", build: "Builds", log: "Log", contact: "Contact" },
    status: { section: "SECTION", market: "LDN", open: "OPEN", closed: "CLOSED" },

    profile: {
      title: "Profile",
      sub: "Who I am, what I work with",
      body: [
        "I'm a Civil Engineer and Geoscientist from Universidad de los Andes, now doing the MSc in Geo-Energy with Machine Learning and Data Science (GEMS) at Imperial College London.",
        "I'm aiming at data science and analytics for energy and commodity markets — turning messy physical and market data into probabilities people can trade on.",
        "In my free time I point machine learning and deep learning at football — which team is actually better, which stats really matter, and whether a model can keep up with the betting odds."
      ],
      stats: [
        ["Based in", "London, UK"],
        ["From", "Bogotá, Colombia"],
        ["Now", "MSc GEMS · Imperial"],
        ["Looking for", "Graduate roles · autumn 2027"]
      ],
      toolsTitle: "Toolkit",
      tools: ["Python", "pandas", "NumPy", "scikit-learn", "PyTorch", "SQL", "Git", "pytest", "Anthropic API", "React", "Node.js"]
    },

    energy: {
      title: "Energy desk",
      sub: "Primary book · energy, risk and data",
      items: [
        {
          tag: "GROUP · IMPERIAL", status: "SHIPPED", name: "flood_tool",
          desc: "Python package that predicts flood risk by postcode across England and links it to annual economic and human impact, with interactive maps. Built by a 9-person team (Team Ure) in one week; presented at the RSM 175 celebration.",
          mine: "My part: co-developed the median house price model (log-linear regression), wired it into the package and presented the poster.",
          kpis: [["Price RMSE", "£195k", "vs £236k baseline"], ["Historic floods F1", "0.688", "KNN, k=7"], ["16k predictions", "0.05 s", "postcode risk"]],
          stack: ["Python", "scikit-learn", "pandas", "folium"],
          link: null, linkNote: "Course repository (private)"
        },
        {
          tag: "TEAM · IMPERIAL ENTERPRISE LAB", status: "JUL 2026", name: "Energy Lens",
          desc: "Decision engine that scores sites for solar and wind using NASA POWER, Open-Meteo and OpenStreetMap data, plus a project-management chat agent powered by Claude. Global Challenge Lab 2026.",
          mine: null, kpis: [], stack: ["Python", "APIs", "Anthropic API"], link: null, linkNote: null
        },
        {
          tag: "PERSONAL", status: "COMING SOON", soon: "Coming soon", name: "Algorithmic trading research",
          desc: "Early-stage strategies and backtests in Python — my sandbox for learning how markets behave and how easy it is to fool yourself with a backtest.",
          mine: null, kpis: [], stack: ["Python", "pandas"], link: null, linkNote: "Private for now"
        }
      ],
      watchTitle: "Watchlist — ideas, not projects yet",
      watch: [
        "How AI and data-centre electricity demand moves UK and European power prices.",
        "Flexible data-centre load and what it means for gas demand."
      ]
    },

    sports: {
      title: "Sports desk",
      sub: "Alternative book · same maths, different market",
      lead: "Football through data: which team is actually better than its results, which stats really matter — and the hardest test, whether a model can match the betting odds. Odds are a market that turns information into prices: the same question an energy desk asks, on a different pitch.",
      item: {
        tag: "PERSONAL", status: "STEP 1 / 12", name: "football-match-predictor",
        desc: "Probabilistic forecasts of match outcomes (home / draw / away and goals), benchmarked against the betting market. Built step by step and documented in public.",
        kpis: [["Home wins · last season", "42.6%", "Premier League"], ["Home wins · this season", "38.8%", "so far"], ["Done", "Step 1", "data exploration"]],
        note: "Why it matters: a 'home team always wins' baseline already looks decent on accuracy — so the model has to beat it on calibrated probabilities, not just hit rate.",
        roadmapTitle: "Roadmap",
        roadmap: [
          [true, "Explore Premier League data"],
          [false, "Goal distributions vs. Poisson"],
          [false, "Odds → implied probabilities (remove the margin)"],
          [false, "Baseline + Brier score and log loss"],
          [false, "Poisson model from attack/defence strengths"],
          [false, "Walk-forward backtest vs. market (time split, no leakage)"]
        ],
        link: "https://github.com/mateo-penuela/football-match-predictor"
      },
      watchTitle: "Watchlist — ideas, not projects yet",
      watch: ["Is Como 1907 winning more than a model would expect? (train on several Serie A seasons, apply to Como)"]
    },

    build: {
      title: "Builds",
      sub: "Other things I've made",
      feature: {
        tag: "BSc THESIS · UNIANDES 2022", status: "PUBLISHED", name: "Chiribiquete — six years of Amazon forest from space",
        desc: "Multi-temporal analysis of the northern side of Colombia's largest protected area, Serranía de Chiribiquete National Park. Classified Landsat 8 scenes from 2016, 2020 and 2022 into land-cover classes and cross-checked them against SINCHI fire-hotspot and burn-scar records.",
        mine: "Takeaway: the park itself held up, but fire activity around it exploded after 2016. I also documented where the method breaks — clouds and overlapping scenes bias the classification.",
        kpis: [["Area analysed", "1.08M ha", "≈ ¼ of the park"], ["Deforested share", "< 3%", "2.87% → 2.29% → 1.97%"], ["Amazon hotspots", "×3", "34k (2016) → 103k (2022)"]],
        chartTitle: "Fire hotspots in the Colombian Amazon, per year",
        chartNote: "Only 38 of them fell inside the park, 2014–2022. 2022 = Jan–Nov. Source: SINCHI.",
        stack: ["Landsat 8", "ArcGIS Pro", "Maximum likelihood classification", "Time series"],
        linkLabel: "Read the thesis (PDF, Spanish)"
      },
      items: [
      ],
      privateNote: "Private for now"
    },

    log: {
      title: "Log",
      sub: "Experience and recent highlights",
      expTitle: "Experience",
      exp: [
        ["Sep 2026 – Sep 2027", "MSc Geo-Energy with ML & Data Science", "Imperial College London · Imperial–Colfuturo scholarship"],
        ["Apr – Aug 2026", "Customer Success Engineer", "Quorum Software · oil & gas software · built AI workflows that cut process time by up to 80%"],
        ["Dec 2024 – Apr 2026", "Technical Support Engineer", "Esri Colombia · promoted to the Enterprise Team, Dec 2025"],
        ["Apr – Aug 2024", "Assistant Project Manager", "GTC Ingeniería · cost structuring and feasibility for a U.S. real-estate development"],
        ["Oct 2024 –", "Vice-president (since Mar 2026), Geosciences chapter board", "Uniandinos (alumni association)"],
        ["2018 – 2024", "BSc Civil Engineering + BSc Geosciences", "Universidad de los Andes · thesis: remote sensing of deforestation in Chiribiquete (2022)"]
      ],
      hlTitle: "Highlights",
      hl: [
        ["27 Nov 2026", "Presented the flood_tool poster at RSM 175 — 175 years of the Royal School of Mines."],
        ["25–26 Nov 2026", "G-CON London (GESGB): Fuelling the Future — geoscience and energy innovation."],
        ["Oct 2026", "Imperial Engineering & Technology Careers Fair — conversations with energy, commodities and sports-data firms."]
      ]
    },

    contact: {
      title: "Contact",
      sub: "Open a line",
      body: "Open to conversations about energy and commodity analytics, trading, and sports data. The fastest way to reach me is email or LinkedIn.",
      loc: "London, UK"
    }
  },

  es: {
    tagline: "Ciencia de datos para mercados de energía y commodities.",
    role: "MSc Geo-Energy with Machine Learning & Data Science · Imperial College London",
    cvLabel: "↓ Descargar CV (PDF)",
    cmdHint: "escribe un comando · PROFILE · ENERGY · SPORTS · BUILD · LOG · CONTACT",
    cmdUnknown: "Comando desconocido. Prueba ENERGY, SPORTS o HELP.",
    nav: { profile: "Perfil", energy: "Mesa de energía", sports: "Mesa de deportes", build: "Proyectos", log: "Bitácora", contact: "Contacto" },
    status: { section: "SECCIÓN", market: "LDN", open: "ABIERTO", closed: "CERRADO" },

    profile: {
      title: "Perfil",
      sub: "Quién soy y con qué trabajo",
      body: [
        "Soy ingeniero civil y geocientífico de la Universidad de los Andes, y ahora hago la maestría en Geo-Energy with Machine Learning and Data Science (GEMS) en Imperial College London.",
        "Busco trabajar en ciencia de datos y analítica para mercados de energía y commodities: convertir datos físicos y de mercado en probabilidades con las que se pueda operar.",
        "En mis ratos libres aplico machine learning y deep learning al fútbol: qué equipo es realmente mejor, qué estadísticas importan de verdad y si un modelo puede competir con las cuotas de apuestas."
      ],
      stats: [
        ["Vivo en", "Londres, Reino Unido"],
        ["De", "Bogotá, Colombia"],
        ["Ahora", "MSc GEMS · Imperial"],
        ["Busco", "Roles de graduate · otoño 2027"]
      ],
      toolsTitle: "Herramientas",
      tools: ["Python", "pandas", "NumPy", "scikit-learn", "PyTorch", "SQL", "Git", "pytest", "Anthropic API", "React", "Node.js"]
    },

    energy: {
      title: "Mesa de energía",
      sub: "Libro principal · energía, riesgo y datos",
      items: [
        {
          tag: "GRUPO · IMPERIAL", status: "ENTREGADO", name: "flood_tool",
          desc: "Paquete de Python que predice el riesgo de inundación por código postal en Inglaterra y lo conecta con el impacto económico y humano anual, con mapas interactivos. Lo construimos 9 personas (Team Ure) en una semana y lo presentamos en la celebración RSM 175.",
          mine: "Mi parte: co-desarrollé el modelo de precio mediano de vivienda (regresión log-lineal), lo integré al paquete y presenté el póster.",
          kpis: [["RMSE de precio", "£195k", "vs £236k del baseline"], ["F1 inundaciones históricas", "0.688", "KNN, k=7"], ["16 mil predicciones", "0.05 s", "riesgo por código postal"]],
          stack: ["Python", "scikit-learn", "pandas", "folium"],
          link: null, linkNote: "Repositorio del curso (privado)"
        },
        {
          tag: "EQUIPO · IMPERIAL ENTERPRISE LAB", status: "JUL 2026", name: "Energy Lens",
          desc: "Motor de decisión que califica sitios para energía solar y eólica con datos de NASA POWER, Open-Meteo y OpenStreetMap, más un agente de chat para gestión del proyecto hecho con Claude. Global Challenge Lab 2026.",
          mine: null, kpis: [], stack: ["Python", "APIs", "Anthropic API"], link: null, linkNote: null
        },
        {
          tag: "PERSONAL", status: "PRÓXIMAMENTE", soon: "Próximamente", name: "Investigación de trading algorítmico",
          desc: "Estrategias y backtests en Python, en etapa inicial: mi espacio para aprender cómo se comportan los mercados y lo fácil que es engañarse con un backtest.",
          mine: null, kpis: [], stack: ["Python", "pandas"], link: null, linkNote: "Privado por ahora"
        }
      ],
      watchTitle: "En observación — ideas, todavía no son proyectos",
      watch: [
        "Cómo la demanda eléctrica de la IA y los centros de datos mueve los precios de la electricidad en el Reino Unido y Europa.",
        "La carga flexible de los centros de datos y lo que significa para la demanda de gas."
      ]
    },

    sports: {
      title: "Mesa de deportes",
      sub: "Libro alternativo · las mismas matemáticas, otro mercado",
      lead: "El fútbol visto con datos: qué equipo es realmente mejor de lo que dicen sus resultados, qué estadísticas importan de verdad y, la prueba más difícil, si un modelo puede igualar a las cuotas de apuestas. Las cuotas son un mercado que convierte información en precios: la misma pregunta que se hace una mesa de energía, en otra cancha.",
      item: {
        tag: "PERSONAL", status: "PASO 1 / 12", name: "football-match-predictor",
        desc: "Pronósticos probabilísticos de partidos (local / empate / visita y goles), comparados contra el mercado de apuestas. Lo construyo paso a paso y lo documento en público.",
        kpis: [["Victorias local · temporada pasada", "42.6%", "Premier League"], ["Victorias local · esta temporada", "38.8%", "hasta ahora"], ["Hecho", "Paso 1", "exploración de datos"]],
        note: "Por qué importa: un baseline de 'siempre gana el local' ya se ve decente en accuracy, así que el modelo tiene que ganarle en probabilidades bien calibradas, no solo en aciertos.",
        roadmapTitle: "Hoja de ruta",
        roadmap: [
          [true, "Explorar datos de la Premier League"],
          [false, "Distribución de goles vs. Poisson"],
          [false, "Cuotas → probabilidades implícitas (quitar el margen)"],
          [false, "Baseline + Brier score y log loss"],
          [false, "Modelo de Poisson con fuerza de ataque y defensa"],
          [false, "Backtest walk-forward vs. mercado (split por fecha, sin leakage)"]
        ],
        link: "https://github.com/mateo-penuela/football-match-predictor"
      },
      watchTitle: "En observación — ideas, todavía no son proyectos",
      watch: ["¿El Como 1907 está ganando más de lo que un modelo esperaría? (entrenar con varias temporadas de la Serie A y aplicarlo al Como)"]
    },

    build: {
      title: "Proyectos",
      sub: "Otras cosas que he construido",
      feature: {
        tag: "TESIS DE PREGRADO · UNIANDES 2022", status: "PUBLICADA", name: "Chiribiquete — seis años de bosque amazónico desde el espacio",
        desc: "Análisis multitemporal del costado norte del Parque Nacional Natural Serranía de Chiribiquete, el área protegida más grande de Colombia. Clasifiqué imágenes Landsat 8 de 2016, 2020 y 2022 por tipo de cobertura y las crucé con los registros de puntos de calor y cicatrices de quema del SINCHI.",
        mine: "Conclusión: el parque se mantuvo, pero la actividad de fuego a su alrededor se disparó después de 2016. También documenté dónde falla el método: las nubes y el traslape de imágenes sesgan la clasificación.",
        kpis: [["Área analizada", "1,08M ha", "≈ ¼ del parque"], ["Área deforestada", "< 3%", "2,87% → 2,29% → 1,97%"], ["Puntos de calor Amazonía", "×3", "34 mil (2016) → 103 mil (2022)"]],
        chartTitle: "Puntos de calor en la Amazonía colombiana, por año",
        chartNote: "Solo 38 cayeron dentro del parque entre 2014 y 2022. 2022 = ene–nov. Fuente: SINCHI.",
        stack: ["Landsat 8", "ArcGIS Pro", "Clasificación de máxima verosimilitud", "Series de tiempo"],
        linkLabel: "Leer la tesis (PDF)"
      },
      items: [
      ],
      privateNote: "Privado por ahora"
    },

    log: {
      title: "Bitácora",
      sub: "Experiencia y momentos recientes",
      expTitle: "Experiencia",
      exp: [
        ["sep 2026 – sep 2027", "MSc Geo-Energy with ML & Data Science", "Imperial College London · beca Imperial–Colfuturo"],
        ["abr – ago 2026", "Customer Success Engineer", "Quorum Software · software de oil & gas · flujos con IA que redujeron hasta 80% el tiempo de procesos"],
        ["dic 2024 – abr 2026", "Technical Support Engineer", "Esri Colombia · ascendido al Enterprise Team, dic 2025"],
        ["abr – ago 2024", "Asistente de gerencia de proyecto", "GTC Ingeniería · estructura de costos y factibilidad de un proyecto inmobiliario en EE. UU."],
        ["oct 2024 –", "Vicepresidente (desde mar 2026), junta del capítulo de Geociencias", "Uniandinos (asociación de egresados)"],
        ["2018 – 2024", "Ingeniería Civil + Geociencias", "Universidad de los Andes · tesis: percepción remota de la deforestación en Chiribiquete (2022)"]
      ],
      hlTitle: "Momentos",
      hl: [
        ["27 nov 2026", "Presenté el póster de flood_tool en RSM 175, los 175 años de la Royal School of Mines."],
        ["25–26 nov 2026", "G-CON London (GESGB): Fuelling the Future — innovación en geociencias y energía."],
        ["oct 2026", "Feria de carreras de Ingeniería y Tecnología de Imperial: conversaciones con firmas de energía, commodities y datos deportivos."]
      ]
    },

    contact: {
      title: "Contacto",
      sub: "Abre una línea",
      body: "Abierto a conversar sobre analítica de energía y commodities, trading y datos deportivos. La forma más rápida de contactarme es por correo o LinkedIn.",
      loc: "Londres, Reino Unido"
    }
  }
};
