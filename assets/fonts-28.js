(function(){
  var FONTS = [
    { name: 'Passionate', family: 'Great Vibes', fallback: 'cursive', sizeScale: 1.12 },
    { name: 'Dreamy', family: 'Sacramento', fallback: 'cursive', sizeScale: 1.15 },
    { name: 'Flowy', family: 'Allura', fallback: 'cursive', sizeScale: 1.14 },
    { name: 'Original', family: 'Pacifico', fallback: 'cursive', sizeScale: 1 },
    { name: 'Classic', family: 'Playfair Display', fallback: 'serif', sizeScale: 0.96 },
    { name: 'Boujee', family: 'Cinzel', fallback: 'serif', sizeScale: 0.92 },
    { name: 'Funky', family: 'Bungee', fallback: 'sans-serif', sizeScale: 0.86 },
    { name: 'Chic', family: 'Poiret One', fallback: 'sans-serif', sizeScale: 1.04 },
    { name: 'Delight', family: 'Dancing Script', fallback: 'cursive', sizeScale: 1.08 },
    { name: 'Classy', family: 'Alex Brush', fallback: 'cursive', sizeScale: 1.14 },
    { name: 'Romantic', family: 'Parisienne', fallback: 'cursive', sizeScale: 1.08 },
    { name: 'Robo', family: 'Orbitron', fallback: 'sans-serif', sizeScale: 0.88 },
    { name: 'Charming', family: 'Satisfy', fallback: 'cursive', sizeScale: 1.06 },
    { name: 'Quirky', family: 'Amatic SC', fallback: 'cursive', sizeScale: 1.2 },
    { name: 'Stylish', family: 'Lobster', fallback: 'cursive', sizeScale: 1 },
    { name: 'Sassy', family: 'Caveat', fallback: 'cursive', sizeScale: 1.15 },
    { name: 'Glam', family: 'Yellowtail', fallback: 'cursive', sizeScale: 1.08 },
    { name: 'Maya-sans', family: 'Montserrat', fallback: 'sans-serif', sizeScale: 0.92 },
    { name: 'Chemistry', family: 'Righteous', fallback: 'sans-serif', sizeScale: 0.95 },
    { name: 'Acoustic', family: 'Shadows Into Light', fallback: 'cursive', sizeScale: 1.06 },
    { name: 'Sparky', family: 'Bangers', fallback: 'cursive', sizeScale: 1.08 },
    { name: 'Vibey', family: 'Kaushan Script', fallback: 'cursive', sizeScale: 1 },
    { name: 'LoFi', family: 'Indie Flower', fallback: 'cursive', sizeScale: 1.04 },
    { name: 'Dope', family: 'Permanent Marker', fallback: 'cursive', sizeScale: 0.92 },
    { name: 'Bossy', family: 'Oswald', fallback: 'sans-serif', sizeScale: 0.98 },
    { name: 'ICONIC', family: 'Bebas Neue', fallback: 'sans-serif', sizeScale: 1.12 },
    { name: 'Jolly', family: 'Fredoka', fallback: 'sans-serif', sizeScale: 0.96 },
    { name: 'MODERN', family: 'Rajdhani', fallback: 'sans-serif', sizeScale: 1.02 }
  ];

  // Load all 28 Google Fonts asynchronously (non-render-blocking)
  var URLS = [
    'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Sacramento&family=Allura&family=Pacifico&family=Playfair+Display:wght@600&family=Cinzel:wght@600&family=Bungee&family=Poiret+One&family=Dancing+Script:wght@700&family=Alex+Brush&family=Parisienne&family=Orbitron:wght@700&family=Satisfy&family=Amatic+SC:wght@700&display=swap',
    'https://fonts.googleapis.com/css2?family=Lobster&family=Caveat:wght@700&family=Yellowtail&family=Montserrat:wght@600&family=Righteous&family=Shadows+Into+Light&family=Bangers&family=Kaushan+Script&family=Indie+Flower&family=Permanent+Marker&family=Oswald:wght@600&family=Bebas+Neue&family=Fredoka:wght@600&family=Rajdhani:wght@600&display=swap'
  ];

  if (!document.getElementById('sns-fonts-28-css')) {
    var style = document.createElement('style');
    style.id = 'sns-fonts-28-css';
    style.textContent =
      '.font-grid-wrap{margin-top:4px}' +
      '.font-grid-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;font-size:.78rem;color:var(--mu,#a79fbd)}' +
      '.font-active-pill{color:#ffd84d;font-weight:600}' +
      '.font-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;max-height:216px;overflow-y:auto;padding:4px 4px 6px 2px;scrollbar-width:thin;scrollbar-color:rgba(255,45,149,.55) rgba(255,255,255,.06)}' +
      '.font-grid::-webkit-scrollbar{width:6px}' +
      '.font-grid::-webkit-scrollbar-track{background:rgba(255,255,255,.05);border-radius:999px}' +
      '.font-grid::-webkit-scrollbar-thumb{background:rgba(255,45,149,.55);border-radius:999px}' +
      '.font-btn{background:#0d0917;color:#e7def7;border:1px solid var(--ln,#2a2140);border-radius:10px;padding:9px 6px;min-height:44px;cursor:pointer;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.15;font-size:.98rem;transition:transform .15s,border-color .15s,background .15s,box-shadow .15s;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.font-btn:hover{border-color:#ff2d95;color:#fff;transform:translateY(-1px)}' +
      '.font-btn[aria-pressed="true"]{border-color:#ffd84d;background:rgba(255,183,0,.16);color:#fff;box-shadow:0 0 12px rgba(255,183,0,.32)}' +
      '@media(max-width:980px){.font-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
      '@media(max-width:480px){.font-grid{grid-template-columns:repeat(2,minmax(0,1fr));max-height:224px}.font-btn{font-size:.94rem;padding:10px 6px}}';
    document.head.appendChild(style);

    URLS.forEach(function(href){
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = href;
      l.media = 'print';
      l.onload = function(){ this.media = 'all'; };
      document.head.appendChild(l);
    });
  }

  function resolve(key) {
    if (!key) return FONTS[3]; // Original (Pacifico)
    var k = String(key).trim().toLowerCase();
    for (var i = 0; i < FONTS.length; i++) {
      if (FONTS[i].name.toLowerCase() === k || FONTS[i].family.toLowerCase() === k) {
        return FONTS[i];
      }
    }
    return FONTS[3];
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
    head.innerHTML = '<span>28 Neon Fonts — tap any style to preview live</span><span class="font-active-pill"></span>';
    var badge = head.querySelector('.font-active-pill');

    var grid = document.createElement('div');
    grid.className = 'font-grid';
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', 'Choose from 28 neon fonts');

    var buttons = [];
    FONTS.forEach(function(f){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'font-btn';
      b.textContent = f.name;
      b.title = f.name;
      b.dataset.fname = f.name;
      b.style.fontFamily = "'" + f.family + "'," + f.fallback;
      b.style.fontSize = Math.round(15 * f.sizeScale) + 'px';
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
