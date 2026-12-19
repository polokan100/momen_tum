MOMENTUM® — web (projekt "Kinetic" v5 — Plná podpora file:// i http:// + CSS Sticky ukotvení)

CO BYLO OPRAVENO VE V5 (podle snímku obrazovky)
1. Prázdné hnědé karty v 3D šroubovici: Odstraněno vykreslování přes offscreen Canvas2D (které prohlížeče při otevření souboru přes file:// z bezpečnostních důvodů blokují jako "tainted canvas"). Textury se nyní načítají přímo přes THREE.TextureLoader a ořez (object-fit: cover) probíhá přímo ve fragment shaderu — fotky tak fungují jak přes lokální server, tak při přímém otevření index.html.
2. Posunutá hlavička sekce #work pod horní lištu: GSAP pin nahrazen spolehlivým CSS `position: sticky; top: 0; height: 100vh` (s `body { overflow-x: clip }`), takže sekce Ukázka tvorby zůstane přesně ukotvená po celou dobu scrollu bez posunu mimo obrazovku.
