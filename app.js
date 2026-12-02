/* Daal & Bass concept · data, views and hash router. Works from file:// (no fetch). */
(function () {
  "use strict";
  var A = "assets/", W = A + "wear/", C = A + "campaign/";
  var REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =============================================================== DATA */
  var FAMILIES = {
    "no-visa": { name: "No Visa for Rhythm", sheet: "01-no-visa", bay: "01" },
    "import-yellow": { name: "Import Culture / Export Bangers", sub: "yellow artwork", sheet: "02-import-yellow", bay: "02" },
    "migrant-music": { name: "Migrant Music Hits Harder", sheet: "03-migrant-music", bay: "03" },
    "import-cream": { name: "Import Culture / Export Bangers", sub: "cream artwork", sheet: "04-import-cream", bay: "04" },
    "cross-borders": { name: "We Didn’t Cross Borders to Stay Quiet", sheet: "05-cross-borders", bay: "05" }
  };
  var SWATCH = { Black: "#1b1d1b", Yellow: "#d3bc1e", Cream: "#ded7d1", White: "#f6f7f9", Natural: "#ccc3ba" };
  var CAT = { tee: "Tee", cap: "Cap", tote: "Tote" };
  var PRICE = { tee: 40, cap: 28, tote: 20 };   // placeholder prices, to confirm
  function gbp(n) { return "\u00a3" + n; }
  function v(label, src, alt, small) { return { label: label, src: src, alt: alt, small: !!small }; }

  var P = [
    { id: "tee-no-visa", fam: "no-visa", cat: "tee", title: "No Visa for Rhythm Tee", colour: "Black",
      graphic: "Red and yellow starburst type on the chest. The back carries a full illustrated poster: a crew hauling speakers, decks and a Daal & Bass crate down a jungle road.",
      views: [v("Back", W + "no-visa-tee-back.png?v=3", "Back of the black No Visa for Rhythm tee with the illustrated jungle poster print"),
        v("Front print", W + "no-visa-tee-frontprint.png", "Close up of the chest print: NO VISA FOR RHYTHM in red with a yellow starburst", true),
        v("Back print", W + "no-visa-tee-backprint.png?v=2", "Back of the black tee: green illustrated panel with NO VISA FOR RHYTHM in red over a crew carrying sound system gear")],
      seen: ["outside-box-02-aisle-five-exports", "route-2-06-direct-flash-wall", "route-2-01-culture-in-the-tray"] },
    { id: "tee-import-yellow", fam: "import-yellow", cat: "tee", title: "Import Culture Export Bangers Tee", colour: "Yellow",
      graphic: "Two small black chest marks: the Daal & Bass stack and a loaded rickshaw. The back is all type: IMPORT CULTURE, EXPORT BANGERS in heavy black, mixed with Devanagari script.",
      views: [v("Back", W + "import-yellow-tee-back.png", "Back of the yellow tee with stacked black type reading IMPORT CULTURE EXPORT BANGERS with Devanagari script"),
        v("Front", W + "import-yellow-tee-front.png", "Front of the yellow tee with a small Daal & Bass mark and rickshaw on the chest")],
      seen: ["grade-preview-01-yellow-terminal-woman", "campaign_v2-05-overhead-transit", "campaign_v1-daal-bass-01"] },
    { id: "tee-migrant-music", fam: "migrant-music", cat: "tee", title: "Migrant Music Hits Harder Tee", colour: "Black",
      graphic: "Distressed white type on the chest with a red Daal & Bass tag sprayed through it. The back is a boarding pass, complete with gate, seat, barcode and “Board first. Bhangra later.”",
      views: [v("Back", W + "migrant-music-tee-back.png?v=3", "Back of the black Migrant Music Hits Harder tee with the boarding pass print"),
        v("Front print", W + "migrant-music-tee-frontprint.png", "Close up of the chest: white MIGRANT MUSIC HITS HARDER with a red DAAL & BASS tag", true),
        v("Back print", W + "migrant-music-tee-backprint.png?v=2", "Back of the black tee: a cream boarding pass graphic with a plane, MIGRANT MUSIC HITS HARDER and red handwriting")],
      seen: ["grade-preview-05-direct-flash-black-model", "outside-box-05-barber-shop-soundcheck", "campaign_v1-daal-bass-04"] },
    { id: "tee-import-cream", fam: "import-cream", cat: "tee", title: "Import Culture Export Bangers Tee", colour: "Cream",
      graphic: "Two small chest lines in Devanagari and English. The back has an ornate Daal & Bass gateway framed by palm trees, with IMPORT CULTURE and EXPORT BANGERS beneath.",
      views: [v("Back", W + "import-cream-tee-back.png", "Back of the cream tee: ornate DAAL BASS lettering with palm trees and Devanagari and English lines"),
        v("Front", W + "import-cream-tee-front.png", "Front of the cream tee with two small lines of Devanagari and English text on the chest")],
      seen: ["grade-preview-14-laundrette-rug", "outside-box-01-corrected-fluorescent-crossing", "campaign_v1-daal-bass-02"] },
    { id: "tee-cross-borders", fam: "cross-borders", cat: "tee", title: "We Didn’t Cross Borders Tee", colour: "White",
      graphic: "A small yellow Daal & Bass mark on the chest. The back carries a large yellow, black and white illustration: a crowd carrying speakers under stars, framed by WE DIDN’T CROSS BORDERS TO STAY QUIET.",
      views: [v("Back", W + "cross-borders-tee-back.png?v=3", "Back of the white tee with the large yellow and black We Didn't Cross Borders illustration"),
        v("Front print", W + "cross-borders-tee-frontprint.png", "Close up of the small yellow Daal & Bass chest mark", true),
        v("Back print", W + "cross-borders-tee-backprint.png?v=2", "Back of the white tee: WE DIDN'T CROSS BORDERS TO STAY QUIET with yellow stars and figures carrying speakers")],
      seen: ["campaign_v1-daal-bass-06", "outside-box-06-no-quiet-in-the-basement", "route-2-04-arrival-makes-noise"] },

    { id: "cap-no-visa", fam: "no-visa", cat: "cap", title: "No Visa for Rhythm Cap", colour: "Black",
      graphic: "The full No Visa for Rhythm graphic across the front panel. A yellow Daal & Bass mark sits on the side.",
      views: [v("Front", W + "no-visa-cap-front.jpg", "Black cap with NO VISA FOR RHYTHM in red and a yellow starburst on the front"),
        v("Side", W + "no-visa-cap-side1.jpg", "Side of the black cap with a small yellow Daal & Bass mark")] },
    { id: "cap-import-yellow", fam: "import-yellow", cat: "cap", title: "Import Export Cap, Yellow Mark", colour: "Black",
      graphic: "A yellow Daal & Bass stack on the front. EXPORT BANGERS on one side and IMPORT CULTURE on the other, in yellow.",
      views: [v("Front", W + "import-yellow-cap-front.jpg", "Black cap with a yellow DAAL BASS mark on the front"),
        v("Side", W + "import-yellow-cap-side1.jpg", "Side of the cap with EXPORT BANGERS in yellow"),
        v("Other side", W + "import-yellow-cap-side2.jpg", "Other side of the cap with IMPORT CULTURE in yellow")] },
    { id: "cap-migrant-music", fam: "migrant-music", cat: "cap", title: "Migrant Music Hits Harder Cap", colour: "Black",
      graphic: "White MIGRANT MUSIC HITS HARDER type with the red Daal & Bass tag on the front. A white Daal & Bass mark on the side.",
      views: [v("Front", W + "migrant-music-cap-front.jpg", "Black cap with white MIGRANT MUSIC HITS HARDER and a red DAAL & BASS tag"),
        v("Side", W + "migrant-music-cap-side1.jpg", "Side of the black cap with a small white Daal & Bass mark")] },
    { id: "cap-import-cream", fam: "import-cream", cat: "cap", title: "Import Export Cap, Cream Mark", colour: "Black",
      graphic: "A cream Daal & Bass stack on the front. Cream Devanagari and English lines on each side.",
      views: [v("Front", W + "import-cream-cap-front.jpg", "Black cap with a cream DAAL BASS mark on the front"),
        v("Side", W + "import-cream-cap-side1.jpg", "Side of the cap with Devanagari script and EXPORT BANGERS in cream"),
        v("Other side", W + "import-cream-cap-side2.jpg", "Other side with Devanagari script and IMPORT CULTURE in cream")] },
    { id: "cap-cross-borders", fam: "cross-borders", cat: "cap", title: "Daal & Bass Script Cap", colour: "Black",
      graphic: "The yellow outlined Daal & Bass script from the Cross Borders artwork on the front. The slogan and a star run along the side.",
      views: [v("Front", W + "cross-borders-cap-front.jpg", "Black cap with yellow outlined DAAL & BASS script lettering"),
        v("Side", W + "cross-borders-cap-side1.jpg", "Side of the cap with the slogan in small yellow script and a star")] },

    { id: "tote-no-visa", fam: "no-visa", cat: "tote", title: "No Visa for Rhythm Tote", colour: "Black",
      graphic: "Side one: the No Visa for Rhythm starburst. Side two: a big yellow Daal & Bass stack.",
      views: [v("Side one", W + "no-visa-tote-front.jpg", "Black tote with NO VISA FOR RHYTHM in red and yellow"),
        v("Side two", W + "no-visa-tote-back.jpg", "Black tote with a large yellow DAAL BASS mark")] },
    { id: "tote-import-yellow", fam: "import-yellow", cat: "tote", title: "Import Export Tote, Yellow Type", colour: "Black",
      graphic: "Side one: IMPORT CULTURE EXPORT BANGERS in stacked yellow type with Devanagari. Side two: a small yellow Daal & Bass mark.",
      views: [v("Side one", W + "import-yellow-tote-front.jpg", "Black tote with stacked yellow IMPORT CULTURE EXPORT BANGERS type"),
        v("Side two", W + "import-yellow-tote-back.jpg", "Black tote with a small yellow DAAL BASS mark")] },
    { id: "tote-migrant-music", fam: "migrant-music", cat: "tote", title: "Migrant Music Tote", colour: "Black",
      graphic: "Side one: red and white handwriting, “Born abroad, raised by sound” and “Board first, bhangra later”. Side two: MIGRANT MUSIC HITS HARDER.",
      views: [v("Side one", W + "migrant-music-tote-front.jpg", "Black tote with red and white handwritten lines including NO VISA FOR RHYTHM"),
        v("Side two", W + "migrant-music-tote-back.jpg", "Black tote with white MIGRANT MUSIC HITS HARDER and a red tag")] },
    { id: "tote-import-cream", fam: "import-cream", cat: "tote", title: "Import Export Tote, Natural", colour: "Natural",
      graphic: "Side one: the ornate Daal & Bass gateway with palm trees. Side two: IMPORT CULTURE and EXPORT BANGERS in Devanagari and English.",
      views: [v("Side one", W + "import-cream-tote-front.jpg", "Natural canvas tote with the ornate DAAL BASS gateway illustration"),
        v("Side two", W + "import-cream-tote-back.jpg", "Natural canvas tote with Devanagari and English IMPORT CULTURE and EXPORT BANGERS lines")] },
    { id: "tote-cross-borders", fam: "cross-borders", cat: "tote", title: "We Didn’t Cross Borders Tote", colour: "Black",
      graphic: "Side one: the slogan in yellow outlined script. Side two: the crowd carrying speakers under yellow stars.",
      views: [v("Side one", W + "cross-borders-tote-front.jpg", "Black tote with WE DIDN'T CROSS BORDERS TO STAY QUIET in yellow script"),
        v("Side two", W + "cross-borders-tote-back.jpg", "Black tote with the yellow illustration of figures carrying speakers under stars")] }
  ];
  P.forEach(function (p) {
    var f = FAMILIES[p.fam];
    p.views.push(v("Design sheet", A + "sheets/" + f.sheet + ".jpg", "Full " + f.name + " design sheet by Elusiv Ltd showing every item in the family"));
    p.code = "DB-" + p.cat.toUpperCase().slice(0, 2) + "-" + f.bay;
  });
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }

  var CAMPAIGN = {
    "outside-box-02-aisle-five-exports": { alt: "A woman in the No Visa for Rhythm tee by the fridges of a cash and carry aisle", p: "tee-no-visa" },
    "grade-preview-01-yellow-terminal-woman": { alt: "A woman in the yellow Import Export tee in an airport terminal with a suitcase", p: "tee-import-yellow" },
    "outside-box-05-barber-shop-soundcheck": { alt: "A man in the Migrant Music tee playing a dhol in a barber shop", p: "tee-migrant-music" },
    "campaign_v1-daal-bass-06": { alt: "A man from behind in the white Cross Borders tee beside a suitcase and speaker", p: "tee-cross-borders" },
    "grade-preview-14-laundrette-rug": { alt: "A woman in the cream Import Export tee loading a rug into a laundrette machine", p: "tee-import-cream" },
    "route-2-06-direct-flash-wall": { alt: "A woman in the No Visa for Rhythm tee against a white wall under direct flash", p: "tee-no-visa" },
    "grade-preview-05-direct-flash-black-model": { alt: "A man in the Migrant Music tee under direct flash next to a dhol and suitcase", p: "tee-migrant-music" },
    "campaign_v2-05-overhead-transit": { alt: "A man in the yellow Import Export tee standing on a rug in an airport crowd", p: "tee-import-yellow" },
    "route-2-01-culture-in-the-tray": { alt: "A woman in the No Visa for Rhythm tee at an airport security tray", p: "tee-no-visa" },
    "campaign_v1-daal-bass-01": { alt: "A woman in the yellow tee walking through an arrivals hall", p: "tee-import-yellow" },
    "campaign_v1-daal-bass-04": { alt: "A man in the Migrant Music tee at gate 05", p: "tee-migrant-music" },
    "outside-box-01-corrected-fluorescent-crossing": { alt: "A man in the cream tee in a blue arrivals corridor", p: "tee-import-cream" },
    "campaign_v1-daal-bass-02": { alt: "A man in the cream tee lounging on a leather airport sofa", p: "tee-import-cream" },
    "outside-box-06-no-quiet-in-the-basement": { alt: "A man in the white Cross Borders tee digging through records in a basement", p: "tee-cross-borders" },
    "route-2-04-arrival-makes-noise": { alt: "A man in the white Cross Borders tee outside arrivals at night with a speaker", p: "tee-cross-borders" }
  };
  var LOOKBOOK = ["outside-box-02-aisle-five-exports", "grade-preview-01-yellow-terminal-woman", "outside-box-05-barber-shop-soundcheck", "campaign_v1-daal-bass-06",
    "grade-preview-14-laundrette-rug", "route-2-06-direct-flash-wall", "grade-preview-05-direct-flash-black-model", "campaign_v2-05-overhead-transit"];

  var EPISODES = [
    { no: "001", who: "Manara", len: "1:01:26", yt: "6KayVE54H0o", img: A + "watch/aisle-001.jpg", alt: "Manara performing in Aisle by Aisle episode 001" },
    { no: "002", who: "K1R4N", len: "1:06:08", yt: "vGR94ILzfdg", img: A + "watch/aisle-002.jpg", alt: "K1R4N on the decks among the shelves in episode 002" },
    { no: "003", who: "Bally-M", len: "1:02:31", yt: "AM5jFEw8268", img: A + "watch/aisle-003.jpg", alt: "Bally-M behind the decks in a cash and carry aisle, episode 003" },
    { no: "004", who: "Wild Wild Women with Yumna Black", len: "21:23", yt: "3U3y_Jn1lqo", img: A + "watch/aisle-004.jpg", alt: "Wild Wild Women performing with a microphone in the aisle, episode 004" }
  ];
  var REELS = [
    { id: "Df7qjMKtsyS", t: "J Queen on Doja" }, { id: "Df2MLq8tICw", t: "HashtagPreeti freestyle" },
    { id: "DfzrrTxNMFK", t: "How Wild Wild Women found Daal & Bass" }, { id: "DfsAl24N5fp", t: "The collaboration story" },
    { id: "Dfpgay4t7VP", t: "MC Mahila" }, { id: "DfkKpUKtxxx", t: "Grime instrumental" },
    { id: "DfhqrboNJ3Q", t: "Performance clip" }, { id: "DfUuFW6N0el", t: "Aisle 6 teaser" }
  ];
  var POSTS = [
    { slug: "junglebandi", id: "DgNsIpojaYa", date: "26 Nov 2026", n: 4, topic: "Artists", quote: "Somewhere between the UK\u2019s underground rave scene and the musical traditions of Punjab, JungleBandi are carving out their own space.",
      h: "JungleBandi bring the dhol to UK jungle",
      p: "The Birmingham trio connect Punjabi percussion with jungle, drum and bass and breakbeat. Their debut single, Algozey Breaks, puts live South Asian instrumentation inside UK rave energy.",
      next: [{ k: "Listen", href: "#/listen", t: "More Punjabi jungle: Bally-M’s Realist EP" }, { k: "Rave", href: "#/rave", t: "Hear about the next Daal & Bass rave" }] },
    { slug: "rashmeet-kaur", id: "DgIigOoDdBc", date: "24 Nov 2026", n: 4, topic: "Artists", quote: "Rashmeet Kaur has never treated genre as a boundary. She treats it as an invitation.",
      h: "Rashmeet Kaur revisits her roots on Musafir",
      p: "Punjabi folk, Sufi poetry, R&B and electronic bass, played live. On Musafir (Live) she goes back to the music that shaped her, with Faqeeran at its quiet centre.",
      next: [{ k: "Watch", href: "#/watch", t: "Live sets from the aisles: Aisle by Aisle" }, { k: "Listen", href: "#/listen", t: "The Daal & Bass playlist" }] },
    { slug: "midlands-bhangra", id: "DfnEK74jSsX", date: "11 Nov 2026", n: 4, topic: "Culture", quote: "It wasn\u2019t about preserving tradition. It was about redefining it.",
      h: "Before bhangra went global",
      p: "Birmingham, Wolverhampton, Coventry and Leicester. Community halls, weddings and youth clubs, where the children of Punjabi migrants fused folk with reggae, soul, disco and rock, and built a sound that was distinctly British.",
      next: [{ k: "Rave", href: "#/rave", t: "Daal & Bass in Leicester: the rave archive" }, { k: "Wear", href: "#/wear/tee-migrant-music", t: "Migrant Music Hits Harder tee" }] },
    { slug: "daytimers", id: "DezdXo2jXu8", date: "22 Oct 2026", n: 4, topic: "Fashion", quote: "The music was loud. The clothes were louder.",
      h: "What the Daytimers meant to British Asian club culture",
      p: "Daytime parties gave a generation somewhere to hear bhangra, garage and jungle, and somewhere to be seen. Tracksuits, Air Max and gold chains: the clothes were as loud as the music.",
      next: [{ k: "Wear", href: "#/wear", t: "Wear: the collection" }, { k: "Rave", href: "#/rave", t: "The next rave" }] }
  ];
  var MORE = [
    { id: "Dd4PNUbDY54", h: "NAINA", d: "29 Sep 2026", topic: "Artists" }, { id: "Dd9Yu-yjSS9", h: "Wazir Patar", d: "1 Oct 2026", topic: "Artists" },
    { id: "DdoyXbEjVid", h: "Steel Banglez", d: "23 Sep 2026", topic: "Artists" }, { id: "Ddtwt8SiCXd", h: "ZAINAB and FC 27", d: "25 Sep 2026", topic: "Artists" },
    { id: "DeuT90pjaTq", h: "Nusrat Fateh Ali Khan", d: "20 Oct 2026", topic: "Culture" }, { id: "DdjpHPZjS27", h: "Ahadadream", d: "21 Sep 2026", topic: "Artists" },
    { id: "DdUMB6DDcbB", h: "Diljit Dosanjh at Wembley", d: "15 Sep 2026", topic: "Culture" }
  ];
  var L = {
    realist: "https://hypeddit.com/ballym/realistep",
    undrtone: "https://www.undrtone.co.uk/post/daal-bass-launch-new-label-with-bally-m-s-realist-ep",
    playlist: "https://open.spotify.com/playlist/6thbR144H0PrIIsTuo067n",
    soundcloud: "https://soundcloud.com/daalnbass",
    demo: "https://forms.gle/QsTf2xPgKFc9ZQVYA",
    fatsoma: "https://www.fatsoma.com/p/daal--bass",
    tour: "https://drop.cobrand.com/d/DaalnBass/signup",
    ev002: "https://www.fatsoma.com/e/35e1wsxs/daal-bass-002-w-panjabi-hit-squad-friends-last-10-tickets",
    mrii: "https://www.fatsoma.com/bp/t69hjdu7lt/mrii-from-canada-tonight-in-lc-for-daal-bass",
    yt: "https://www.youtube.com/@DaalandBass"
  };

  /* ============================================================ HELPERS */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ext(href, text, cls) { return '<a class="' + (cls ? cls + " " : "") + 'out" href="' + href + '" target="_blank" rel="noopener">' + text + "</a>"; }
  function verb(word, plain, sub) {
    return '<div class="verb"><h1 tabindex="-1">' + word + '</h1><div class="plain"><b>' + plain + "</b>" + (sub || "") + "</div></div>";
  }
  function barcode(seed, hgt) {
    var x = 0, out = "", h = 7, H = hgt || 14;
    for (var i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    for (var j = 0; j < 36; j++) { h = (h * 1103515245 + 12345) >>> 0; var w = 1 + (h >>> 16) % 3; if (j % 2 === 0) out += '<rect x="' + x + '" y="0" width="' + w + '" height="' + H + '"/>'; x += w; }
    return '<svg viewBox="0 0 ' + x + " " + H + '" width="' + x + '" height="' + H + '" preserveAspectRatio="none" aria-hidden="true" fill="currentColor">' + out + "</svg>";
  }
  function tag(p, big) {
    return '<div class="tag"><span class="name">' + esc(big ? FAMILIES[p.fam].name : p.title) + "</span>" +
      '<span class="meta">' + p.colour + " · " + CAT[p.cat] + "</span>" +
      '<span class="price">' + gbp(PRICE[p.cat]) + '</span>' +
      '<span class="code">' + barcode(p.id) + "<span>" + p.code + "</span></span></div>";
  }
  function card(p, eager) {
    var a = p.views[0], b = p.views.slice(1).filter(function (x) { return !x.small; })[0] || p.views[0];
    return '<a class="card" href="#/wear/' + p.id + '" aria-label="' + esc(p.title + ", " + p.colour + ". View front, back and details") + '">' +
      '<div class="tile">' + 
      '<img class="main" src="' + a.src + '" alt="' + esc(a.alt) + '"' + (eager ? "" : ' loading="lazy"') + ">" +
      '<img class="alt" src="' + b.src + '" alt="" aria-hidden="true" loading="lazy"></div>' + tag(p) + "</a>";
  }
  function campaignFig(key, link) {
    var c = CAMPAIGN[key], p = byId(c.p);
    var inner = '<img src="' + C + key + '.jpg" alt="' + esc("AI concept: " + c.alt) + '" loading="lazy"><figcaption><span>' + esc(p.title) + "</span></figcaption>";
    return "<figure>" + (link ? '<a href="#/wear/' + p.id + '">' + inner + "</a>" : inner) + "</figure>";
  }

  /* split-flap text */
  var FLAPCH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  function flap(text, cls) {
    return '<span class="flap ' + (cls || "") + '" data-flap="' + esc(text) + '" aria-label="' + esc(text) + '">' +
      text.split("").map(function (ch) { return '<span aria-hidden="true">' + (ch === " " ? "&nbsp;" : esc(ch)) + "</span>"; }).join("") + "</span>";
  }
  function runFlaps(root) {
    if (REDUCE) return;
    root.querySelectorAll(".flap").forEach(function (f, row) {
      var cells = f.children, target = f.getAttribute("data-flap");
      Array.prototype.forEach.call(cells, function (cell, i) {
        var ch = target.charAt(i); if (ch === " ") return;
        var n = 6 + ((i * 3 + row * 5) % 9), k = 0;
        var t = setInterval(function () {
          k++; cell.textContent = k >= n ? ch : FLAPCH.charAt(Math.floor(Math.random() * FLAPCH.length));
          if (k >= n) clearInterval(t);
        }, 55);
      });
    });
  }
  function board(title, rows, note) {
    return '<div class="board" role="region" aria-label="' + esc(title) + '"><div class="bh"><span>' + title + '</span><span class="clock" data-clock>--:--</span></div>' +
      '<table><thead><tr><th>Type</th><th>Destination</th><th>Gate</th><th>When</th><th>Countdown</th><th>Status</th></tr></thead><tbody>' +
      rows.map(function (r) {
        var jump = r.href.indexOf("#ev-") === 0;
        return '<tr class="row"><td>' + flap(r.type, "white") + "</td><td><a href=\"" + (jump ? "#/rave" : r.href) + '"' + (jump ? ' data-jump="' + r.href.slice(1) + '"' : "") + (/^https?:/.test(r.href) ? ' target="_blank" rel="noopener"' : "") + ">" + flap(r.dest) + "</a></td><td>" + flap(r.gate, "white") + "</td><td>" + flap(r.when, "white") +
          '</td><td><span class="cd">' + r.cd + '</span></td><td><span class="status ' + r.cls + '">' + r.status + "</span></td></tr>";
      }).join("") + "</tbody></table>" + (note ? '<p class="board-note">' + note + "</p>" : "") + "</div>";
  }

  /* ============================================================== HOME */
  var HERO = [
    { t: "Passport collection", tag: "Phase 5", img: A + "hero/outside-box-02-aisle-five-exports.jpg", pos: "50% 34%", href: "#/wear", cta: "View range", credit: "No Visa for Rhythm tee · AI concept study", alt: "A woman in the No Visa for Rhythm tee by the fridges of a cash and carry aisle" },
    { t: "Import / Export, yellow", tag: "Tee", img: A + "hero/grade-preview-01-yellow-terminal-woman.jpg", pos: "50% 30%", href: "#/wear/tee-import-yellow", cta: "Shop the tee", credit: "Import Culture Export Bangers tee · AI concept study", alt: "A woman in the yellow Import Export tee in an airport terminal" },
    { t: "Migrant Music Hits Harder", tag: "Tee", img: A + "hero/grade-preview-05-direct-flash-black-model.jpg", pos: "50% 30%", href: "#/wear/tee-migrant-music", cta: "Shop the tee", credit: "Migrant Music Hits Harder tee · AI concept study", alt: "A man in the Migrant Music tee under direct flash beside a dhol" },
    { t: "We Didn’t Cross Borders", tag: "Tee", img: A + "hero/campaign_v1-daal-bass-06.jpg", pos: "50% 30%", href: "#/wear/tee-cross-borders", cta: "Shop the tee", credit: "We Didn’t Cross Borders tee · AI concept study", alt: "A man from behind in the white Cross Borders tee showing the back print" },
    { t: "Import / Export, cream", tag: "Tee", img: A + "hero/grade-preview-14-laundrette-rug.jpg", pos: "50% 30%", href: "#/wear/tee-import-cream", cta: "Shop the tee", credit: "Import Culture Export Bangers tee, cream · AI concept study", alt: "A woman in the cream tee loading a rug into a laundrette machine" },
    { t: "Realist EP out now", tag: "Listen", img: A + "listen/realist-artwork.webp", contain: true, href: "#/listen", cta: "Listen", credit: "DAAL001 · Bally-M, Realist EP", alt: "Realist EP artwork, red and black record label design" },
    { t: "Aisle by Aisle 004", tag: "Watch", img: A + "watch/daal-bass-aisle.jpg", pos: "50% 40%", href: "#/watch", cta: "Watch", credit: "Aisle by Aisle · live in a cash and carry", alt: "A performance among the shelves of a cash and carry, Aisle by Aisle" },
    { t: "Next rave: date TBC", tag: "Rave", img: A + "rave/leicester-002.jpg", pos: "50% 50%", href: "#/rave", cta: "Get the date", credit: "Daal & Bass 002, Leicester, February 2025", alt: "Flyer for Daal & Bass 002 with Panjabi Hit Squad in Leicester" },
    { t: "JungleBandi", tag: "Read", img: A + "read/DgNsIpojaYa-1.jpg", pos: "50% 30%", href: "#/read/junglebandi", cta: "Read", credit: "Editorial from @daalnbass on Instagram", alt: "JungleBandi, three men in a shop, editorial cover" }
  ];
  function viewHome() {
    var tees = P.filter(function (p) { return p.cat === "tee"; });
    var hero = '<section class="hero" aria-label="Featured"><div class="hero-card" id="heroCard" data-sec="wear">' +
      HERO.map(function (s, i) {
        return '<div class="slide' + (s.contain ? " contain" : "") + (i === 0 ? " on" : "") + '" data-i="' + i + '"><img src="' + s.img + '" alt="' + esc(s.alt) + '" draggable="false" style="object-position:' + (s.pos || "50% 50%") + '"' + (i < 2 ? "" : ' loading="lazy"') + "></div>";
      }).join("") +
      '<h1 class="sr-only" tabindex="-1">Daal &amp; Bass</h1><ul class="hero-list" id="heroList">' + HERO.map(function (s, i) {
        return '<li><a href="' + s.href + '" data-i="' + i + '" data-sec="' + s.href.split("/")[1] + '"' + (i === 0 ? ' class="on"' : "") + ">" + esc(s.t) + "</a></li>";
      }).join("") + "</ul>" +
      '<div class="hero-titles" id="heroTitles" aria-live="polite">' + HERO.map(function (s, i) {
        return '<p class="ht" data-i="' + i + '" data-sec="' + s.href.split("/")[1] + '"' + (i === 0 ? "" : ' aria-hidden="true"') + '>' + esc(s.t) + "</p>";
      }).join("") + "</div>" +
      '<div class="hero-cta"><a class="btn" id="heroCta" href="' + HERO[0].href + '">' + HERO[0].cta + "</a></div>" +
      "</div></section>";

    var rows = [
      { type: "DROP", dest: "PASSPORT COLLECTION", gate: "WEAR", when: "TBC", cd: "--d --h --m", status: "Boarding soon", cls: "soon", href: "#/wear" },
      { type: "RAVE", dest: "NEXT CITY", gate: "RAVE", when: "TBC", cd: "--d --h --m", status: "Awaiting slot", cls: "soon", href: "#/rave" },
      { type: "REL", dest: "DAAL001 REALIST EP", gate: "LSTN", when: "28 AUG", cd: "Out now", status: "Landed", cls: "live", href: "#/listen" },
      { type: "VID", dest: "AISLE BY AISLE 004", gate: "WTCH", when: "21:23", cd: "Full film", status: "Now showing", cls: "live", href: "#/watch" },
      { type: "READ", dest: "JUNGLEBANDI", gate: "READ", when: "26 NOV", cd: "New", status: "Arrived", cls: "live", href: "#/read/junglebandi" }
    ];
    return hero +
      '<section class="home-band"><div class="wrap">' +
      '<div class="group-head" style="margin-bottom:14px"><h2>Wear · the tees</h2><a class="btn" href="#/wear">Shop all 15</a></div>' +
      '<div class="shelf5">' + tees.map(function (p, i) { return card(p, i < 2); }).join("") + "</div></div></section>" +
      '<section class="home-band"><div class="wrap">' + board("Departures", rows) + "</div></section>" +
      '<section class="release-band"><div class="wrap"><img src="' + A + 'listen/realist-artwork.webp" alt="Realist EP artwork" loading="lazy">' +
      '<div><p class="kicker" style="color:#d4191f">DAAL001</p><h2 class="h2">Bally-M · Realist EP</h2><p style="margin:0;color:#c9b1ad">Tell Them · Jaali Riddim · Steppa</p></div>' +
      '<div class="act"><a class="btn" href="#/listen">Listen</a></div></div></section>' +
      '<section class="home-band"><div class="wrap"><div class="group-head" style="margin-bottom:14px"><h2>Latest stories</h2><a class="btn ghost" href="#/read">All stories</a></div>' +
      '<div class="shelf5" style="grid-template-columns:repeat(4,1fr)">' + POSTS.map(function (x) {
        return '<a class="card" href="#/read/' + x.slug + '"><div class="tile" style="aspect-ratio:4/5"><img class="main" style="object-fit:cover;padding:0" src="' + A + "read/" + x.id + '-1.jpg" alt="' + esc("Editorial cover: " + x.h) + '" loading="lazy"></div>' +
          '<p style="margin:8px 0 2px;font-weight:800;text-transform:uppercase;font-variation-settings:\'wdth\' 80;line-height:1.05">' + esc(x.h) + "</p></a>";
      }).join("") + "</div></div></section>";
  }
  var heroTimer = null, heroI = 0, heroPaused = false;
  function heroGo(i) {
    var card = document.getElementById("heroCard"); if (!card) return;
    heroI = (i + HERO.length) % HERO.length;
    card.querySelectorAll(".slide").forEach(function (s) { s.classList.toggle("on", +s.getAttribute("data-i") === heroI); });
    card.querySelectorAll("#heroList a").forEach(function (a) { a.classList.toggle("on", +a.getAttribute("data-i") === heroI); });
    var cta = document.getElementById("heroCta"); cta.href = HERO[heroI].href; cta.textContent = HERO[heroI].cta;
    card.setAttribute("data-sec", HERO[heroI].href.split("/")[1]);
    heroTitles();
  }
  /* phone hero: one title at a time on a sideways track, like Palace */
  var heroDx = 0, PHONE = window.matchMedia("(max-width: 600px)");
  function heroTitles() {
    var box = document.getElementById("heroTitles"), cta = document.getElementById("heroCta"); if (!box) return;
    if (PHONE.matches && cta) box.style.right = (cta.offsetWidth + 24) + "px";
    var w = box.clientWidth || 1, n = HERO.length;
    box.querySelectorAll(".ht").forEach(function (el) {
      var r = ((+el.getAttribute("data-i") - heroI) % n + n) % n; if (r > n / 2) r -= n;
      var off = r * w + heroDx;
      el.style.transform = "translate3d(" + off.toFixed(1) + "px, -50%, 0)";
      el.style.opacity = heroDx ? Math.max(0, 1 - 1.15 * Math.abs(off) / w).toFixed(3) : (r === 0 ? "1" : "0");
      if (r === 0) el.removeAttribute("aria-hidden"); else el.setAttribute("aria-hidden", "true");
    });
  }
  function setupSwipe() {
    var card = document.getElementById("heroCard"), box = document.getElementById("heroTitles");
    if (!card || !box) return;
    var sx = null, sy = 0, st = 0, dx = 0, drag = null, moved = false;
    card.addEventListener("pointerdown", function (e) {
      if (!PHONE.matches || (e.pointerType === "mouse" && e.button !== 0)) return;
      sx = e.clientX; sy = e.clientY; st = Date.now(); dx = 0; drag = null; moved = false;
      clearInterval(heroTimer);
    });
    card.addEventListener("pointermove", function (e) {
      if (sx === null) return;
      dx = e.clientX - sx; var dy = e.clientY - sy;
      if (drag === null) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { drag = true; moved = true; box.classList.add("dragging"); try { card.setPointerCapture(e.pointerId); } catch (x) {} }
        else if (Math.abs(dy) > 8) { drag = false; }
      }
      if (drag) { heroDx = dx; heroTitles(); }
    });
    function end() {
      if (sx === null) return;
      if (drag) {
        box.classList.remove("dragging");
        var quick = Date.now() - st < 260 && Math.abs(dx) > 24;
        var go = (dx < -50 || (quick && dx < 0)) ? 1 : (dx > 50 || (quick && dx > 0)) ? -1 : 0;
        heroDx = 0;
        if (go) heroGo(heroI + go); else heroTitles();
      }
      sx = null; drag = null; heroStart();
    }
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
    card.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  }
  function heroStart() {
    clearInterval(heroTimer);
    if (REDUCE || heroPaused) return;
    heroTimer = setInterval(function () { heroGo(heroI + 1); }, 5200);
  }
  function setupHero() {
    heroI = 0; heroStart();
    var list = document.getElementById("heroList");
    list.addEventListener("mouseover", function (e) { var a = e.target.closest("a[data-i]"); if (a) { heroGo(+a.getAttribute("data-i")); clearInterval(heroTimer); } });
    list.addEventListener("focusin", function (e) { var a = e.target.closest("a[data-i]"); if (a) { heroGo(+a.getAttribute("data-i")); clearInterval(heroTimer); } });
    list.addEventListener("mouseleave", heroStart);
    heroDx = 0; heroTitles(); setupSwipe();
  }
  window.addEventListener("resize", heroTitles);

  /* phone menu: drops down from the pill, like Palace */
  function setMenu(open) {
    var m = document.getElementById("mmenu"), b = document.getElementById("menuBtn");
    if (!m || document.body.classList.contains("menu-open") === open) return;
    document.body.classList.toggle("menu-open", open);
    b.setAttribute("aria-expanded", String(open)); b.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    m.setAttribute("aria-hidden", String(!open)); m.inert = !open;
    if (open) clearInterval(heroTimer); else if (document.getElementById("heroCard")) heroStart();
  }
  PHONE.addEventListener("change", function (e) { if (!e.matches) setMenu(false); });

  /* ============================================================== WEAR */
  var filterState = "all";
  function collectionBlock(filter) {
    var counts = { all: 15, tee: 5, cap: 5, tote: 5 };
    var btn = function (k, l) { return '<button type="button" data-filter="' + k + '" aria-pressed="' + (filter === k) + '">' + l + '<span class="c">' + counts[k] + "</span></button>"; };
    var html = "";
    ["tee", "cap", "tote"].forEach(function (c) {
      if (filter !== "all" && filter !== c) return;
      html += '<div class="group-head"><h2>' + CAT[c] + 's</h2></div>' +
        P.filter(function (p) { return p.cat === c; }).map(function (p, i) { return card(p, c === "tee" && i < 4); }).join("");
    });
    return '<div class="filters" role="group" aria-label="Filter the collection">' + btn("all", "All") + btn("tee", "Tees") + btn("cap", "Caps") + btn("tote", "Totes") + "</div>" +
      '<div class="grid" id="grid">' + html + "</div>";
  }
  function viewWear() {
    return '<div class="page"><div class="wrap">' + verb("Wear", "Clothing and accessories", "Passport collection · Phase 5") +
      collectionBlock(filterState) +
      '<div class="section"><div class="group-head" style="margin-bottom:12px"><h2>Lookbook</h2></div>' +
      '<div class="look">' + LOOKBOOK.map(function (k) { return campaignFig(k, true); }).join("") + "</div></div>" +
      '<div class="section"><div class="group-head"><h2>Design sheets</h2></div><div class="sheets">' +
      Object.keys(FAMILIES).map(function (k) {
        var f = FAMILIES[k], src = A + "sheets/" + f.sheet + ".jpg";
        return '<button data-zoom="' + src + '" data-cap="' + esc(f.name + (f.sub ? ", " + f.sub : "") + " · Elusiv Ltd design sheet") + '"><img src="' + src + '" alt="' + esc(f.name + " design sheet") + '" loading="lazy"><span>' + esc(f.name) + (f.sub ? " · " + f.sub : "") + "</span></button>";
      }).join("") + "</div></div></div></div>";
  }
  function sz(s) { return '<button type="button" disabled title="Sizes to be confirmed">' + s + "</button>"; }
  function viewProduct(id) {
    var p = byId(id); if (!p) return viewMissing();
    var fam = FAMILIES[p.fam];
    var set = P.filter(function (q) { return q.fam === p.fam && q.id !== p.id; });
    var same = P.filter(function (q) { return q.cat === p.cat && q.id !== p.id; });
    return '<div class="page"><div class="wrap">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a class="back-link" href="#/wear">Back to Wear</a><span>Wear / ' + CAT[p.cat] + "s / " + esc(fam.name) + "</span></nav>" +
      '<div class="pdp"><div class="gallery"><button class="stage" id="stage" aria-label="Open larger image"></button>' +
      '<div class="thumbs" role="group" aria-label="Views of this piece">' + p.views.map(function (vw, k) {
        return '<button type="button" data-view="' + k + '" aria-pressed="' + (k === 0) + '"><img src="' + vw.src + '" alt="" loading="lazy"><span>' + esc(vw.label) + "</span></button>";
      }).join("") + '</div></div>' +
      '<div class="info"><h1 tabindex="-1">' + esc(p.title) + "</h1>" + tag(p, true) +
      '<div class="field"><div class="lbl"><span>Colour</span><span>from artwork</span></div><span class="swatch"><i style="background:' + SWATCH[p.colour] + '"></i>' + p.colour + "</span></div>" +
      (p.cat === "tote" ? "" : '<div class="field"><div class="lbl"><span>Size</span><span>sizes to confirm</span></div><div class="sizes">' + (p.cat === "cap" ? sz("One size") : ["XS", "S", "M", "L", "XL", "XXL"].map(sz).join("")) + "</div></div>") +
      '<div class="buy"><button class="btn" data-add="' + p.id + '">Add to basket</button></div>' +
      '<p class="graphic">' + esc(p.graphic) + "</p>" +
      '<details open><summary>Product details</summary><table class="tbc"><tbody>' +
      ["Retail name", "Sizes and fit", "Material and weight", "Care", "Stock", "SKU"].map(function (r) { return "<tr><th>" + r + "</th><td>Awaiting product data</td></tr>"; }).join("") +
      "</tbody></table></details>" +
      '<details><summary>Delivery and returns</summary><p>Return within 30 days of delivery, including sale items, unworn with tags on. Refund within 14 days of the return arriving. Delivery prices to confirm. <a href="#/returns">Full returns policy</a></p></details>' +
      "<details><summary>The story behind it</summary><p>From the " + esc(fam.name) + (fam.sub ? ", " + fam.sub : "") + " family in the Phase 5 artwork by Elusiv Ltd. Images here are design references, not final product photography.</p></details>" +
      '<details><summary>Complete the set</summary><div class="set-row">' + set.map(function (q) {
        return '<a class="card" href="#/wear/' + q.id + '"><div class="tile"><img class="main" src="' + q.views[0].src + '" alt="' + esc(q.views[0].alt) + '" loading="lazy"></div><p class="note" style="margin:4px 0 0">' + CAT[q.cat] + " · " + q.colour + "</p></a>";
      }).join("") + "</div></details></div></div>" +
      (p.seen ? '<div class="section"><p class="kicker">Seen in the lookbook</p><div class="seen">' + p.seen.map(function (k) { return campaignFig(k, false); }).join("") + "</div></div>" : "") +
      '<div class="section"><div class="group-head" style="margin-bottom:12px"><h2>More ' + CAT[p.cat].toLowerCase() + 's</h2><a class="note" href="#/wear">All 15 pieces +</a></div><div class="grid">' + same.map(function (q) { return card(q); }).join("") + "</div></div>" +
      "</div></div>";
  }

  /* ============================================================== RAVE */
  function viewRave() {
    var rows = [
      { type: "RAVE", dest: "NEXT CITY", gate: "TBC", when: "TBC", cd: "--d --h --m", status: "Boarding soon", cls: "soon", href: L.fatsoma },
      { type: "RAVE", dest: "MRII LEICESTER", gate: "LC", when: "12 APR 25", cd: "", status: "Departed", cls: "gone", href: "#ev-mrii" },
      { type: "RAVE", dest: "DAAL BASS 002", gate: "LC", when: "07 FEB 25", cd: "", status: "Departed", cls: "gone", href: "#ev-002" }
    ];
    return '<div class="page"><div class="wrap">' + verb("Rave", "Events and tickets", "Leicester and beyond") +
      '<div class="rave-hero">' + board("Departures", rows) +
      '<div class="gatecard"><h2>Hear about the next rave</h2>' +
      "<p style=\"margin:0\">Follow us on Fatsoma to get tickets the moment they drop, or vote for the city you want us in next.</p>" +
      '<div class="links-row">' + ext(L.fatsoma, "Follow on Fatsoma", "btn") + ext(L.tour, "Vote for your city", "btn ghost") + "</div>" +
      '</div></div>' +
      '<div class="section"><p class="kicker">Past events · archive</p><div class="passes">' +
      '<article class="pass" id="ev-002"><div class="main"><span class="note" style="color:#6e6a5f">DAAL &amp; BASS · BOARDING PASS</span><h3>Daal &amp; Bass 002 w/ Panjabi Hit Squad &amp; Friends</h3>' +
      "<dl><dt>Date</dt><dt>Doors</dt><dt>Entry</dt><dd>Fri 7 Feb 2025</dd><dd>23:00 to 04:00</dd><dd>18+</dd></dl>" +
      '<dl style="grid-template-columns:auto"><dt>Venue</dt><dd>2Funky Music Cafe, Leicester</dd></dl>' +
      '<div class="ticket">' + ext(L.ev002, "Original listing · Fatsoma", "btn") + '</div></div><div class="stub"><img src="' + A + 'rave/leicester-002.jpg" alt="Flyer for Daal & Bass 002" loading="lazy"><span class="note" style="color:#6e6a5f">STATUS<br><b style="color:#0b0b0b">Departed</b></span><span class="barcode">' + barcode("002", 34) + "</span></div></article>" +
      '<article class="pass" id="ev-mrii"><div class="main"><span class="note" style="color:#6e6a5f">DAAL &amp; BASS · BOARDING PASS</span><h3>MRII from Canada, live in Leicester</h3>' +
      "<dl><dt>Date</dt><dt>City</dt><dt>Host</dt><dd>Sat 12 Apr 2025</dd><dd>Leicester</dd><dd>Shay</dd></dl>" +
      '<dl style="grid-template-columns:auto"><dt>Line up</dt><dd>SKM · MRII · Yumna Black · Bally M &amp; HMC</dd></dl>' +
      '<div class="ticket">' + ext(L.mrii, "Set times · organiser post", "btn") + '</div></div><div class="stub" style="background:#ffb400"><span style="font-weight:900;font-size:40px;line-height:.85;font-variation-settings:\'wdth\' 62">MRII<br>LC</span><span class="note" style="color:#3a2a00">STATUS<br><b style="color:#0b0b0b">Departed</b></span><span class="barcode">' + barcode("mrii", 34) + "</span></div></article>" +
      "</div></div>" +
      '<div class="section"><p class="kicker">From the line up</p><div class="passes">' +
      '<a class="pass" href="#/listen" style="text-decoration:none"><div class="main"><span class="note" style="color:#6e6a5f">LISTEN</span><h3>Bally-M · Realist EP</h3><p style="margin:0">Bally M played MRII night. His EP is the first release on the label.</p></div><div class="stub" style="background:#140909"><img src="' + A + 'listen/realist-artwork.webp" alt="" loading="lazy"></div></a>' +
      '<a class="pass" href="#/wear" style="text-decoration:none"><div class="main"><span class="note" style="color:#6e6a5f">WEAR</span><h3>Dress for the next one</h3><p style="margin:0">Five designs across tees, caps and totes.</p></div><div class="stub" style="background:#fff"><img src="' + W + 'no-visa-tee-both.png" alt="" loading="lazy" style="object-fit:contain"></div></a>' +
      "</div></div></div></div>";
  }

  /* ============================================================ LISTEN */
  var TRACKS = ["Tell Them", "Jaali Riddim", "Steppa"];
  var nowTrack = 0, listenFilter = "all";
  function vinyl() {
    return '<div class="sv-disc' + (REDUCE ? "" : " spin") + '" id="disc"><div class="sv-grooves"></div>' +
      '<div class="sv-label"><img src="' + A + 'listen/realist-artwork.webp" alt="Realist EP centre label in red and black"></div>' +
      '<svg class="sv-arc" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" /><circle class="p" cx="50" cy="50" r="49" /></svg>' +
      '<span class="sv-now" id="svNow">0' + (nowTrack + 1) + ". " + esc(TRACKS[nowTrack].toUpperCase()) + "</span></div>";
  }
  function viewListen() {
    var items = [
      { k: "release", t: "Realist EP", by: "Bally-M", meta: "DAAL001", img: A + "listen/realist-artwork.webp", href: L.realist, ext: true },
      { k: "mix", t: "Aisle by Aisle 003", by: "Bally-M", meta: "1:02:31", img: A + "watch/aisle-003.jpg", href: "#/watch/003" },
      { k: "mix", t: "Aisle by Aisle 002", by: "K1R4N", meta: "1:06:08", img: A + "watch/aisle-002.jpg", href: "#/watch/002" },
      { k: "mix", t: "Aisle by Aisle 001", by: "Manara", meta: "1:01:26", img: A + "watch/aisle-001.jpg", href: "#/watch/001" },
      { k: "mix", t: "Aisle by Aisle 004", by: "Wild Wild Women with Yumna Black", meta: "21:23", img: A + "watch/aisle-004.jpg", href: "#/watch/004" }
    ];
    var b = function (k, l) { return '<button type="button" data-lfilter="' + k + '" aria-pressed="' + (listenFilter === k) + '">' + l + "</button>"; };
    var shown = items.filter(function (x) { return listenFilter === "all" || x.k === listenFilter; });
    return '<div class="page"><div class="wrap">' +
      '<section class="sv">' +
      '<div class="sv-top"><span class="sv-mark">DAAL &amp; BASS RECORDS</span><nav class="sv-tabs" aria-label="Listen">' +
      '<a href="#/listen" data-jump="sv-list">Releases</a><a href="#/listen" data-jump="sv-list">Mixes</a><a href="' + L.playlist + '" target="_blank" rel="noopener">Playlist</a></nav></div>' +
      '<div class="sv-body"><div class="sv-left">' + vinyl() + "</div>" +
      '<div class="sv-right"><h1 tabindex="-1">Bally-M</h1><p class="sv-genre">Punjabi jungle · Realist EP · DAAL001 · 28 Aug 2026</p>' +
      '<p class="sv-label-red">Tracklist</p><ol class="sv-tracks">' + TRACKS.map(function (t, i) {
        return '<li><button type="button" data-track="' + i + '" aria-pressed="' + (i === nowTrack) + '"><span class="n">0' + (i + 1) + '</span><img src="' + A + 'listen/realist-artwork.webp" alt=""><span class="t">' + esc(t) + "<small>Realist EP</small></span></button></li>";
      }).join("") + "</ol>" +
      '<div class="sv-foot"><a class="btn acc" href="' + L.realist + '" target="_blank" rel="noopener">Listen now +</a><a class="sv-more" href="#/listen" data-jump="sv-list">View more +</a></div>' +
      "</div></div></section>" +

      '<section class="sv-list" id="sv-list"><div class="sv-lhead"><h2>Releases and mixes</h2><span class="sv-filt">' + b("all", "All") + b("release", "Releases") + b("mix", "Mixes") + "</span></div>" +
      '<ol class="sv-tracks wide">' + shown.map(function (x, i) {
        return '<li><a href="' + x.href + '"' + (x.ext ? ' target="_blank" rel="noopener"' : "") + '><span class="n">0' + (i + 1) + '</span><img src="' + x.img + '" alt=""><span class="t">' + esc(x.t) + "<small>" + esc(x.by) + '</small></span><span class="d">' + x.meta + "</span></a></li>";
      }).join("") + "</ol></section>" +

      '<section class="section"><div class="listen-grid">' +
      '<a class="panel portrait" href="#/watch/003"><img src="' + A + 'listen/bally-portrait.jpg" alt="Bally-M sitting on a green sofa in a black cap and tee" loading="lazy"><div class="p"><h3>Bally-M live in the aisles</h3><span class="note">Aisle by Aisle 003</span></div></a>' +
      '<div style="display:grid;gap:14px;align-content:start">' +
      '<a class="panel red" href="' + L.playlist + '" target="_blank" rel="noopener"><h3>The playlist</h3><p>South Asian sounds in UK club music, on Spotify.</p></a>' +
      '<a class="panel" href="' + L.soundcloud + '" target="_blank" rel="noopener"><h3>SoundCloud</h3><p>Mixes and uploads.</p></a></div>' +
      '<div style="display:grid;gap:14px;align-content:start">' +
      '<a class="panel" href="#/wear"><h3>Wear</h3><p>Five designs from the label’s world.</p></a>' +
      '<a class="panel" href="#/rave"><h3>Rave</h3><p>Bally M played MRII night in Leicester.</p></a>' +
      '<a class="panel" style="background:transparent;border-style:dashed" href="' + L.demo + '" target="_blank" rel="noopener"><h3>Send us music</h3><p>Making something that belongs on the label?</p></a></div></div></section>' +
      "</div></div>";
  }

  /* ============================================================= WATCH */
  var currentEp = "004";
  function aisle(no, title, list) { return '<div class="aisle"><div class="no">Aisle<b>' + no + "</b></div><h2>" + title + "</h2>" + (list ? '<div class="list">' + list + "</div>" : "") + "</div>"; }
  function viewWatch(ep) {
    if (ep) currentEp = ep;
    var e = EPISODES.filter(function (x) { return x.no === currentEp; })[0] || EPISODES[3];
    return '<div class="page"><div class="wrap">' + verb("Watch", "Videos and series", "Aisle by Aisle") +
      aisle("01", "Aisle by Aisle", "Live sets in a South Asian cash and carry") +
      '<div class="feature"><div><div class="player" id="player"><img src="' + e.img + '" alt="' + esc(e.alt) + '"><button class="play" id="playBtn" data-yt="' + e.yt + '">Play episode ' + e.no + "</button></div></div>" +
      '<div><p class="kicker" style="margin:0">Episode ' + e.no + " · " + e.len + "</p><h3>" + esc(e.who) + "</h3>" +
      "<p>Performers, microphones and decks among the groceries. The full set plays here with sound once you press play.</p>" +
      '<div class="links-row">' + ext("https://www.youtube.com/watch?v=" + e.yt, "Watch on YouTube", "btn ghost") + "</div>" +
      (e.no === "004" ? '<div class="excerpt"><video controls muted playsinline preload="metadata" poster="' + A + 'watch/www-excerpt-poster.jpg" src="' + A + 'watch/www-excerpt.mp4" aria-label="Excerpt from episode 004, Wild Wild Women"></video></div>' : "") +
      
      "</div></div>" +
      '<div class="section">' + aisle("02", "All episodes", "Full films") + '<div class="shelf-eps">' + EPISODES.map(function (x) {
        return '<a class="ep" href="#/watch/' + x.no + '"' + (x.no === e.no ? ' aria-current="true"' : "") + '><div class="img"><img src="' + x.img + '" alt="' + esc(x.alt) + '" loading="lazy"></div>' +
          '<div class="sel"><span><span class="no">EP ' + x.no + '</span><br><span class="who">' + esc(x.who) + '</span></span><span class="rt">' + x.len + "<small>runtime</small></span></div></a>";
      }).join("") + "</div></div>" +
      '<div class="section">' + aisle("03", "Reels", "Short clips from episode 004 · Instagram") + '<div class="reels">' + REELS.map(function (r) {
        return '<a class="reel" href="https://www.instagram.com/reel/' + r.id + '/" target="_blank" rel="noopener"><img src="' + A + "reels/" + r.id + '.jpg" alt="' + esc("Reel: " + r.t) + '" loading="lazy"><p>' + esc(r.t) + "</p></a>";
      }).join("") + '</div><p style="margin-top:14px">' + ext(L.yt, "Daal &amp; Bass on YouTube") + "</p></div></div></div>";
  }

  /* ============================================================== READ */
  function todayLine() {
    try { return new Date().toLocaleDateString("en-GB", { timeZone: "Europe/London", weekday: "long", day: "numeric", month: "long", year: "numeric" }); } catch (e) { return ""; }
  }
  var CATS = ["Artists", "Culture", "Fashion"];
  var LOOKS = [
    { key: "outside-box-02-aisle-five-exports", h: "Aisle five: the No Visa for Rhythm tee" },
    { key: "grade-preview-14-laundrette-rug", h: "Spin cycle: the cream Import Export tee" },
    { key: "outside-box-05-barber-shop-soundcheck", h: "Soundcheck at the barber shop" }
  ];
  function readItems() {
    var out = POSTS.map(function (x) { return { h: x.h, p: x.p, cat: x.topic, date: x.date, img: A + "read/" + x.id + "-1.jpg", href: "#/read/" + x.slug }; });
    MORE.forEach(function (m) { out.push({ h: m.h, cat: m.topic, date: m.d, img: A + "read/" + m.id + "-1.jpg", href: "https://www.instagram.com/p/" + m.id + "/", ext: true }); });
    LOOKS.forEach(function (l) { var c = CAMPAIGN[l.key]; out.push({ h: l.h, p: "From the Passport collection lookbook.", cat: "Fashion", date: "Lookbook", img: C + l.key + ".jpg", href: "#/wear/" + c.p }); });
    return out;
  }
  function fxLink(x, inner, cls) { return '<a class="' + cls + '" href="' + x.href + '"' + (x.ext ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a>"; }
  function firstSentence(t) { if (!t) return ""; var m = t.match(/^.*?[.!?](\s|$)/); return m ? m[0].trim() : t; }
  var fxOpen = {};
  function viewRead() {
    var all = readItems();
    var lead = all[0];
    var left = [all[1], all[2], all[3], all[8]];
    var right = [all[4], all[10]];
    var top = '<div class="fx-top">' +
      '<aside class="fx-l">' + left.map(function (x) { return fxLink(x, '<div><h3>' + esc(x.h) + "</h3><p>" + esc(firstSentence(x.p) || x.cat) + '</p></div><img src="' + x.img + '" alt="" loading="lazy">', "fx-mini"); }).join("") + "</aside>" +
      '<section class="fx-c">' + fxLink(lead, '<img src="' + lead.img + '" alt="' + esc("Cover of " + lead.h) + '"><span class="fx-cat">' + lead.cat + "</span><h2>" + esc(lead.h) + "</h2><p>" + esc(lead.p) + '</p><span class="fx-meta">' + lead.date + "</span>", "fx-lead") + "</section>" +
      '<aside class="fx-r">' + right.map(function (x) { return fxLink(x, '<img src="' + x.img + '" alt="" loading="lazy"><h3>' + esc(x.h) + '</h3><span class="fx-meta">' + x.date + " · " + x.cat + "</span>", "fx-side"); }).join("") + "</aside></div>";
    var sections = CATS.map(function (c) {
      var list = all.filter(function (x) { return x.cat === c; }), open = !!fxOpen[c], show = open ? list : list.slice(0, 4);
      return '<section class="fx-sec" id="fx-' + c.toLowerCase() + '"><div class="fx-sh"><h2>' + c + "</h2>" +
        (list.length > 4 ? '<button type="button" class="fx-all" data-fxall="' + c + '" aria-expanded="' + open + '">' + (open ? "View less -" : "View all +") + "</button>" : "<span></span>") + "</div>" +
        '<div class="fx-row">' + show.map(function (x) {
          return fxLink(x, '<img src="' + x.img + '" alt="" loading="lazy"><h3>' + esc(x.h) + "</h3>" + (x.p ? "<p>" + esc(x.p) + "</p>" : "") + '<span class="fx-meta">' + x.date + " · " + x.cat + "</span>", "fx-card");
        }).join("") + "</div></section>";
    }).join("");
    var feat = POSTS[2];
    var feature = '<section class="fx-sec fx-feature"><div class="fx-sh"><h2>Feature</h2><span></span></div>' +
      '<a class="fx-feat" href="#/read/' + feat.slug + '"><img src="' + A + "read/" + feat.id + '-4.jpg" alt="Black and white portrait from the Midlands bhangra editorial" loading="lazy">' +
      '<div><span class="fx-cat">' + feat.topic + "</span><h3>" + esc(feat.h) + "</h3><p>" + esc(feat.p) + '</p><span class="fx-more">Read +</span></div></a></section>';
    return '<div class="page"><div class="wrap fx">' +
      '<div class="fx-bar"><span>Today: ' + todayLine() + '</span><a class="fx-sub" href="#/read" data-jump="signup">Subscribe</a></div>' +
      '<header class="fx-plate"><h1 tabindex="-1">The Daal &amp; Bass Read</h1><p>Stories and editorial from South Asian music and UK club culture</p></header>' +
      '<nav class="fx-nav" aria-label="Read sections">' + CATS.map(function (c) { return '<a href="#/read" data-jump="fx-' + c.toLowerCase() + '">' + c + " +</a>"; }).join("") + "</nav>" +
      top + sections + feature + "</div></div>";
  }
  function viewArticle(slug) {
    var x = POSTS.filter(function (q) { return q.slug === slug; })[0]; if (!x) return viewMissing();
    var s = function (n) { return A + "read/" + x.id + "-" + n + ".jpg"; };
    var cell = function (n, label, cls) { return '<figure class="jr-cell ' + (cls || "") + '"><div class="jr-h"><span>' + label + "</span><span>" + x.date + '</span></div><button type="button" data-zoom="' + s(n) + '" data-cap="' + esc(x.h + " · " + n) + '"><img src="' + s(n) + '" alt="' + esc("Slide " + n + " of the " + x.h + " carousel") + '" loading="lazy"></button>'; };
    var nexts = x.next.concat(POSTS.filter(function (q) { return q.slug !== slug; }).slice(0, 1).map(function (q) { return { k: "Read", href: "#/read/" + q.slug, t: q.h, img: A + "read/" + q.id + "-1.jpg" }; }));
    var nimg = { Listen: A + "listen/realist-artwork.webp", Rave: A + "rave/leicester-002.jpg", Wear: W + "migrant-music-tee-backprint.png?v=2", Watch: A + "watch/aisle-004.jpg" };
    return '<div class="page"><div class="wrap jr">' +
      '<div class="jr-top"><span>Daal &amp; Bass Read</span><nav>' + CATS.map(function (c) { return '<a href="#/read">' + c + "</a>"; }).join("") + "</nav></div>" +
      '<div class="jr-title"><span>Daal &amp; Bass</span><span>Read</span></div>' +
      '<div class="jr-grid">' +
      cell(1, x.topic, "jr-big") + '<figcaption><h1 tabindex="-1">' + esc(x.h) + "</h1><p>" + esc(x.p) + "</p></figcaption></figure>" +
      '<div class="jr-col">' + cell(2, "02") + "</figure>" +
      '<div class="jr-cell jr-quote"><div class="jr-h"><span>' + x.topic + "</span><span>" + x.date + "</span></div><p>" + esc(x.quote) + "</p></div></div>" +
      cell(3, "03") + "</figure>" + cell(4, "04") + "</figure>" +
      '<div class="jr-col jr-next">' + nexts.slice(0, 2).map(function (n) {
        return '<a class="jr-cell jr-small" href="' + n.href + '"><div class="jr-h"><span>' + n.k + '</span></div><img src="' + (n.img || nimg[n.k]) + '" alt="" loading="lazy"><span class="jr-cap">' + esc(n.t) + "</span></a>";
      }).join("") + "</div>" +
      "</div>" +
      '<div class="jr-band"><span>Daal &amp; Bass</span><span>' + esc(x.topic) + "</span></div>" +
      '<a class="jr-all" href="#/read">+ Show all stories</a>' +
      '<div class="jr-foot"><a href="https://www.instagram.com/p/' + x.id + '/" target="_blank" rel="noopener">Original carousel on Instagram +</a><span>Full article copy coming soon</span></div>' +
      "</div></div>";
  }

  /* ============================================================== INFO */
  var INFO = {
    about: ["About", "Who we are", "<p>Daal &amp; Bass is a Leicester-rooted music and culture platform with a record label. We bring South Asian artists and audiences into UK underground dance music: garage, grime, jungle, bass and Punjabi sounds.</p><p>We throw raves, release records, publish stories and film Aisle by Aisle, live sets among the shelves of a South Asian cash and carry.</p><p class=\"note\">Founder and team section to come.</p>"],
    contact: ["Contact", "Get in touch", "<p>General enquiries: <a href=\"mailto:info@daalandbass.com\">info@daalandbass.com</a></p><p>Separate addresses for bookings, press and orders to be confirmed.</p><p>Daal &amp; Bass Ltd, 84 High Street, Leicester LE1 5YP.</p>"],
    faq: ["FAQ", "Orders, delivery, events, music", "<h2>Can I return something?</h2><p>Yes, within 30 days of delivery, unworn with tags on. See <a href=\"#/returns\">Returns</a>.</p><h2>How do I get a refund on a ticket?</h2><p>We don’t sell tickets on this site. Refunds are handled by the platform you bought from, such as Dice, RA or Skiddle.</p><h2>How do I send you music?</h2><p>Use the <a class=\"out\" href=\"" + "https://forms.gle/QsTf2xPgKFc9ZQVYA" + "\" target=\"_blank\" rel=\"noopener\">demo form</a>.</p>"],
    shipping: ["Shipping", "Delivery", "<p>Delivery options and prices to be confirmed before launch.</p>"],
    returns: ["Returns", "Returns and refunds", "<p class=\"note\">Summary of the draft policy (1 Dec 2026). To be checked before launch.</p><ul><li>Return anything within 30 days of delivery, for any reason, including sale items.</li><li>Unworn, unwashed, tags on, original packaging.</li><li>You pay return postage unless it’s faulty or we sent the wrong thing.</li><li>Refunds within 14 days of receiving your return, to your original payment method.</li><li>Exchanges for a different size, sent free to UK addresses.</li><li>Faulty, damaged or wrong items: contact us within 30 days for a full refund including delivery.</li><li>Personalised items and gift cards can’t be returned unless faulty.</li><li>Event tickets are refunded by the ticket platform, not us.</li></ul>"],
    privacy: ["Privacy", "Your information", "<p>Draft privacy policy prepared. It goes into Shopify’s policy pages before launch.</p>"],
    terms: ["Terms", "Terms of sale", "<p>Draft terms of sale prepared. They go into Shopify’s policy pages before launch.</p>"]
  };
  function viewInfo(k) { var x = INFO[k]; return '<div class="page"><div class="wrap">' + verb(x[0], x[1]) + '<div class="prose">' + x[2] + "</div></div></div>"; }
  function viewMissing() { return '<div class="page"><div class="wrap">' + verb("Lost?", "That page isn’t here") + '<p class="lead"><a href="#/wear">Go to Wear</a> or <a href="#/">back home</a>.</p></div></div>'; }

  /* ============================================================ ROUTER */
  var view = document.getElementById("view");
  var lastPath = null, scroll = {}, firstRender = true;
  function parse() { var h = (location.hash || "#/").replace(/^#\/?/, ""); return h.split("/").filter(Boolean); }
  var TITLES = { "": "Home", wear: "Wear", rave: "Rave", listen: "Listen", watch: "Watch", read: "Read" };
  function render() {
    var parts = parse(), sec = parts[0] || "", sub = parts[1];
    clearInterval(heroTimer); clearInterval(clockT); setMenu(false);
    if (lastPath !== null) scroll[lastPath] = window.scrollY;
    var path = parts.join("/"), html, theme = sec || "home";
    if (sec === "") html = viewHome();
    else if (sec === "wear") html = sub ? viewProduct(sub) : viewWear();
    else if (sec === "rave") html = viewRave();
    else if (sec === "listen") html = viewListen();
    else if (sec === "watch") html = viewWatch(sub);
    else if (sec === "read") html = sub ? viewArticle(sub) : viewRead();
    else if (INFO[sec]) { html = viewInfo(sec); theme = "info"; }
    else { html = viewMissing(); theme = "info"; }
    document.body.setAttribute("data-section", theme);
    view.innerHTML = html;
    document.querySelectorAll(".pill a.v").forEach(function (a) { if (a.getAttribute("data-route") === sec) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    var t = TITLES[sec] || (INFO[sec] ? INFO[sec][0] : "Not found");
    if (sec === "wear" && sub && byId(sub)) t = byId(sub).title + ", " + byId(sub).colour;
    document.title = t + " · Daal & Bass (concept preview)";
    var back = lastPath && !sub && (lastPath.indexOf(sec + "/") === 0) && scroll[path] != null;
    window.scrollTo(0, back ? scroll[path] : 0);
    lastPath = path;
    if (!firstRender) { var h1 = view.querySelector("h1"); if (h1) h1.focus({ preventScroll: true }); }
    firstRender = false;
    if (sec === "") setupHero();
    if (sec === "wear" && sub && byId(sub)) { gal = { p: byId(sub), i: 0 }; showView(0); }
    runFlaps(view); startClock();
    if (["rave", "listen", "watch", "read", "wear"].indexOf(sec) > -1) stampPassport(sec);
  }

  /* London clock on boards */
  var clockT = null;
  function startClock() {
    var els = view.querySelectorAll("[data-clock]"); if (!els.length) return;
    var tick = function () {
      var s = new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" });
      els.forEach(function (e) { e.textContent = "Leicester " + s; });
    };
    tick(); clockT = setInterval(tick, 15000);
  }

  /* product gallery */
  var gal = null;
  function showView(i) {
    if (!gal) return; var n = gal.p.views.length; gal.i = (i + n) % n;
    var vw = gal.p.views[gal.i], st = document.getElementById("stage"); if (!st) return;
    st.innerHTML = '<span class="vlabel chip fill" style="background:#111;color:#fff;border-color:#111">' + esc(vw.label) + '</span><img src="' + vw.src + '" alt="' + esc(vw.alt) + '"' + (vw.small ? ' class="small"' : "") + '><span class="zoomhint">Tap to enlarge</span>';
    st.setAttribute("data-zoom", vw.src); st.setAttribute("data-cap", gal.p.title + " · " + vw.label);
    document.querySelectorAll(".thumbs button").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-view") === gal.i)); });
  }

  /* passport stamps (kept in this browser only) */
  var STAMP = { rave: ["#ffb400", "-9deg"], listen: ["#ff4b4b", "7deg"], watch: ["#6fa8ff", "-4deg"], read: ["#5fd38b", "11deg"], wear: ["#ffd200", "-13deg"] };
  function getStamps() { try { return JSON.parse(localStorage.getItem("dnb-passport") || "{}"); } catch (e) { return {}; } }
  function stampPassport(sec) {
    var s = getStamps(); if (s[sec]) return;
    s[sec] = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
    try { localStorage.setItem("dnb-passport", JSON.stringify(s)); } catch (e) {}
    drawPassport(sec);
  }
  function drawPassport(fresh) {
    var s = getStamps(), keys = ["rave", "listen", "watch", "read", "wear"], got = keys.filter(function (k) { return s[k]; }).length;
    document.getElementById("passport").innerHTML = '<div class="ph"><b>Passport</b><span>' + got + " of 5 stamps</span></div>" +
      '<div class="stamps">' + keys.map(function (k) {
        return s[k] ? '<span class="stamp got" style="--sc:' + STAMP[k][0] + ";--r:" + STAMP[k][1] + (k === fresh ? "" : ";animation:none") + '"><span><b>' + k + "</b>" + s[k] + "</span></span>"
          : '<span class="stamp">' + k + "</span>";
      }).join("") + "</div>" +
      "<p>" + (got === 5 ? "Early access unlocked." : "Stamps unlock early access to drops.") + "</p>";
  }

  /* globe mark in the footer */
  (function () {
    var el = document.getElementById("footGlobe"); var vid = document.createElement("video");
    var safari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    if (REDUCE || safari || !(vid.canPlayType && vid.canPlayType('video/webm; codecs="vp9"'))) { el.innerHTML = '<img src="' + A + 'identity/globe.png" alt="" style="filter:invert(1)">'; return; }
    el.innerHTML = '<video autoplay loop muted playsinline aria-hidden="true" src="' + A + 'identity/daal-globe-white.webm"></video>';
  })();

  /* basket (preview, in memory) */
  var bag = [];
  function updateBag() {
    document.getElementById("bagCount").textContent = bag.length;
    document.getElementById("mmCount").textContent = bag.length;
    document.getElementById("bagItems").innerHTML = bag.length ? bag.map(function (id, k) {
      var p = byId(id);
      return '<div class="item"><img src="' + p.views[0].src + '" alt=""><div><strong>' + esc(p.title) + '</strong><br><span class="note">' + p.colour + " · " + CAT[p.cat] + ' · ' + gbp(PRICE[p.cat]) + '</span></div><button data-remove="' + k + '">Remove</button></div>';
    }).join("") + '<p class="bag-total"><span>Total</span><span>' + gbp(bag.reduce(function (s, id) { return s + PRICE[byId(id).cat]; }, 0)) + '</span></p>' : '<p class="note">Your basket is empty. <a href="#/wear" data-closebag>Go to Wear</a></p>';
  }
  var lastFocus = null;
  function openBag(open) {
    var d = document.getElementById("drawer");
    d.classList.toggle("open", open); d.setAttribute("aria-hidden", String(!open));
    document.getElementById("scrim").classList.toggle("on", open);
    if (open) { lastFocus = document.activeElement; document.getElementById("drawerClose").focus(); } else if (lastFocus) lastFocus.focus();
  }
  var toastT;
  function toast(m) { var t = document.getElementById("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 3800); }
  function openLB(src, cap) {
    var lb = document.getElementById("lightbox"), img = document.getElementById("lbImg");
    img.src = src; img.alt = cap || ""; img.className = "fit";
    document.getElementById("lbCap").textContent = cap || ""; document.getElementById("lbFit").textContent = "Actual size";
    lastFocus = document.activeElement; lb.hidden = false; document.getElementById("lbClose").focus();
  }
  function closeLB() { document.getElementById("lightbox").hidden = true; if (lastFocus) lastFocus.focus(); }

  /* ============================================================ EVENTS */
  document.addEventListener("click", function (e) {
    if (e.target.closest("#menuBtn")) { setMenu(!document.body.classList.contains("menu-open")); return; }
    if (e.target.closest("#mmBag")) { setMenu(false); openBag(true); return; }
    var wf = e.target.closest("[data-wfilter]");
    if (wf) { filterState = wf.getAttribute("data-wfilter"); setMenu(false); if (parse()[0] === "wear" && !parse()[1]) { e.preventDefault(); render(); window.scrollTo(0, 0); } return; }
    if (e.target.closest("#mmenu a")) { setMenu(false); }
    var j = e.target.closest("[data-jump]");
    if (j) { e.preventDefault(); var el = document.getElementById(j.getAttribute("data-jump")); if (el) el.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "center" }); return; }
    var t = e.target.closest("[data-filter],[data-lfilter],[data-fxall],[data-track],[data-view],[data-add],[data-remove],[data-zoom],#playBtn,#bagBtn,#drawerClose,#scrim,#lbClose,#lbFit,[data-closebag],#checkoutBtn");
    if (!t) return;
    if (t.hasAttribute("data-filter")) {
      filterState = t.getAttribute("data-filter");
      var tmp = document.createElement("div"); tmp.innerHTML = collectionBlock(filterState);
      document.querySelector(".filters").replaceWith(tmp.firstChild); document.getElementById("grid").replaceWith(tmp.lastChild);
      var again = document.querySelector('[data-filter="' + filterState + '"]'); if (again) again.focus(); return;
    }
    if (t.hasAttribute("data-lfilter")) { listenFilter = t.getAttribute("data-lfilter"); var y = window.scrollY; view.innerHTML = viewListen(); window.scrollTo(0, y); var f = view.querySelector('[data-lfilter="' + listenFilter + '"]'); if (f) f.focus(); return; }
    if (t.hasAttribute("data-fxall")) { var c = t.getAttribute("data-fxall"); fxOpen[c] = !fxOpen[c]; var yy = window.scrollY; view.innerHTML = viewRead(); window.scrollTo(0, yy); var bb = view.querySelector('[data-fxall="' + c + '"]'); if (bb) bb.focus(); return; }
    if (t.hasAttribute("data-track")) { nowTrack = +t.getAttribute("data-track"); document.getElementById("svNow").textContent = "0" + (nowTrack + 1) + ". " + TRACKS[nowTrack].toUpperCase(); view.querySelectorAll("[data-track]").forEach(function (x) { x.setAttribute("aria-pressed", String(+x.getAttribute("data-track") === nowTrack)); }); var d = document.getElementById("disc"); if (d && !REDUCE) { d.classList.remove("spin"); void d.offsetWidth; d.classList.add("spin"); } return; }
    if (t.hasAttribute("data-view")) { showView(+t.getAttribute("data-view")); return; }
    if (t.hasAttribute("data-add")) { bag.push(t.getAttribute("data-add")); updateBag(); toast("Added in preview mode. Checkout is not connected in this concept."); return; }
    if (t.hasAttribute("data-remove")) { bag.splice(+t.getAttribute("data-remove"), 1); updateBag(); document.getElementById("drawerClose").focus(); return; }
    if (t.hasAttribute("data-zoom")) { openLB(t.getAttribute("data-zoom"), t.getAttribute("data-cap")); return; }
    if (t.id === "playBtn") {
      var id = t.getAttribute("data-yt");
      if (location.protocol === "file:") { window.open("https://www.youtube.com/watch?v=" + id, "_blank", "noopener"); toast("Opened on YouTube. In-page playback needs the site served from a web address (see README)."); return; }
      document.getElementById("player").innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="Aisle by Aisle episode player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      return;
    }
    if (t.id === "bagBtn") { openBag(true); return; }
    if (t.id === "drawerClose" || t.id === "scrim" || t.hasAttribute("data-closebag")) { openBag(false); return; }
    if (t.id === "checkoutBtn") { toast("Checkout is not connected. In production this goes to Shopify checkout."); return; }
    if (t.id === "lbClose") { closeLB(); return; }
    if (t.id === "lbFit") { var im = document.getElementById("lbImg"); var fit = im.classList.toggle("fit"); t.textContent = fit ? "Actual size" : "Fit to screen"; }
  });
  document.getElementById("lightbox").addEventListener("click", function (e) { if (e.target.classList.contains("pane")) closeLB(); });
  document.getElementById("signup").addEventListener("submit", function (e) { e.preventDefault(); toast("Preview only: nothing was sent. In production this is the Klaviyo sign-up."); });

  document.addEventListener("keydown", function (e) {
    var lb = document.getElementById("lightbox"), parts = parse();
    if (e.key === "Escape") {
      if (document.body.classList.contains("menu-open")) { setMenu(false); document.getElementById("menuBtn").focus(); return; }
      if (!lb.hidden) { closeLB(); return; }
      if (document.getElementById("drawer").classList.contains("open")) { openBag(false); return; }
      if (parts[0] === "wear" && parts[1]) { location.hash = "#/wear"; return; }
      if (parts[0] === "read" && parts[1]) { location.hash = "#/read"; return; }
    }
    if (gal && parts[0] === "wear" && parts[1] && lb.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      if (e.key === "ArrowRight") { showView(gal.i + 1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { showView(gal.i - 1); e.preventDefault(); }
    }
    if (e.key === "Tab" && document.getElementById("drawer").classList.contains("open")) {
      var f = document.getElementById("drawer").querySelectorAll("button, a[href]"); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { f[f.length - 1].focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { f[0].focus(); e.preventDefault(); }
    }
  });

  window.addEventListener("hashchange", render);
  updateBag(); drawPassport(); render();
})();
