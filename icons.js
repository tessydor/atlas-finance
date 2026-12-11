// Atlas Finance - pixel-art icons in a late-1990s style
// Each icon is a 16 x 16 grid. Every letter is one pixel, coloured from the icon's palette;
// a dot is an empty pixel. pixelIcon() turns a grid into a small SVG picture.

const pixelArt = {
  skyline: {
    palette: { k: "#1b2433", b: "#2a6fc4", y: "#ffd66e", g: "#7fa8e0" },
    rows: [
      "................",
      ".......kkkk.....",
      ".......kbbk.....",
      ".......kbyk.....",
      ".......kbbk.....",
      "..kkkk.kybk.....",
      "..kbbk.kbbk.kkk.",
      "..kbyk.kbyk.kbk.",
      "..kbbk.kbbk.kyk.",
      "..kybk.kybk.kbk.",
      "..kbbk.kbbk.kyk.",
      "..kbyk.kbyk.kbk.",
      "..kbbk.kbbk.kbk.",
      ".kkkkkkkkkkkkkk.",
      ".kggggggggggggk.",
      ".kkkkkkkkkkkkkk."
    ]
  },
  computer: {
    palette: { k: "#1b2433", g: "#d9d4c7", d: "#0e1a2b", o: "#f0763f" },
    rows: [
      "................",
      ".kkkkkkkkkkkkkk.",
      ".kggggggggggggk.",
      ".kgkkkkkkkkkkgk.",
      ".kgkdddddddokgk.",
      ".kgkddddddodkgk.",
      ".kgkdddddoddkgk.",
      ".kgkddododddkgk.",
      ".kgkdododdddkgk.",
      ".kgkodddddddkgk.",
      ".kgkkkkkkkkkkgk.",
      ".kggggggggggggk.",
      ".kkkkkkkkkkkkkk.",
      "......kggk......",
      "....kkkkkkkk....",
      "................"
    ]
  },
  capitol: {
    palette: { k: "#1b2433", t: "#1a9e8f", w: "#ffffff", l: "#8fd3c9" },
    rows: [
      "................",
      ".......kk.......",
      ".....kkttkk.....",
      "...kkttttttkk...",
      ".kkttttttttttkk.",
      ".kkkkkkkkkkkkkk.",
      "..kw.kw..kw.kw..",
      "..kw.kw..kw.kw..",
      "..kw.kw..kw.kw..",
      "..kw.kw..kw.kw..",
      "..kw.kw..kw.kw..",
      ".kkkkkkkkkkkkkk.",
      "kttttttttttttttk",
      "kllllllllllllllk",
      "kkkkkkkkkkkkkkkk",
      "................"
    ]
  },
  goldbars: {
    palette: { k: "#1b2433", y: "#ffe08a", g: "#d9a404" },
    rows: [
      "................",
      "................",
      "................",
      "................",
      "....kkkkkkkk....",
      "...kyyyyyyyyk...",
      "..kggggggggggk..",
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkkk.",
      "kyyyyyykkyyyyyyk",
      "kggggggkkggggggk",
      "kggggggkkggggggk",
      "kkkkkkkkkkkkkkkk",
      "................",
      "................",
      "................"
    ]
  },
  piggy: {
    palette: { k: "#1b2433", p: "#e9a0c2", n: "#c4588a", y: "#ffd66e" },
    rows: [
      "................",
      "........kk......",
      ".......kyyk.....",
      "........kk......",
      ".....kkkkkkk....",
      "...kkpppppppkk..",
      "..kpppppppppppk.",
      ".kpppkppppppppkk",
      "kkppppppppppppnk",
      "k.kpppppppppppnk",
      "...kppppppppppk.",
      "....kpppppppk...",
      "....kpk...kpk...",
      "....kkk...kkk...",
      "................",
      "................"
    ]
  },
  bill: {
    palette: { k: "#1b2433", c: "#5025d0", l: "#d9cffb", d: "#5025d0" },
    rows: [
      "................",
      "................",
      "................",
      "kkkkkkkkkkkkkkkk",
      "kcccccccccccccck",
      "kcllllllllllllck",
      "kcllllldklllllck",
      "kcllllddddllllck",
      "kclllldkllllllck",
      "kcllllldddllllck",
      "kclllllllkdlllck",
      "kcllllddddllllck",
      "kclllllkdlllllck",
      "kcllllllllllllck",
      "kcccccccccccccck",
      "kkkkkkkkkkkkkkkk"
    ]
  },
  bookmark: {
    palette: { k: "#1b2433", r: "#d0522d" },
    rows: [
      "................",
      "....kkkkkkkk....",
      "....krrrrrrk....",
      "....krrrrrrk....",
      "....krrrrrrk....",
      "....krrrrrrk....",
      "....krrrrrrk....",
      "....krrrrrrk....",
      "....krrrrrrk....",
      "....krrrrrrk....",
      "....krrkkrrk....",
      "....krk..krk....",
      "....kk....kk....",
      "................",
      "................",
      "................"
    ]
  },
  medal: {
    palette: { k: "#1b2433", r: "#2f6fdb", y: "#ffd66e", g: "#d9a404" },
    rows: [
      "................",
      "...kkk....kkk...",
      "...krrk..krrk...",
      "....krrkkrrk....",
      ".....krrrrk.....",
      "......kkkk......",
      ".....kggggk.....",
      "....kgyyyygk....",
      "...kgyyggyygk...",
      "...kgyggggygk...",
      "...kgyggggygk...",
      "...kgyyggyygk...",
      "....kgyyyygk....",
      ".....kggggk.....",
      "......kkkk......",
      "................"
    ]
  },
  sprout: {
    palette: { k: "#1b2433", g: "#3a9d4f", l: "#8fd17c", b: "#8a5a2b" },
    rows: [
      "................",
      "................",
      "..kkk.....kkk...",
      ".kllgk...kglk...",
      ".klllgk.kgllk...",
      "..kllgkkgllk....",
      "...kkgkkgkk.....",
      ".....kggk.......",
      "......kgk.......",
      "......kgk.......",
      "...kkkkkkkkk....",
      "...kbbbbbbbk....",
      "....kbbbbbk.....",
      "....kbbbbbk.....",
      ".....kkkkk......",
      "................"
    ]
  },
  shield: {
    palette: { k: "#1b2433", b: "#2f6fdb", w: "#dbe7fb" },
    rows: [
      "................",
      "..kkkkkkkkkkkk..",
      "..kbbbbbbbbbbk..",
      "..kbwwbbbbbbbk..",
      "..kbwbbbbbbbbk..",
      "..kbbbbbbbbbbk..",
      "..kbbbbbbbbbbk..",
      "..kbbbbbbbbbbk..",
      "...kbbbbbbbbk...",
      "...kbbbbbbbbk...",
      "....kbbbbbbk....",
      ".....kbbbbk.....",
      "......kbbk......",
      ".......kk.......",
      "................",
      "................"
    ]
  },
  bounce: {
    palette: { k: "#1b2433", o: "#d0522d" },
    rows: [
      "................",
      "...........kk...",
      "..........kook..",
      ".........koook..",
      "........kook.k..",
      "..k....kook.....",
      ".kok..kook......",
      ".kook.kok.......",
      "..kookook.......",
      "...koook........",
      "....kok.........",
      ".....k..........",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  newspaper: {
    palette: { k: "#1b2433", w: "#fffdf7", t: "#8a96a8", p: "#7fa8e0" },
    rows: [
      "................",
      "..kkkkkkkkkkkk..",
      "..kwwwwwwwwwwk..",
      "..kwkkkkkkkkwk..",
      "..kwwwwwwwwwwk..",
      "..kwttttttttwk..",
      "..kwwwwwwwwwwk..",
      "..kwppppwtttwk..",
      "..kwppppwwwwwk..",
      "..kwppppwtttwk..",
      "..kwwwwwwwwwwk..",
      "..kwttttttttwk..",
      "..kwwwwwwwwwwk..",
      "..kwttttwtttwk..",
      "..kkkkkkkkkkkk..",
      "................"
    ]
  },
  coin: {
    palette: { k: "#1b2433", o: "#d9a404", y: "#ffd66e", d: "#8a6500" },
    rows: [
      "................",
      ".....kkkkkk.....",
      "...kkooooookk...",
      "..koyyyyyyyyok..",
      ".koyyyyddyyyyok.",
      ".koyyddddddyyok.",
      ".koyddyyyyyyyok.",
      ".koyyddddddyyok.",
      ".koyyyyyyyddyok.",
      ".koyyddddddyyok.",
      ".koyyyyddyyyyok.",
      ".koyyyyyyyyyyok.",
      "..kooooooooook..",
      "...kkooooookk...",
      ".....kkkkkk.....",
      "................"
    ]
  }
};

// Returns an SVG picture of an icon, for example pixelIcon("piggy", 40).
// Icons are decoration next to words, so screen readers skip them (aria-hidden).
function pixelIcon(name, size) {
  const art = pixelArt[name];
  let pixels = "";
  for (let y = 0; y < art.rows.length; y++) {
    for (let x = 0; x < art.rows[y].length; x++) {
      const letter = art.rows[y][x];
      if (letter !== ".") {
        pixels += `<rect x="${x}" y="${y}" width="1" height="1" fill="${art.palette[letter]}"/>`;
      }
    }
  }
  return `<svg class="pixel-icon" viewBox="0 0 16 16" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${pixels}</svg>`;
}
