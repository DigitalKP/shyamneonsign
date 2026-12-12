(function(){
  var FONTS = [
    // Thin-tube favorites kept from previous set
    { name: 'Dreamy', family: 'Sacramento', fallback: 'cursive', sizeScale: 1.22 },
    { name: 'Flowy', family: 'Allura', fallback: 'cursive', sizeScale: 1.18 },
    { name: 'Romantic', family: 'Parisienne', fallback: 'cursive', sizeScale: 1.12 },
    { name: 'Chic', family: 'Poiret One', fallback: 'sans-serif', sizeScale: 1.05 },
    { name: 'Acoustic', family: 'Shadows Into Light', fallback: 'cursive', sizeScale: 1.08 },
    { name: 'LoFi', family: 'Indie Flower', fallback: 'cursive', sizeScale: 1.06 },
    // Thin neon script collection from client catalogue (excluding Avante, Buttercup, ClassicType)
    { name: 'Alexa', family: 'Alex Brush', fallback: 'cursive', sizeScale: 1.18 },
    { name: 'Barcelona', family: 'La Belle Aurore', fallback: 'cursive', sizeScale: 1.06 },
    { name: 'Bayview', family: 'Reenie Beanie', fallback: 'cursive', sizeScale: 1.26 },
    { name: 'Amsterdam', family: 'Bad Script', fallback: 'cursive', sizeScale: 1.04 },
    { name: 'Florence', family: 'Great Vibes', fallback: 'cursive', sizeScale: 1.18 },
    { name: 'Greenworld', family: 'Marck Script', fallback: 'cursive', sizeScale: 1.1 },
    { name: 'Lazy Sunday', family: 'Homemade Apple', fallback: 'cursive', sizeScale: 0.86 },
    { name: 'NewCursive', family: 'Herr Von Muellerhoff', fallback: 'cursive', sizeScale: 1.28 },
    { name: 'NottingHill', family: 'Mrs Saint Delafield', fallback: 'cursive', sizeScale: 1.32 },
    { name: 'Olivia', family: 'Kristi', fallback: 'cursive', sizeScale: 1.32 },
    { name: 'Vintage', family: 'Tangerine', fallback: 'cursive', sizeScale: 1.32 },
    { name: 'Venetian', family: 'Italianno', fallback: 'cursive', sizeScale: 1.26 },
    { name: 'Weekender', family: 'Caveat', fallback: 'cursive', sizeScale: 1.2 },
    { name: 'Amanda', family: 'Qwigley', fallback: 'cursive', sizeScale: 1.32 },
    { name: 'Austin', family: 'Zeyada', fallback: 'cursive', sizeScale: 1.22 },
    { name: 'Beachfront', family: 'Waiting for the Sunrise', fallback: 'cursive', sizeScale: 1.12 },
    { name: 'Chelsea', family: 'Dawning of a New Day', fallback: 'cursive', sizeScale: 1.22 },
    { name: 'Freehand', family: 'Nothing You Could Do', fallback: 'cursive', sizeScale: 1.04 },
    { name: 'Freespirit', family: 'Covered By Your Grace', fallback: 'cursive', sizeScale: 1.15 },
    { name: 'LoveNote', family: 'Loved by the King', fallback: 'cursive', sizeScale: 1.18 },
    { name: 'Manchester', family: 'Satisfy', fallback: 'cursive', sizeScale: 1.1 },
    { name: 'Neonscript', family: 'Dancing Script', fallback: 'cursive', sizeScale: 1.12 },
    { name: 'Northshore', family: 'Cedarville Cursive', fallback: 'cursive', sizeScale: 1.02 },
    { name: 'Photogenic', family: 'Pinyon Script', fallback: 'cursive', sizeScale: 1.18 },
    { name: 'Royalty', family: 'Monsieur La Doulaise', fallback: 'cursive', sizeScale: 1.28 },
    { name: 'Rocket', family: 'Mr De Haviland', fallback: 'cursive', sizeScale: 1.28 },
    { name: 'Signature', family: 'WindSong', fallback: 'cursive', sizeScale: 1.06 },
    { name: 'Sorrento', family: 'Arizonia', fallback: 'cursive', sizeScale: 1.16 },
    { name: 'WildScript', family: 'Meow Script', fallback: 'cursive', sizeScale: 1.16 }
  ];

  // Legacy preset aliases so all existing product/gallery cards map cleanly to thin neon styles
  var ALIASES = {
    'original': 'Neonscript',
    'pacifico': 'Neonscript',
    'bebas neue': 'Chic',
    'iconic': 'Chic',
    'orbitron': 'Chic',
    'robo': 'Chic'
  };

  // Load all 35 thin Google Fonts asynchronously (split into 3 lightweight non-blocking batches)
  var URLS = [
    'https://fonts.googleapis.com/css2?family=Sacramento&family=Allura&family=Parisienne&family=Poiret+One&family=Shadows+Into+Light&family=Indie+Flower&family=Alex+Brush&family=La+Belle+Aurore&family=Reenie+Beanie&family=Bad+Script&family=Great+Vibes&family=Marck+Script&display=swap',
    'https://fonts.googleapis.com/css2?family=Homemade+Apple&family=Herr+Von+Muellerhoff&family=Mrs+Saint+Delafield&family=Kristi&family=Tangerine&family=Italianno&family=Caveat:wght@400&family=Qwigley&family=Zeyada&family=Waiting+for+the+Sunrise&family=Dawning+of+a+New+Day&family=Nothing+You+Could+Do&display=swap',
    'https://fonts.googleapis.com/css2?family=Covered+By+Your+Grace&family=Loved+by+the+King&family=Satisfy&family=Dancing+Script:wght@400&family=Cedarville+Cursive&family=Pinyon+Script&family=Monsieur+La+Doulaise&family=Mr+De+Haviland&family=WindSong:wght@400&family=Arizonia&family=Meow+Script&display=swap'
  ];

  if (!document.getElementById('sns-fonts-28-css')) {
    var style = document.createElement('style');
    style.id = 'sns-fonts-28-css';
    style.textContent =
      '.font-grid-wrap{margin-top:4px}' +
      '.font-grid-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;font-size:.78rem;color:var(--mu,#a79fbd)}' +
      '.font-active-pill{color:#ffd84d;font-weight:600}' +
      '.font-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;max-height:236px;overflow-y:auto;padding:4px 4px 6px 2px;scrollbar-width:thin;scrollbar-color:rgba(255,45,149,.55) rgba(255,255,255,.06)}' +
      '.font-grid::-webkit-scrollbar{width:6px}' +
      '.font-grid::-webkit-scrollbar-track{background:rgba(255,255,255,.05);border-radius:999px}' +
      '.font-grid::-webkit-scrollbar-thumb{background:rgba(255,45,149,.55);border-radius:999px}' +
      '.font-btn{background:#0d0917;color:#e7def7;border:1px solid var(--ln,#2a2140);border-radius:10px;padding:8px 6px;min-height:46px;cursor:pointer;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.15;font-weight:400;transition:transform .15s,border-color .15s,background .15s,box-shadow .15s;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.font-btn:hover{border-color:#ff2d95;color:#fff;transform:translateY(-1px)}' +
      '.font-btn[aria-pressed="true"]{border-color:#ffd84d;background:rgba(255,183,0,.16);color:#fff;box-shadow:0 0 12px rgba(255,183,0,.32)}' +
      '@media(max-width:980px){.font-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
      '@media(max-width:480px){.font-grid{grid-template-columns:repeat(2,minmax(0,1fr));max-height:240px}.font-btn{padding:10px 6px}}';
    document.head.appendChild(style);

    var fontsLoaded = false;
    function loadAllFonts() {
      if (fontsLoaded) return;
      fontsLoaded = true;
      URLS.forEach(function(href){
        var l = document.createElement('link');
        l.rel = 'stylesheet';
        l.href = href;
        l.media = 'print';
        l.onload = function(){ this.media = 'all'; };
        document.head.appendChild(l);
      });
    }

    // Load 35-font batches non-blocking on first user interaction or post-load idle
    ['pointerdown', 'touchstart', 'keydown', 'scroll', 'mousemove'].forEach(function(ev){
      window.addEventListener(ev, loadAllFonts, { once: true, passive: true });
    });
    if (document.readyState === 'complete') {
      setTimeout(loadAllFonts, 2200);
    } else {
      window.addEventListener('load', function(){ setTimeout(loadAllFonts, 2200); }, { once: true });
    }
  }

  function resolve(key) {
    if (!key) return FONTS[0]; // Dreamy (Sacramento)
    var k = String(key).trim().toLowerCase();
    if (ALIASES[k]) k = ALIASES[k].toLowerCase();
    for (var i = 0; i < FONTS.length; i++) {
      if (FONTS[i].name.toLowerCase() === k || FONTS[i].family.toLowerCase() === k) {
        return FONTS[i];
      }
    }
    return FONTS[0];
  }

  function cssFamily(key) {
    var f = resolve(key);
    return "'" + f.family + "'," + f.fallback;
  }

  function mount(targetId, initialKey, onSelect) {
    var host = document.getElementById(targetId);
    if (!host) return null;
    var active = resolve(initialKey);

    var wrap = document.createElement('div');
    wrap.className = 'font-grid-wrap';

    var head = document.createElement('div');
    head.className = 'font-grid-head';
    head.innerHTML = '<span>35 Thin Neon Fonts — tap to preview live</span><span class="font-active-pill"></span>';
    var badge = head.querySelector('.font-active-pill');

    var grid = document.createElement('div');
    grid.className = 'font-grid';
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', 'Choose from 35 thin neon fonts');

    var buttons = [];
    FONTS.forEach(function(f){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'font-btn';
      b.textContent = f.name;
      b.title = f.name;
      b.dataset.fname = f.name;
      b.style.fontFamily = "'" + f.family + "'," + f.fallback;
      b.style.fontWeight = '400';
      b.style.fontSize = Math.round(16 * f.sizeScale) + 'px';
      b.setAttribute('aria-pressed', f.name === active.name ? 'true' : 'false');
      b.onclick = function(){
        setActive(f.name, true);
      };
      buttons.push(b);
      grid.appendChild(b);
    });

    wrap.appendChild(head);
    wrap.appendChild(grid);
    host.innerHTML = '';
    host.appendChild(wrap);

    function setActive(key, triggerCallback) {
      active = resolve(key);
      badge.textContent = 'Selected: ' + active.name;
      buttons.forEach(function(b){
        var isSel = b.dataset.fname === active.name;
        b.setAttribute('aria-pressed', isSel ? 'true' : 'false');
      });
      if (triggerCallback && typeof onSelect === 'function') {
        onSelect(active);
      }
    }

    setActive(active.name, false);

    return {
      set: function(key){ setActive(key, false); },
      get: function(){ return active; }
    };
  }

  window.SNSFonts = {
    list: FONTS,
    resolve: resolve,
    cssFamily: cssFamily,
    mount: mount
  };
})();
