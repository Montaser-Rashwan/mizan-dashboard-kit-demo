// Mizan -> Figma importer. Builds colour variables (Light + Dark modes) and text styles.
// Load tokens.json next to this file, or keep the embedded copy below.
const TOKENS = {"$schema": "https://tr.designtokens.org/format/", "$description": "Mizan — Arabic RTL dashboard kit. Two designed themes, no inversion.", "color": {"light": {"bg": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9569, 0.9686, 0.9647], "alpha": 1, "hex": "#F4F7F6"}}, "bg/subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9255, 0.949, 0.9412], "alpha": 1, "hex": "#ECF2F0"}}, "surface": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [1.0, 1.0, 1.0], "alpha": 1, "hex": "#FFFFFF"}}, "surface/raised": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9725, 0.9843, 0.9804], "alpha": 1, "hex": "#F8FBFA"}}, "surface/sunken": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9333, 0.9569, 0.949], "alpha": 1, "hex": "#EEF4F2"}}, "line": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.8784, 0.9098, 0.902], "alpha": 1, "hex": "#E0E8E6"}}, "line/strong": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.8, 0.8471, 0.8353], "alpha": 1, "hex": "#CCD8D5"}}, "text/primary": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.051, 0.0863, 0.0824], "alpha": 1, "hex": "#0D1615"}}, "text/muted": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.3412, 0.4118, 0.4039], "alpha": 1, "hex": "#576967"}}, "text/subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.4118, 0.4784, 0.4706], "alpha": 1, "hex": "#697A78"}}, "text/inverse": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [1.0, 1.0, 1.0], "alpha": 1, "hex": "#FFFFFF"}}, "brand/default": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0549, 0.4863, 0.4], "alpha": 1, "hex": "#0E7C66"}}, "brand/hover": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0431, 0.4157, 0.3412], "alpha": 1, "hex": "#0B6A57"}}, "brand/on-brand": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [1.0, 1.0, 1.0], "alpha": 1, "hex": "#FFFFFF"}}, "brand/subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.8941, 0.9569, 0.9373], "alpha": 1, "hex": "#E4F4EF"}}, "brand/on-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0392, 0.3529, 0.2902], "alpha": 1, "hex": "#0A5A4A"}}, "status/success": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0588, 0.4824, 0.3098], "alpha": 1, "hex": "#0F7B4F"}}, "status/success-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.8902, 0.9608, 0.9216], "alpha": 1, "hex": "#E3F5EB"}}, "status/on-success": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0392, 0.3529, 0.2275], "alpha": 1, "hex": "#0A5A3A"}}, "status/warning": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.6392, 0.3843, 0.0392], "alpha": 1, "hex": "#A3620A"}}, "status/warning-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9922, 0.949, 0.8745], "alpha": 1, "hex": "#FDF2DF"}}, "status/on-warning": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.4706, 0.2784, 0.0196], "alpha": 1, "hex": "#784705"}}, "status/danger": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.749, 0.2275, 0.1804], "alpha": 1, "hex": "#BF3A2E"}}, "status/danger-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9882, 0.9176, 0.9059], "alpha": 1, "hex": "#FCEAE7"}}, "status/on-danger": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.5529, 0.1647, 0.1294], "alpha": 1, "hex": "#8D2A21"}}, "status/info": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.1059, 0.3843, 0.7686], "alpha": 1, "hex": "#1B62C4"}}, "status/info-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9098, 0.9412, 0.9882], "alpha": 1, "hex": "#E8F0FC"}}, "status/on-info": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0784, 0.2902, 0.6039], "alpha": 1, "hex": "#144A9A"}}}, "dark": {"bg": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0314, 0.051, 0.051], "alpha": 1, "hex": "#080D0D"}}, "bg/subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0431, 0.0706, 0.0706], "alpha": 1, "hex": "#0B1212"}}, "surface": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0588, 0.0902, 0.0902], "alpha": 1, "hex": "#0F1717"}}, "surface/raised": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0745, 0.1137, 0.1137], "alpha": 1, "hex": "#131D1D"}}, "surface/sunken": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0941, 0.1412, 0.1373], "alpha": 1, "hex": "#182423"}}, "line": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.1333, 0.1882, 0.1804], "alpha": 1, "hex": "#22302E"}}, "line/strong": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.1843, 0.2588, 0.2471], "alpha": 1, "hex": "#2F423F"}}, "text/primary": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9137, 0.9451, 0.9373], "alpha": 1, "hex": "#E9F1EF"}}, "text/muted": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.6039, 0.6784, 0.6667], "alpha": 1, "hex": "#9AADAA"}}, "text/subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.4863, 0.5608, 0.549], "alpha": 1, "hex": "#7C8F8C"}}, "text/inverse": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0235, 0.1255, 0.102], "alpha": 1, "hex": "#06201A"}}, "brand/default": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.1843, 0.7725, 0.6196], "alpha": 1, "hex": "#2FC59E"}}, "brand/hover": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.2902, 0.8392, 0.6941], "alpha": 1, "hex": "#4AD6B1"}}, "brand/on-brand": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0157, 0.1412, 0.1098], "alpha": 1, "hex": "#04241C"}}, "brand/subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0627, 0.1922, 0.1647], "alpha": 1, "hex": "#10312A"}}, "brand/on-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.4549, 0.8902, 0.7647], "alpha": 1, "hex": "#74E3C3"}}, "status/success": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.2039, 0.8275, 0.6], "alpha": 1, "hex": "#34D399"}}, "status/success-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0549, 0.1647, 0.1333], "alpha": 1, "hex": "#0E2A22"}}, "status/on-success": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.4902, 0.9059, 0.7333], "alpha": 1, "hex": "#7DE7BB"}}, "status/warning": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9373, 0.7098, 0.1686], "alpha": 1, "hex": "#EFB52B"}}, "status/warning-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.1725, 0.1412, 0.0745], "alpha": 1, "hex": "#2C2413"}}, "status/on-warning": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9647, 0.8157, 0.451], "alpha": 1, "hex": "#F6D073"}}, "status/danger": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9569, 0.4667, 0.4235], "alpha": 1, "hex": "#F4776C"}}, "status/danger-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.1804, 0.098, 0.0902], "alpha": 1, "hex": "#2E1917"}}, "status/on-danger": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9843, 0.6549, 0.6235], "alpha": 1, "hex": "#FBA79F"}}, "status/info": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.3804, 0.6471, 0.9725], "alpha": 1, "hex": "#61A5F8"}}, "status/info-subtle": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.0784, 0.1412, 0.2314], "alpha": 1, "hex": "#14243B"}}, "status/on-info": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.6588, 0.7961, 0.9882], "alpha": 1, "hex": "#A8CBFC"}}}, "chart": {"chart-1": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.1843, 0.7725, 0.6196], "alpha": 1, "hex": "#2FC59E"}}, "chart-2": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.8784, 0.6431, 0.2902], "alpha": 1, "hex": "#E0A44A"}}, "chart-3": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.3804, 0.6471, 0.9725], "alpha": 1, "hex": "#61A5F8"}}, "chart-4": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.651, 0.5451, 0.9412], "alpha": 1, "hex": "#A68BF0"}}, "chart-5": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.9333, 0.498, 0.4784], "alpha": 1, "hex": "#EE7F7A"}}, "chart-6": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.3922, 0.7608, 0.7412], "alpha": 1, "hex": "#64C2BD"}}}}, "typography": {"font-family": {"$type": "fontFamily", "$value": ["IBM Plex Sans Arabic", "system-ui", "sans-serif"]}, "body": {"$type": "typography", "$value": {"fontFamily": "IBM Plex Sans Arabic", "fontSize": "14px", "fontWeight": 400, "lineHeight": 1.75, "letterSpacing": "0px"}}, "body-sm": {"$type": "typography", "$value": {"fontFamily": "IBM Plex Sans Arabic", "fontSize": "13px", "fontWeight": 400, "lineHeight": 1.7, "letterSpacing": "0px"}}, "caption": {"$type": "typography", "$value": {"fontFamily": "IBM Plex Sans Arabic", "fontSize": "12px", "fontWeight": 400, "lineHeight": 1.6, "letterSpacing": "0px"}}, "label": {"$type": "typography", "$value": {"fontFamily": "IBM Plex Sans Arabic", "fontSize": "12px", "fontWeight": 600, "lineHeight": 1.4, "letterSpacing": "0px"}}, "heading-3": {"$type": "typography", "$value": {"fontFamily": "IBM Plex Sans Arabic", "fontSize": "16px", "fontWeight": 600, "lineHeight": 1.45, "letterSpacing": "0px"}}, "heading-2": {"$type": "typography", "$value": {"fontFamily": "IBM Plex Sans Arabic", "fontSize": "20px", "fontWeight": 600, "lineHeight": 1.4, "letterSpacing": "0px"}}, "heading-1": {"$type": "typography", "$value": {"fontFamily": "IBM Plex Sans Arabic", "fontSize": "26px", "fontWeight": 600, "lineHeight": 1.35, "letterSpacing": "0px"}}, "metric": {"$type": "typography", "$value": {"fontFamily": "IBM Plex Sans Arabic", "fontSize": "30px", "fontWeight": 600, "lineHeight": 1.2, "letterSpacing": "0px"}}}, "radius": {"xs": {"$type": "dimension", "$value": "4px"}, "sm": {"$type": "dimension", "$value": "6px"}, "md": {"$type": "dimension", "$value": "10px"}, "lg": {"$type": "dimension", "$value": "14px"}, "xl": {"$type": "dimension", "$value": "18px"}}, "spacing": {"1": {"$type": "dimension", "$value": "4px"}, "2": {"$type": "dimension", "$value": "8px"}, "3": {"$type": "dimension", "$value": "12px"}, "4": {"$type": "dimension", "$value": "16px"}, "5": {"$type": "dimension", "$value": "20px"}, "6": {"$type": "dimension", "$value": "24px"}, "8": {"$type": "dimension", "$value": "32px"}, "10": {"$type": "dimension", "$value": "40px"}}};

function rgb(hex) {
  const h = hex.replace('#', '');
  return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 };
}

async function buildColors() {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  let col = collections.find((c) => c.name === 'Mizan');
  if (!col) col = figma.variables.createVariableCollection('Mizan');

  // The first mode is the default one; that is Light. Renaming is safe on every plan.
  const lightNamed = col.modes.find((m) => m.name === 'Light');
  const lightModeId = lightNamed ? lightNamed.modeId : col.modes[0].modeId;
  if (!lightNamed) {
    try {
      col.renameMode(lightModeId, 'Light');
    } catch (e) {
      // keep the default name; the values are what matter
    }
  }

  // Build every colour variable with its Light value first, so a failure further
  // down (for example adding a second mode on a free plan) never leaves the
  // collection empty. Existing variables in the Mizan collection are reused and
  // their values updated instead of duplicated.
  const existing = await figma.variables.getLocalVariablesAsync('COLOR');
  const names = Object.keys(TOKENS.color.light);
  let made = 0;
  const vars = {};
  for (const name of names) {
    let v = existing.find((x) => x.name === name && x.variableCollectionId === col.id);
    if (!v) {
      v = figma.variables.createVariable(name, col, 'COLOR');
      made++;
    }
    vars[name] = v;
    v.setValueForMode(lightModeId, rgb(TOKENS.color.light[name].$value.hex));
  }

  // Dark is a second mode in the same collection. Figma Free allows one mode per
  // collection, so addMode throws there; carry on with Light only.
  let darkModeId = null;
  try {
    const darkNamed = col.modes.find((m) => m.name === 'Dark');
    darkModeId = darkNamed ? darkNamed.modeId : col.addMode('Dark');
  } catch (e) {
    darkModeId = null;
  }
  if (darkModeId) {
    for (const name of names) {
      const dark = (TOKENS.color.dark[name] || TOKENS.color.light[name]).$value.hex;
      vars[name].setValueForMode(darkModeId, rgb(dark));
    }
  }

  return { made, total: names.length, dark: !!darkModeId };
}

const IBM = 'IBM Plex Sans Arabic';

async function buildType() {
  const styles = await figma.getLocalTextStylesAsync();
  let made = 0;
  let skipped = 0;
  for (const [name, def] of Object.entries(TOKENS.typography)) {
    if (!def.$value || !def.$value.fontSize) continue;
    const styleName = 'Mizan/' + name;
    let s = styles.find((x) => x.name === styleName);
    const isNew = !s;
    if (isNew) {
      s = figma.createTextStyle();
      s.name = styleName;
    }

    // Pick the font: IBM Plex Sans Arabic when it is available, otherwise the
    // file's default (Inter). Either way it has to be loaded before the style
    // can be written to.
    const wantStyle = def.$value.fontWeight >= 600 ? 'SemiBold' : 'Regular';
    let target = { family: IBM, style: wantStyle };
    if (!FONT_OK[wantStyle]) {
      target = FONT_OK.InterRegular ? { family: 'Inter', style: 'Regular' } : s.fontName || null;
    }

    let loaded = false;
    if (target) {
      try {
        await figma.loadFontAsync(target);
        loaded = true;
      } catch (e) {
        loaded = false;
      }
    }
    if (!loaded) {
      skipped++;
      if (isNew) {
        try {
          s.remove();
        } catch (e) {}
      }
      continue;
    }

    // An existing style may still sit on another font; load that too before writing.
    if (s.fontName && (s.fontName.family !== target.family || s.fontName.style !== target.style)) {
      try {
        await figma.loadFontAsync(s.fontName);
      } catch (e) {}
    }

    try {
      s.fontName = target;
      s.fontSize = parseInt(def.$value.fontSize, 10);
      s.lineHeight = { unit: 'PERCENT', value: Math.round(Number(def.$value.lineHeight) * 100) };
      s.letterSpacing = { unit: 'PIXELS', value: 0 };
      if (isNew) made++;
    } catch (e) {
      skipped++;
      if (isNew) {
        try {
          s.remove();
        } catch (e2) {}
      }
    }
  }
  return { made, skipped };
}

const FONT_OK = { Regular: false, SemiBold: false, InterRegular: false };

async function loadFonts() {
  for (const style of ['Regular', 'SemiBold']) {
    try {
      await figma.loadFontAsync({ family: IBM, style });
      FONT_OK[style] = true;
    } catch (e) {
      FONT_OK[style] = false;
    }
  }
  // Fallback for files without IBM Plex Sans Arabic: Figma's default font.
  try {
    await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
    FONT_OK.InterRegular = true;
  } catch (e) {
    FONT_OK.InterRegular = false;
  }
}

(async () => {
  try {
    await loadFonts();
    const colors = await buildColors();
    const types = await buildType();
    const fontNote = FONT_OK.Regular ? '' : FONT_OK.InterRegular ? ' (IBM Plex Sans Arabic not installed here, text styles use Inter; install it for the intended result)' : '';
    const skipNote = types.skipped ? ' ' + types.skipped + ' text styles skipped: font not available.' : '';
    const darkNote = colors.dark ? '' : ' (Dark mode needs a paid Figma plan)';
    const modeNote = colors.dark ? 'Light + Dark' : 'Light only';
    figma.notify(
      'Mizan: ' + colors.total + ' colour variables (' + colors.made + ' new, ' + modeNote + ') and ' + types.made + ' text styles added.' + skipNote + darkNote + fontNote,
      { timeout: 12000 }
    );
  } catch (e) {
    figma.notify('Mizan failed: ' + e.message, { error: true, timeout: 10000 });
  }
  figma.closePlugin();
})();
