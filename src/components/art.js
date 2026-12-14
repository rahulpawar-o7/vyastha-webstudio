import { raw } from '../lib/html.js';

// Concept artwork: each mockup is hand-built SVG (no stock images, no screenshots of real sites).
// They depict fictional brands. Text inside is deliberately free of prices, percentages and numbers.

const chrome = (bg, fg) => `
  <rect width="800" height="500" rx="14" fill="${bg}"/>
  <rect width="800" height="34" rx="14" fill="${fg}" fill-opacity=".07"/>
  <rect y="20" width="800" height="14" fill="${fg}" fill-opacity=".07"/>
  <circle cx="22" cy="17" r="5" fill="${fg}" fill-opacity=".25"/><circle cx="40" cy="17" r="5" fill="${fg}" fill-opacity=".25"/><circle cx="58" cy="17" r="5" fill="${fg}" fill-opacity=".25"/>
  <rect x="250" y="8" width="300" height="18" rx="9" fill="${fg}" fill-opacity=".09"/>`;

function loomhouse(p) {
  const { bg, fg, accent } = p.palette;
  return `<svg viewBox="0 0 800 500" role="img" aria-label="Concept artwork: a storefront homepage for a fictional textile brand called Loomhouse" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="lh-stripe" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><rect width="16" height="16" fill="${accent}"/><rect width="7" height="16" fill="#F4EFE6" fill-opacity=".28"/></pattern>
    <pattern id="lh-check" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#27406B"/><rect width="11" height="11" fill="#F4EFE6" fill-opacity=".22"/><rect x="11" y="11" width="11" height="11" fill="#F4EFE6" fill-opacity=".22"/></pattern>
    <pattern id="lh-weave" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#D9A441"/><path d="M0 7h14M7 0v14" stroke="#7A4E12" stroke-opacity=".45" stroke-width="2"/></pattern>
  </defs>
  ${chrome(bg, fg)}
  <text x="40" y="76" font-family="Georgia,'Times New Roman',serif" font-size="22" font-weight="700" fill="${fg}">Loomhouse</text>
  <g fill="${fg}" fill-opacity=".55" font-family="DM Sans,system-ui,sans-serif" font-size="12"><text x="470" y="74">Shop</text><text x="518" y="74">Makers</text><text x="580" y="74">Journal</text></g>
  <rect x="700" y="58" width="62" height="24" rx="12" fill="${accent}"/><text x="731" y="74" text-anchor="middle" font-family="DM Sans,system-ui,sans-serif" font-size="11" font-weight="700" fill="#fff">Bag</text>
  <text x="40" y="168" font-family="Georgia,'Times New Roman',serif" font-size="44" font-weight="700" fill="${fg}">Woven slowly.</text>
  <text x="40" y="218" font-family="Georgia,'Times New Roman',serif" font-size="44" font-style="italic" fill="${accent}">Worn for years.</text>
  <rect x="40" y="250" width="270" height="9" rx="4.5" fill="${fg}" fill-opacity=".22"/><rect x="40" y="270" width="220" height="9" rx="4.5" fill="${fg}" fill-opacity=".22"/>
  <rect x="40" y="306" width="132" height="40" rx="20" fill="${fg}"/><text x="106" y="331" text-anchor="middle" font-family="DM Sans,system-ui,sans-serif" font-size="13" font-weight="700" fill="${bg}">Shop the throws</text>
  <g>
    <rect x="352" y="96" width="132" height="226" rx="6" fill="url(#lh-stripe)"/>
    <rect x="496" y="126" width="132" height="226" rx="6" fill="url(#lh-check)"/>
    <rect x="640" y="96" width="128" height="226" rx="6" fill="url(#lh-weave)"/>
    <g font-family="DM Sans,system-ui,sans-serif" font-size="12" fill="${fg}"><text x="352" y="344">Terracotta stripe</text><text x="496" y="374">Indigo check</text><text x="640" y="344">Ochre weave</text></g>
    <g fill="${fg}" fill-opacity=".4"><rect x="352" y="354" width="70" height="7" rx="3.5"/><rect x="496" y="384" width="70" height="7" rx="3.5"/><rect x="640" y="354" width="70" height="7" rx="3.5"/></g>
  </g>
  <rect x="40" y="410" width="720" height="62" rx="10" fill="${fg}" fill-opacity=".06"/>
  <g font-family="DM Sans,system-ui,sans-serif" font-size="13" fill="${fg}"><text x="66" y="446" font-weight="700">Natural dyes</text><text x="260" y="446" font-weight="700">Small batches</text><text x="470" y="446" font-weight="700">Free returns policy</text></g>
</svg>`;
}

function vantry(p) {
  const { bg, fg, accent } = p.palette;
  return `<svg viewBox="0 0 800 500" role="img" aria-label="Concept artwork: a marketing homepage with a route diagram for a fictional logistics platform called Vantry" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="vt-line" x1="0" x2="1"><stop offset="0" stop-color="${accent}" stop-opacity=".15"/><stop offset="1" stop-color="${accent}"/></linearGradient></defs>
  ${chrome(bg, fg)}
  <g font-family="Outfit,DM Sans,system-ui,sans-serif"><text x="40" y="76" font-size="21" font-weight="700" fill="${fg}">vantry</text></g>
  <g fill="${fg}" fill-opacity=".6" font-family="DM Sans,system-ui,sans-serif" font-size="12"><text x="450" y="74">Platform</text><text x="520" y="74">Network</text><text x="590" y="74">Resources</text></g>
  <rect x="676" y="58" width="86" height="24" rx="12" fill="${accent}"/><text x="719" y="74" text-anchor="middle" font-family="DM Sans,system-ui,sans-serif" font-size="11" font-weight="700" fill="${bg}">Book a demo</text>
  <g font-family="Outfit,DM Sans,system-ui,sans-serif" font-weight="600" fill="${fg}"><text x="40" y="160" font-size="40">Every shipment,</text><text x="40" y="206" font-size="40" fill="${accent}">one clear line.</text></g>
  <rect x="40" y="236" width="290" height="8" rx="4" fill="${fg}" fill-opacity=".25"/><rect x="40" y="254" width="230" height="8" rx="4" fill="${fg}" fill-opacity=".25"/>
  <rect x="40" y="288" width="138" height="38" rx="19" fill="${accent}"/><text x="109" y="312" text-anchor="middle" font-family="DM Sans,system-ui,sans-serif" font-size="13" font-weight="700" fill="${bg}">See how it works</text>
  <g>
    <rect x="372" y="108" width="396" height="224" rx="14" fill="${fg}" fill-opacity=".06" stroke="${fg}" stroke-opacity=".12"/>
    <path d="M404 292 C 470 292, 470 188, 540 188 S 650 150, 726 150" fill="none" stroke="url(#vt-line)" stroke-width="3" stroke-linecap="round"/>
    <g fill="${bg}" stroke="${accent}" stroke-width="3"><circle cx="404" cy="292" r="9"/><circle cx="540" cy="188" r="9"/><circle cx="726" cy="150" r="9"/></g>
    <circle cx="540" cy="188" r="4" fill="${accent}"/>
    <g font-family="DM Sans,system-ui,sans-serif" font-size="11" fill="${fg}" fill-opacity=".75"><text x="392" y="318">Pickup</text><text x="520" y="214">Hub</text><text x="700" y="176">Delivered</text></g>
    <text x="390" y="132" font-family="DM Sans,system-ui,sans-serif" font-size="11" font-weight="700" fill="${fg}" fill-opacity=".85">Sample shipment</text>
  </g>
  <g>
    <rect x="40" y="368" width="340" height="104" rx="12" fill="${fg}" fill-opacity=".06"/>
    <g fill="${accent}"><rect x="64" y="424" width="26" height="30" rx="4" fill-opacity=".35"/><rect x="104" y="408" width="26" height="46" rx="4" fill-opacity=".5"/><rect x="144" y="394" width="26" height="60" rx="4" fill-opacity=".7"/><rect x="184" y="414" width="26" height="40" rx="4" fill-opacity=".5"/><rect x="224" y="388" width="26" height="66" rx="4"/><rect x="264" y="402" width="26" height="52" rx="4" fill-opacity=".7"/></g>
    <text x="64" y="388" font-family="DM Sans,system-ui,sans-serif" font-size="11" font-weight="700" fill="${fg}" fill-opacity=".85">Sample data</text>
    <rect x="400" y="368" width="368" height="104" rx="12" fill="${fg}" fill-opacity=".06"/>
    <path d="M424 440 L 480 420 L 536 432 L 600 400 L 664 410 L 744 384" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="424" y="388" font-family="DM Sans,system-ui,sans-serif" font-size="11" font-weight="700" fill="${fg}" fill-opacity=".85">Sample data</text>
  </g>
</svg>`;
}

function orchardrow(p) {
  const { bg, fg, accent } = p.palette;
  return `<svg viewBox="0 0 800 500" role="img" aria-label="Concept artwork: a restaurant homepage with a booking panel for a fictional restaurant called Orchard Row" xmlns="http://www.w3.org/2000/svg">
  ${chrome(bg, fg)}
  <g fill="none" stroke="${accent}" stroke-opacity=".28" stroke-width="2"><circle cx="640" cy="260" r="150"/><circle cx="640" cy="260" r="112"/><circle cx="640" cy="260" r="74"/></g>
  <text x="40" y="76" font-family="Georgia,'Times New Roman',serif" font-size="20" font-style="italic" fill="${fg}">Orchard Row</text>
  <g fill="${fg}" fill-opacity=".65" font-family="DM Sans,system-ui,sans-serif" font-size="12"><text x="500" y="74">Menu</text><text x="552" y="74">Private dining</text><text x="650" y="74">Find us</text></g>
  <rect x="716" y="58" width="50" height="24" rx="12" fill="${accent}"/><text x="741" y="74" text-anchor="middle" font-family="DM Sans,system-ui,sans-serif" font-size="11" font-weight="700" fill="${bg}">Book</text>
  <text x="40" y="172" font-family="Georgia,'Times New Roman',serif" font-size="48" fill="${fg}">Seasonal cooking,</text>
  <text x="40" y="226" font-family="Georgia,'Times New Roman',serif" font-size="48" font-style="italic" fill="${accent}">a short walk home.</text>
  <rect x="40" y="258" width="300" height="8" rx="4" fill="${fg}" fill-opacity=".25"/><rect x="40" y="276" width="240" height="8" rx="4" fill="${fg}" fill-opacity=".25"/>
  <g font-family="Georgia,'Times New Roman',serif" font-size="15" fill="${fg}">
    <text x="40" y="340">Roast squash, sage, brown butter</text><text x="40" y="372">Smoked trout, apple, rye crisp</text><text x="40" y="404">Quince tart, crème fraîche</text>
  </g>
  <g fill="${fg}" fill-opacity=".18"><rect x="40" y="348" width="330" height="1"/><rect x="40" y="380" width="330" height="1"/></g>
  <g>
    <rect x="452" y="138" width="300" height="270" rx="14" fill="${bg}" stroke="${fg}" stroke-opacity=".25"/>
    <rect x="452" y="138" width="300" height="270" rx="14" fill="${fg}" fill-opacity=".06"/>
    <text x="474" y="170" font-family="DM Sans,system-ui,sans-serif" font-size="14" font-weight="700" fill="${fg}">Reserve a table</text>
    <g font-family="DM Sans,system-ui,sans-serif" font-size="12" fill="${fg}">
      <rect x="474" y="190" width="256" height="36" rx="8" fill="${fg}" fill-opacity=".1"/><text x="488" y="213">Friday evening</text>
      <rect x="474" y="238" width="256" height="36" rx="8" fill="${fg}" fill-opacity=".1"/><text x="488" y="261">Table for two</text>
    </g>
    <g font-family="DM Sans,system-ui,sans-serif" font-size="12" font-weight="700">
      <rect x="474" y="288" width="76" height="32" rx="16" fill="${accent}"/><text x="512" y="308" text-anchor="middle" fill="${bg}">Early</text>
      <rect x="560" y="288" width="76" height="32" rx="16" fill="none" stroke="${fg}" stroke-opacity=".4"/><text x="598" y="308" text-anchor="middle" fill="${fg}">Evening</text>
      <rect x="646" y="288" width="84" height="32" rx="16" fill="none" stroke="${fg}" stroke-opacity=".4"/><text x="688" y="308" text-anchor="middle" fill="${fg}">Late</text>
      <rect x="474" y="340" width="256" height="42" rx="21" fill="${accent}"/><text x="602" y="366" text-anchor="middle" fill="${bg}" font-size="13">Find a table</text>
    </g>
  </g>
</svg>`;
}

const ART = { loomhouse, vantry, orchardrow };

export function projectArt(project) {
  if (project.image) {
    if (!project.imageAlt) throw new Error(`Project ${project.slug} has an image but no imageAlt text`);
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return raw(`<img src="${esc(project.image)}" alt="${esc(project.imageAlt)}" width="1600" height="1000" loading="lazy" decoding="async">`);
  }
  const draw = ART[project.art];
  if (!draw) throw new Error(`No artwork named "${project.art}" for project ${project.slug}`);
  // Unique ids per use are unnecessary: patterns/gradients are identical wherever a project is rendered.
  return raw(draw(project));
}
