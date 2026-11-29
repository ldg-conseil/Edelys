process.env.FONTCONFIG_FILE = require("path").join(__dirname, "fonts.conf");

const sharp = require("sharp");

/* ============================================================
   GÉNÉRATION DES ASSETS DE MARQUE
   - src/app/opengraph-image.png  (1200x630, partages réseaux sociaux)
   - src/app/favicon.ico          (PNG 32x32 servi comme .ico)
   Polices de la charte (OFL) dans scripts/fonts/ — lancer depuis Site_vitrine :
     node scripts/gen-brand-assets.js
   ============================================================ */

const SERIF = "'Cormorant Garamond', Georgia, serif";
const SANS = "'Montserrat', Arial, sans-serif";

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#14110E"/>
  <text x="64" y="478" font-family="${SERIF}" font-style="italic" font-weight="500" font-size="440" fill="#FAFAF7" opacity="0.92">E</text>
  <rect x="500" y="128" width="2" height="374" fill="#E8A382"/>
  <text x="545" y="252" font-family="${SANS}" font-weight="400" font-size="38" letter-spacing="14" fill="#E8A382">EDELYS COIFFURE</text>
  <text x="545" y="332" font-family="${SERIF}" font-style="italic" font-weight="300" font-size="56" fill="#FAFAF7">L’architecture du cheveu</text>
  <text x="545" y="424" font-family="${SANS}" font-weight="300" font-size="22" letter-spacing="4" fill="#EAE5DF" opacity="0.75">LA FERTÉ-ALAIS · 01 69 90 39 59</text>
  <rect x="545" y="462" width="120" height="2" fill="#D4AF37"/>
</svg>`;

const favSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#E8A382"/>
  <text x="32" y="46" font-family="${SERIF}" font-style="italic" font-weight="500" font-size="40" fill="#1A1A1A" text-anchor="middle">E</text>
</svg>`;

(async () => {
  await sharp(Buffer.from(ogSvg)).png().toFile("src/app/opengraph-image.png");
  console.log("ok -> src/app/opengraph-image.png (1200x630)");

  await sharp(Buffer.from(favSvg)).resize(32, 32).png().toFile("src/app/favicon.ico");
  console.log("ok -> src/app/favicon.ico (PNG 32x32)");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
