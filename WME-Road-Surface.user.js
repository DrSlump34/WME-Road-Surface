// ==UserScript==
// @name         WME Road Surface
// @name:fr      WME Road Surface
// @name:de      WME Road Surface
// @name:es      WME Road Surface
// @name:it      WME Road Surface
// @name:pt-BR   WME Road Surface
// @name:pt      WME Road Surface
// @name:he      WME Road Surface
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOSAyaDZsNyAyMEgyeiIgZmlsbD0iIzNhM2Y0NyIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEuNCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik05LjI1IDIuN2g1LjVsMi4xIDUuNkg3LjE1eiIgZmlsbD0iI2Q0NzUwZiIvPjxwYXRoIGQ9Ik03LjE1IDguM2g5LjdsMS43NSA0LjlINS40eiIgZmlsbD0iIzlhYTNhYiIvPjxwYXRoIGQ9Ik02LjYgMTAuN2gxMC44TTEyIDguM3YyLjRNOS42IDEwLjd2Mi41TTE0LjQgMTAuN3YyLjUiIHN0cm9rZT0iIzZiNzM3YiIgc3Ryb2tlLXdpZHRoPSIuOCIvPjxwYXRoIGQ9Ik0xMC42IDQuNmguMDFNMTMgNS44aC4wMU0xMS42IDYuOWguMDEiIHN0cm9rZT0iIzdhM2QwNSIgc3Ryb2tlLXdpZHRoPSIxLjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0xMiAxNXYyLjZNMTIgMTkuNnYxLjYiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==
// @namespace    https://github.com/DrSlump34
// @version      0.07.00
// @description  Shows road surface and road condition (Project Manta) on the map, counts them in the visible area and flags inconsistencies. Read only: it never edits the map. At startup it reads on GitHub its minimum version and its per-country rules; a withdrawn or modified copy does not start. It checks GreasyFork for updates once a day. Nothing about you or the map is sent outside Waze; it only asks the Waze server whether surfaces are published.
// @description:fr Montre le revêtement et l'état des routes (Project Manta) sur la carte, les compte dans la zone affichée et signale les incohérences. Lecture seule : il ne modifie jamais la carte. Au démarrage, il lit sur GitHub sa version minimale et ses règles par pays ; une version retirée ou modifiée ne démarre pas. Il cherche une mise à jour sur GreasyFork chaque jour. Rien sur vous ni sur la carte ne sort de Waze ; il demande seulement au serveur de Waze si le revêtement est publié.
// @description:de Zeigt Fahrbahnbelag und Straßenzustand (Project Manta) auf der Karte, zählt sie im sichtbaren Bereich und meldet Widersprüche. Nur lesend: ändert die Karte nie. Beim Start liest es auf GitHub seine Mindestversion und seine Länderregeln; eine zurückgezogene oder veränderte Kopie startet nicht. Einmal täglich sucht es auf GreasyFork nach Updates. Nichts über Sie oder die Karte wird außerhalb von Waze gesendet; es fragt nur beim Waze-Server, ob der Belag dort veröffentlicht ist.
// @description:es Muestra el firme y el estado de las vías (Project Manta) en el mapa, los cuenta en la zona visible y señala las incoherencias. Solo lectura: nunca modifica el mapa. Al iniciarse, lee en GitHub su versión mínima y sus reglas por país; una versión retirada o modificada no se inicia. Busca actualizaciones en GreasyFork una vez al día. No se envía nada sobre usted ni sobre el mapa fuera de Waze; solo pregunta al servidor de Waze si el firme está publicado.
// @description:it Mostra il fondo stradale e lo stato delle strade (Project Manta) sulla mappa, li conta nell'area visibile e segnala le incoerenze. Sola lettura: non modifica mai la mappa. All'avvio legge su GitHub la sua versione minima e le regole per paese; una versione ritirata o modificata non si avvia. Cerca aggiornamenti su GreasyFork una volta al giorno. Non viene inviato nulla su di te né sulla mappa fuori da Waze; chiede solo al server di Waze se il fondo è pubblicato.
// @description:pt-BR Mostra o tipo de pavimento e a condição das vias (Project Manta) no mapa, conta-os na área visível e aponta as incoerências. Somente leitura: nunca altera o mapa. Ao iniciar, lê no GitHub sua versão mínima e suas regras por país; uma versão retirada ou modificada não inicia. Procura atualizações no GreasyFork uma vez por dia. Nada sobre você ou o mapa é enviado para fora do Waze; ele só pergunta ao servidor do Waze se o pavimento está publicado.
// @description:pt Mostra o pavimento e o estado das estradas (Project Manta) no mapa, conta-os na área visível e assinala as incoerências. Só leitura: nunca altera o mapa. Ao arrancar, lê no GitHub a sua versão mínima e as suas regras por país; uma versão retirada ou modificada não arranca. Procura atualizações no GreasyFork uma vez por dia. Nada sobre si ou sobre o mapa é enviado para fora do Waze; só pergunta ao servidor do Waze se o pavimento está publicado.
// @description:he מציג את סוג פני הכביש ואת מצב הדרך (Project Manta) על המפה, סופר אותם באזור המוצג ומסמן חוסר עקביות. קריאה בלבד: לעולם אינו משנה את המפה. בהפעלה הוא קורא ב-GitHub את הגרסה המינימלית שלו ואת הכללים לפי מדינה; גרסה שהוסרה או שונתה לא תופעל. הוא מחפש עדכונים ב-GreasyFork פעם ביום. שום מידע עליך או על המפה אינו נשלח אל מחוץ ל-Waze; הוא רק שואל את שרת Waze אם פני הכביש מפורסמים בו.
// @author       DrSlump34
// @copyright    DrSlump34 2026
// @license      MIT
// @homepageURL  https://github.com/DrSlump34/WME-Road-Surface
// @supportURL   https://www.waze.com/discuss/t/script-wme-road-surface/420122
// @downloadURL  https://update.greasyfork.org/scripts/610673/WME%20Road%20Surface.user.js
// @updateURL    https://update.greasyfork.org/scripts/610673/WME%20Road%20Surface.meta.js
// @match        https://www.waze.com/*/editor*
// @match        https://www.waze.com/editor*
// @match        https://beta.waze.com/*/editor*
// @match        https://beta.waze.com/editor*
// @exclude      https://www.waze.com/*user/*editor/*
// @exclude      https://www.waze.com/discuss/*
// @exclude      https://www.waze.com/editor/sdk/*
// @exclude      https://beta.waze.com/*user/*editor/*
// @exclude      https://beta.waze.com/editor/sdk/*
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      update.greasyfork.org
// @connect      raw.githubusercontent.com
// @run-at       document-idle
// ==/UserScript==

/*  Project Manta (2026) remplace la case « Non bitumée » par deux attributs de segment : le revêtement
 *  (11 valeurs) et l'état (Bon / Mauvais). WME les affiche segment par segment ; ce script les montre
 *  d'un coup sur la carte, les compte dans la zone affichée et repère ce qui ne tient pas debout.
 *
 *  LECTURE SEULE. Le SDK de WME ne donne encore ni le revêtement ni l'état (mesuré en bêta v2.385,
 *  13/12/2026) : ils sont lus dans le modèle interne de WME, et UNIQUEMENT dans « l'adaptateur »
 *  ci-dessous. Tout le reste passe par le SDK. Le jour où le SDK les donnera, seul l'adaptateur change.
 *  Si l'adaptateur ne trouve pas les attributs, le script le dit et se met en sommeil : il n'affiche
 *  jamais rien de faux.
 */

(function _wmeIntegre() {
    'use strict';
    // Fluidité (0.04.02) : Tampermonkey exécute le script dans une portée « with » sur un intermédiaire (Proxy) ; chaque
    // nom global (Number, Map, Math…) y est cherché à travers lui. Dans les boucles sur 2 000 segments, l'analyse prenait
    // 35 ms au lieu d'une ou deux (mesuré en bêta le 15/12/2026). Liés ici une fois, ils sont trouvés directement.
    const { Number, Map, Set, Object, Math, Array, String, JSON, Promise, Infinity } = globalThis;

    const SCRIPT_ID = 'wme-road-surface';
    const SCRIPT_NAME = 'WME Road Surface';
    const VERSION = (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || 'dev';
    const OPTS_KEY = 'wrs.opts';
    const CALQUE = 'wrs-revetement';            // contour coloré, SOUS les routes de WME
    const CALQUE_T = 'wrs-revetement-tirets';   // tirets « Mauvais », au-dessus
    const CALQUE_M = 'wrs-revetement-motifs';   // motifs de matière (zoom 17 et plus), juste au-dessus du contour
    const COUCHE_ID = 'wrs-couche';
    const FICHE_ID = 'wrs-fiche';
    const URL_GH = 'https://github.com/DrSlump34/WME-Road-Surface';
    const URL_GF = 'https://greasyfork.org/scripts/610673-wme-road-surface';
    const URL_DISCUSS = 'https://www.waze.com/discuss/t/script-wme-road-surface/420122';
    const URL_REGLES = 'https://raw.githubusercontent.com/DrSlump34/WME-Road-Surface/master/regles.json';

    const pw = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;

    // L'icône du script (@icon, onglet, en-tête, fiche, bouton de carte), dessinée à la main d'après le visuel de ChatGPT
    // (ICON.png) pour rester lisible à 16-18 px : une route en perspective, trois revêtements — gravier, pavés, bitume
    // et son tiret. Bord blanc : le thème sombre mangerait la route sombre. Planche : icone/planche.html.
    const icone = h => '<svg xmlns="http://www.w3.org/2000/svg" width="' + h + '" height="' + h + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path d="M9 2h6l7 20H2z" fill="#3a3f47" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path d="M9.25 2.7h5.5l2.1 5.6H7.15z" fill="#d4750f"/><path d="M7.15 8.3h9.7l1.75 4.9H5.4z" fill="#9aa3ab"/><path d="M6.6 10.7h10.8M12 8.3v2.4M9.6 10.7v2.5M14.4 10.7v2.5" stroke="#6b737b" stroke-width=".8"/><path d="M10.6 4.6h.01M13 5.8h.01M11.6 6.9h.01" stroke="#7a3d05" stroke-width="1.2" stroke-linecap="round"/><path d="M12 15v2.6M12 19.6v1.6" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>';

    let sdk = null;
    const log = m => console.log('[WRS] ' + m);
    const dejaDit = new Set();
    const logUneFois = (cle, m) => { if (!dejaDit.has(cle)) { dejaDit.add(cle); log(m); } };

    // =====================================================================
    //  I18N — détection sur la locale de WME, repli sur l'anglais
    // =====================================================================
    // Les NOMS des revêtements et des états ne sont pas ici : ils sont lus dans WME (I18n), pour que
    // l'éditeur retrouve exactement les mots de son panneau de segment. Repli anglais : NOMS_REPLI.

    const DICO = {
        en: {
            secPrec: 'Precision of the area',
            precLibKm: 'of the visible road network has a specific surface (by length)',
            precLibSeg: 'of the visible road segments have a specific surface',
            precPb: 'Paved, specified',
            precPnb: 'Unpaved, specified',
            precGen: 'Still generic ({P1} or {S8})',
            precHint: 'Roads only: walking trails, stairways, ferries and railroads are left out. As the Waze staff says: when in doubt, the generic value is the right answer. The goal is not 100 %.',
            precVide: 'No road in this area.',
            precAucun: 'Every road in this area has a specific surface.',
            btnNp: 'Show next not specified',
            tipNp: 'Selects and centers the next segment still in {P1} or {S8}, longest first. Specify it only if a recent photo or your knowledge of the place shows the surface clearly.',
            legHint: 'Click: hide · double-click: show only this one',
            legTout: 'All',
            legRien: 'None',
            legNul: 'No effect in this mode',
            legToutAfficher: 'Show all',
            legMasquees: (n) => n + (n > 1 ? ' values hidden on the map' : ' value hidden on the map'),
            tipLeg: 'Click: hides or shows this value on the map. Double-click (or Shift+click): shows only this one. Counts and checks are not affected. Remembered on this computer.',
            tipTout: 'Shows every value on the map.',
            tipRien: 'Hides every value from the map.',
            generique: 'generic',
            secReglages: 'Settings',
            lblUnite: 'Measure the precision by',
            uniteLong: 'Length',
            uniteSeg: 'Segments',
            tipUnite: 'How the precision percentage is counted: by road length, or by number of segments.',
            lblMotifs: 'Material patterns (zoom 17 and more)',
            tipMotifs: 'From zoom 17, draws the texture of each specific surface (joints, bricks, setts, gravel, dirt, sand) in the colored outline. Turn it off for a lighter map.',
            ficheNp: (i, n) => 'Not specified ' + i + ' of ' + n,
            ficheTrNb: (l, n) => 'Continuous unpaved stretch: ' + l + ' (' + n + (n > 1 ? ' segments' : ' segment') + ').',
            ficheTrP: (l, n) => 'Continuous stretch in {E2} condition: ' + l + ' (' + n + (n > 1 ? ' segments' : ' segment') + ').',
            ficheTrNbP: (l, n) => 'Continuous unpaved stretch in {E2} condition: ' + l + ' (' + n + (n > 1 ? ' segments' : ' segment') + ').',
            btnTroncon: 'Select the stretch',
            trEmbr: ' Up to the first fork.',
            tipTronconNb: 'Selects every segment of this stretch on the map. Routing judges continuous unpaved stretches on shortcuts, and the app will warn about long ones.',
            tipTronconP: 'Selects every segment of this stretch on the map. The condition does not affect routing yet; from early 2027 the app will warn about long stretches in {E2} condition.',
            hGuideT: 'Staff guide: recognizing a surface',
            hGuideB: '<p>The reference photos and descriptions published by the Waze staff, from the best surface (asphalt) to the worst (sand). When in doubt, they are the reference.</p>',
            guideSource: 'Photos and descriptions: Waze staff (Discuss, 14/12/2026), shown from the Waze server.',
            gS2: 'Smooth dark grey or black bituminous pavement: the standard modern road.',
            gS3: 'Light grey rigid cement slabs, often with visible joints or a grooved texture (on the right of the photo, next to asphalt).',
            gS4: 'Bitumen topped with pressed crushed stone chips (tar and chip): rougher than smooth asphalt.',
            gS5: 'Fired clay bricks laid in a repeating pattern, often red or brown (urban or historic streets).',
            gS6: 'Cut rectangular or square stone blocks, usually granite, with flat even tops, laid in neat rows or arcs.',
            gS7: 'Naturally rounded, irregular stones set into the road: noticeably bumpier and less even than sett.',
            gS9: 'Unbound crushed stone or pebbles laid over a roadbed.',
            gS10: 'Natural compacted soil or earth track, without added stone.',
            gS11: 'Loose, soft sand (desert, coastal or rural sandy tracks).',
            hConsignesT: 'Staff guidelines',
            hConsignesB: '<ol><li><b>Do not split a segment</b> for a change of surface or condition: choose the value that best describes the whole segment. Judge whether a short section really changes the driving.</li><li><b>When in doubt, stay generic</b> ({P1} or {S8}): without a recent photo, do not guess.</li><li><b>{E1} or {E2}</b>: each community defines it according to local reality.</li><li><b>Pace</b>: after the production release, the staff will support targeted efforts, MapRaids included. Nothing stops you from specifying what you know.</li></ol><p><b>Routing today</b>: paved surfaces count as {P1}; gravel, dirt, sand and {S8} count as the old “Unpaved” box. The condition has no effect yet. Later, routing will use both, after consulting the communities.</p>',
            consPays: (p) => 'Definition of {E1} / {E2} for ' + p + ':',
            hTronconB: '<p><b>Continuous stretch</b>: for an unpaved segment (or one in {E2} condition), the card adds the length of the continuous stretch around it, counted over the segments WME has loaded. The staff says routing looks at continuous unpaved stretches, not at single segments, and the app will warn about long ones. It also helps with “do not split”: 80 m of gravel inside a paved road is an island, not a stretch. The length stops at the first fork and at the edge of the loaded segments, which reach a little beyond the view: “≥” marks a stretch that ends outside the view and may go on beyond.</p>',
            hMotifsB: 'From zoom 17, each specific surface also gets its material pattern in the outline (joints, bricks, setts, gravel…); asphalt stays plain. Generic values are drawn dashed at every zoom, so they can be told apart without relying on color. The patterns can be turned off in the settings.',
            sbHint: 'Shows road surface and road condition (Project Manta) on the map, and flags inconsistencies.',
            secCalque: 'Layer',
            lblCalque: 'Show the layer',
            lblFiche: 'Card for the selected segments',
            modeRev: 'Surface',
            modeEtat: 'Condition',
            modeDeux: 'Both',
            modeInhab: 'Unusual',
            modeHint: '“Unusual” hides the default case ({P1} + {E1}).',
            secZone: 'Visible area',
            famPaved: 'Paved',
            famUnpaved: 'Unpaved',
            famEtat: 'Condition',
            zoneVide: 'No segment loaded here (zoom in).',
            btnCsv: 'Copy the table',
            csvOk: 'Copied.',
            csvKo: 'Copy refused by the browser.',
            secCtl: 'Checks',
            ctlTerre: 'Off-road segment paved or with condition {E1}',
            ctlRapide: 'Freeway, major highway or ramp unpaved',
            ctlDrapeau: 'Surface and “Unpaved” flag disagree',
            ctlMauvais: 'Poor condition on a freeway or major highway',
            ctlCourt: (m) => 'Surface changes on a short stretch (under ' + m + ')',
            ctlTip: 'Click: show the first one',
            btnSuivant: 'Show next',
            ctlAucun: 'Nothing to check in this area.',
            ctlOff: 'off',
            tipCtlBasc: 'Turn this check on or off (remembered on this computer).',
            ctlPays: 'Not used in this country.',
            ficheEffetIncertain: 'Routing today: uncertain, the old “Unpaved” box and the surface disagree. The condition has no effect yet.',
            secAide: 'Help',
            hCommentT: 'How does it work?',
            hCommentB: '<p>The script reads the surface and the condition of every segment loaded on screen, colors them on a layer of its own and counts them.</p><p>Modes: <b>Surface</b> colors every surface, <b>Condition</b> marks only Poor roads (red dashes), <b>Both</b> combines them, <b>Unusual</b> hides {P1} + {E1}, the default case.</p><p>The checks list segments that are probably wrong. Click a line, or <b>Show next</b>: the segment is selected and centered, and the card on the map tells you why.</p><p>Routing today: an unpaved surface is treated like the old “Unpaved” box; the condition has no effect yet.</p>',
            hReglesT: 'Rules for your country',
            hReglesB: (p) => '<p>Country: <b>' + p + '</b>. Road types and thresholds of the checks follow this country’s rules, published with the script. They can change without a new version.</p>',
            lnkDiscuss: 'Discuss thread',
            foot: 'The script never edits the map.',
            sommeilAbsent: 'This WME does not provide road surface yet (Project Manta). The script waits and shows nothing. Reload WME to check again.',
            sommeilIllisible: 'Road surface cannot be read in this WME version. The script is asleep and shows nothing rather than something false.',
            sommeilSansW: 'This WME version no longer lets the script check the road surface data. The script is asleep until it can again.',
            avisPartiel: 'WME gives the surface but not the condition: {E2} roads cannot be shown.',
            avisZ: 'The layer cannot slide under the WME roads in this version: colors are drawn as a thin line on top.',
            sommeilAttente: 'Checking with the Waze server whether road surface is published. Until it answers, the script shows nothing rather than default values. It retries by itself (or reload WME).',
            zoneLecture: 'Reading the area…',
            ficheTitre: 'Road Surface',
            ficheRev: 'Surface',
            ficheEtat: 'Condition',
            ficheEffetNb: 'Routing today: like the old “Unpaved” box. The condition has no effect yet.',
            ficheEffetAucun: 'Routing today: no effect. The condition has no effect yet.',
            ficheEffetType: (ty) => 'Routing today: that of the road type (' + ty + '), whatever the surface.',
            ficheMulti: (n) => n + ' segments selected',
            ficheMultiAlerte: (n, m) => n + (n > 1 ? ' flagged segments: ' : ' flagged segment: ') + m,
            ficheCtl: (i, n) => 'Check ' + i + ' of ' + n,
            ficheFermer: 'Close',
            ficheSuivant: 'Next',
            majBtn: (v) => 'Version ' + v + ' is available.',
            majInstall: 'Install',
            lblNonLus: 'Not read (surface unknown)',
            lblSansEtat: 'Condition not set',
            lblNonRoutiers: 'Non-road ways (no effect)',
            ficheNonLu: 'The surface of this segment cannot be read.',
            ficheType: 'Type',
            ficheBoucle: 'Last one reached: back to the first.',
            avisSautes: (n) => n + (n > 1 ? ' segments no longer loaded were skipped' : ' segment no longer loaded was skipped') + ': move back towards where you started.',
            avisFin: 'The remaining segments are no longer loaded: move back towards where you started.',
            csvVide: 'Nothing to copy in this area.',
            reglesPropres: 'These values are specific to this country.',
            reglesDefaut: 'No specific rules for this country: these are the default values.',
            reglesInjoignable: 'The country rules could not be loaded: these are the default values.',
            reglesFutur: 'The country rules are in a newer format than this script: update it. These are the default values.',
            reglesValeurs: (a, b, c, m) => 'Unpaved check: ' + a + '. Poor condition check: ' + b + '. Off-road check: ' + c + '. Short section: under ' + m + '.',
            calqueNom: 'Road surface (WRS)',
            tipCalque: 'Shows or hides the colored layer. Same as its box in the map Layers menu.',
            tipFiche: 'Shows a small card on the map when segments are selected: surface, condition, routing effect, and why a check flags it.',
            tipModeRev: 'Colors every segment by its surface; the condition is not shown.',
            tipModeEtat: 'Marks only segments in Poor condition (red dashes); surfaces are not colored.',
            tipModeDeux: 'Colors every surface and adds red dashes on Poor segments.',
            tipModeInhab: 'Like “Both”, but hides {P1} + {E1}, the default case: only what stands out remains.',
            tipCsv: 'Copies the table of the visible area (surface, condition, segments, meters), one value per column when pasted into a spreadsheet.',
            tipSuivant: 'Selects and centers the next flagged segment, all checks together.',
            tipSuivantCtl: (c) => 'Selects and centers the next segment flagged by this check: ' + c + '.',
            tipCtlTerre: 'The staff plans to convert Off-road segments to {S8} + {E2} (still being checked). An off-road segment that is paved, or in {E1} condition, deserves a look; do not correct in bulk.',
            tipCtlRapide: 'Freeways, major highways and ramps are almost always paved. The road types concerned depend on your country’s rules. In some countries an unpaved one is normal.',
            tipCtlDrapeau: 'The old “Unpaved” box and the surface disagree. Check the surface on a photo; if it is right, the box is the outdated one.',
            tipCtlMauvais: 'A freeway or major highway in Poor condition is rare: check that the damage is lasting. Works are a closure, not a condition.',
            tipCtlCourt: (m) => 'A short segment whose surface differs from both neighbours of the same street, all three specified. Check: a bridge or a ford often has its own surface; elsewhere it may be a slip (under ' + m + ').',
            hCouleursT: 'The colors',
            hCouleursB: 'Each surface has its own color, drawn as an outline on both sides of the WME road, with a white edge: the WME road (and whatever other scripts draw on it) stays visible in the middle. Poor condition dashes run along the road itself. Generic values (Paved, Unpaved) have a dashed colored outline. Paved surfaces are in cool colors (greys, blues, violets), unpaved ones in warm colors (orange, ochre, brown, olive). Poor condition: red dashes edged with white. Paved and unpaved stay distinct for the three common color blindnesses; within one family two surfaces may look alike: the name (card, table) is what counts.',
            hCtlT: 'The checks, one by one',
            hFicheT: 'The card on the map',
            hFicheB: '<p>The side panel closes as soon as you select something on the map: the card takes over. It shows the surface and the condition of the selected segment, with the same words as WME, and what this changes for routing today.</p><p>With several segments selected, it gives the breakdown. When you go through the checks, it tells why the segment is flagged and offers <b>Next</b>.</p><p>Close it with <b>×</b>: it comes back at the next selection.</p>',
            hLimitesT: 'What the script does not do',
            hLimitesB: '<p><b>It never edits the map.</b> To change a surface, use the segment panel of WME.</p><p>The WME SDK does not provide surface and condition yet: the script reads them in WME itself, in one single place, and goes to sleep if WME changes. In a WME without Project Manta it waits and shows nothing.</p><p>It only sees the segments WME has loaded: zoom in to see more. The kilometers count the whole length of every segment touching the screen, or passing very close to it.</p>',
        },
        fr: {
            secPrec: 'Précision de la zone',
            precLibKm: 'du réseau routier affiché a un revêtement précis (en longueur)',
            precLibSeg: 'des segments routiers affichés ont un revêtement précis',
            precPb: 'Bitumé précisé',
            precPnb: 'Non bitumé précisé',
            precGen: 'Encore générique ({P1} ou {S8})',
            precHint: 'Voies routières seulement : sentiers, escaliers, ferries et voies ferrées sont exclus. Le staff le rappelle : dans le doute, le générique reste la bonne réponse. Le but n’est pas d’atteindre 100 %.',
            precVide: 'Aucune voie routière dans cette zone.',
            precAucun: 'Toutes les voies de cette zone ont un revêtement précis.',
            btnNp: 'Voir le suivant non précisé',
            tipNp: 'Sélectionne et centre le prochain segment encore en {P1} ou {S8}, les plus longs d’abord. Ne le précisez que si une photo récente ou votre connaissance du terrain montre clairement le revêtement.',
            legHint: 'Clic : masquer · double-clic : isoler',
            legTout: 'Tout',
            legRien: 'Rien',
            legNul: 'Sans effet dans ce mode',
            legToutAfficher: 'Tout afficher',
            legMasquees: (n) => n + (n > 1 ? ' valeurs masquées sur la carte' : ' valeur masquée sur la carte'),
            tipLeg: 'Clic : masque ou affiche cette valeur sur la carte. Double-clic (ou Maj+clic) : n’affiche qu’elle. Les comptes et les contrôles ne changent pas. Choix retenu sur cet ordinateur.',
            tipTout: 'Affiche toutes les valeurs sur la carte.',
            tipRien: 'Retire toutes les valeurs de la carte.',
            generique: 'générique',
            secReglages: 'Réglages',
            lblUnite: 'Mesurer la précision en',
            uniteLong: 'Longueur',
            uniteSeg: 'Segments',
            tipUnite: 'Comment se compte le pourcentage de précision : en longueur de route, ou en nombre de segments.',
            lblMotifs: 'Motifs de matière (zoom 17 et plus)',
            tipMotifs: 'À partir du zoom 17, dessine dans le contour la matière de chaque revêtement précis (joints, briques, pavés, gravier, terre, sable). À désactiver pour une carte plus légère.',
            ficheNp: (i, n) => 'Non précisé ' + i + ' sur ' + n,
            ficheTrNb: (l, n) => 'Tronçon non bitumé continu : ' + l + ' (' + n + (n > 1 ? ' segments' : ' segment') + ').',
            ficheTrP: (l, n) => 'Tronçon continu, état {E2} : ' + l + ' (' + n + (n > 1 ? ' segments' : ' segment') + ').',
            ficheTrNbP: (l, n) => 'Tronçon non bitumé continu, état {E2} : ' + l + ' (' + n + (n > 1 ? ' segments' : ' segment') + ').',
            btnTroncon: 'Sélectionner le tronçon',
            trEmbr: ' Jusqu’au premier embranchement.',
            tipTronconNb: 'Sélectionne sur la carte tous les segments de ce tronçon. Le routage juge les tronçons non bitumés continus sur les raccourcis, et l’appli avertira des longs tronçons.',
            tipTronconP: 'Sélectionne sur la carte tous les segments de ce tronçon. L’état ne joue pas encore sur le routage ; dès début 2027, l’appli avertira des longs tronçons en état {E2}.',
            hGuideT: 'Guide du staff : reconnaître un revêtement',
            hGuideB: '<p>Les photos et descriptions de référence publiées par le staff de Waze, du meilleur revêtement (asphalte) au moins bon (sable). En cas de doute, elles font foi.</p>',
            guideSource: 'Photos et descriptions : staff de Waze (Discuss, 14/12/2026), affichées depuis le serveur de Waze.',
            gS2: 'Enrobé lisse gris foncé ou noir : la route moderne courante.',
            gS3: 'Dalles de ciment gris clair, rigides, souvent avec des joints visibles ou une surface rainurée (à droite sur la photo, à côté de l’asphalte).',
            gS4: 'Bitume recouvert de gravillons écrasés (enduit, gravillonnage) : plus rugueux que l’enrobé.',
            gS5: 'Briques de terre cuite posées en motif régulier, souvent rouges ou brunes (rues anciennes ou de centre-ville).',
            gS6: 'Pierres taillées rectangulaires ou carrées, souvent du granit, dessus plat, posées en rangs ou en arcs.',
            gS7: 'Pierres arrondies et irrégulières prises dans la chaussée : nettement plus bosselé que le pavé taillé.',
            gS9: 'Pierres concassées ou cailloux non liés, posés sur la chaussée.',
            gS10: 'Sol naturel tassé, sans pierres ajoutées.',
            gS11: 'Sable meuble (pistes côtières, rurales ou du désert).',
            hConsignesT: 'Les consignes du staff',
            hConsignesB: '<ol><li><b>Ne coupez pas un segment</b> pour un changement de revêtement ou d’état : choisissez la valeur qui décrit le mieux tout le segment. Jugez si un passage court change vraiment la conduite.</li><li><b>Dans le doute, restez générique</b> ({P1} ou {S8}) : sans photo récente, ne devinez pas.</li><li><b>{E1} ou {E2}</b> : chaque communauté le définit selon la réalité locale.</li><li><b>Rythme</b> : après la mise en production, le staff soutiendra des efforts ciblés, MapRaids compris. Rien n’interdit de préciser ce que vous connaissez.</li></ol><p><b>Routage aujourd’hui</b> : les revêtements bitumés comptent comme {P1} ; gravier, terre, sable et {S8} comme l’ancienne case « Non bitumée ». L’état n’a encore aucun effet. Plus tard, le routage tiendra compte des deux, après concertation avec les communautés.</p>',
            consPays: (p) => 'Définition de {E1} / {E2} pour ' + p + ' :',
            hTronconB: '<p><b>Tronçon continu</b> : pour un segment non bitumé (ou en état {E2}), la fiche ajoute la longueur du tronçon continu autour de lui, comptée sur les segments chargés par WME. Le staff l’indique : le routage juge les tronçons non bitumés continus, pas chaque segment, et l’appli avertira des longs tronçons. C’est aussi une aide pour « ne pas couper » : 80 m de gravier au milieu d’une route bitumée font un îlot, pas un tronçon. La longueur s’arrête au premier embranchement et au bord des segments chargés, qui débordent un peu de la vue : « ≥ » signale un tronçon qui finit hors de la vue et peut continuer au-delà.</p>',
            hMotifsB: 'À partir du zoom 17, chaque revêtement précis reçoit aussi son motif de matière dans le contour (joints, briques, pavés, gravier…) ; l’asphalte reste uni. Les génériques sont tracés en tirets à tout zoom, pour les reconnaître sans se fier à la couleur. Les motifs se désactivent dans les réglages.',
            sbHint: 'Montre le revêtement et l’état des routes (Project Manta) sur la carte, et repère les incohérences.',
            secCalque: 'Calque',
            lblCalque: 'Afficher le calque',
            lblFiche: 'Fiche des segments sélectionnés',
            modeRev: 'Revêtement',
            modeEtat: 'État',
            modeDeux: 'Les deux',
            modeInhab: 'L’inhabituel',
            modeHint: '« L’inhabituel » masque le cas par défaut ({P1} + {E1}).',
            secZone: 'Zone affichée',
            famPaved: 'Bitumés',
            famUnpaved: 'Non bitumés',
            famEtat: 'État',
            zoneVide: 'Aucun segment chargé ici (zoomez).',
            btnCsv: 'Copier le tableau',
            csvOk: 'Copié.',
            csvKo: 'Copie refusée par le navigateur.',
            secCtl: 'Contrôles',
            ctlTerre: 'Chemin de terre bitumé ou d’état {E1}',
            ctlRapide: 'Autoroute, voie rapide ou bretelle non bitumée',
            ctlDrapeau: 'Revêtement et case « Non bitumée » en désaccord',
            ctlMauvais: 'Mauvais état sur autoroute ou voie rapide',
            ctlCourt: (m) => 'Revêtement changé sur un tronçon court (moins de ' + m + ')',
            ctlTip: 'Clic : voir le premier',
            btnSuivant: 'Voir le suivant',
            ctlAucun: 'Rien à vérifier dans cette zone.',
            ctlOff: 'désactivé',
            tipCtlBasc: 'Activer ou désactiver ce contrôle (retenu sur cet ordinateur).',
            ctlPays: 'Non utilisé dans ce pays.',
            ficheEffetIncertain: 'Routage aujourd’hui : incertain, l’ancienne case « Non bitumée » et le revêtement se contredisent. L’état n’a pas encore d’effet.',
            secAide: 'Aide',
            hCommentT: 'Comment ça marche ?',
            hCommentB: '<p>Le script lit le revêtement et l’état de chaque segment chargé à l’écran, les colore sur un calque à lui et les compte.</p><p>Modes : <b>Revêtement</b> colore tous les revêtements, <b>État</b> ne marque que les routes en Mauvais état (tirets rouges), <b>Les deux</b> combine, <b>L’inhabituel</b> masque {P1} + {E1}, le cas par défaut.</p><p>Les contrôles listent les segments probablement faux. Cliquez une ligne, ou <b>Voir le suivant</b> : le segment est sélectionné et centré, et la fiche sur la carte dit pourquoi.</p><p>Routage aujourd’hui : un revêtement non bitumé compte comme l’ancienne case « Non bitumée » ; l’état n’a pas encore d’effet.</p>',
            hReglesT: 'Règles de votre pays',
            hReglesB: (p) => '<p>Pays : <b>' + p + '</b>. Les types de route et les seuils des contrôles suivent les règles de ce pays, publiées avec le script. Elles peuvent changer sans nouvelle version.</p>',
            lnkDiscuss: 'Fil Discuss',
            foot: 'Le script ne modifie jamais la carte.',
            sommeilAbsent: 'Ce WME ne fournit pas encore le revêtement (Project Manta). Le script attend et n’affiche rien. Rechargez WME pour revérifier.',
            sommeilIllisible: 'Le revêtement est illisible dans cette version de WME. Le script se met en sommeil plutôt que d’afficher quelque chose de faux.',
            sommeilSansW: 'Cette version de WME ne permet plus au script de vérifier les données de revêtement. Le script se met en sommeil jusqu’à ce qu’il le puisse de nouveau.',
            avisPartiel: 'WME donne le revêtement mais pas l’état : les routes en état {E2} ne peuvent pas être montrées.',
            avisZ: 'Le calque ne peut pas passer sous les routes de WME dans cette version : les couleurs sont tracées en trait fin par-dessus.',
            sommeilAttente: 'Vérification auprès du serveur de Waze : le revêtement y est-il publié ? Tant qu’il n’a pas répondu, le script n’affiche rien plutôt que des valeurs par défaut. Il réessaie de lui-même (ou rechargez WME).',
            zoneLecture: 'Lecture de la zone…',
            ficheTitre: 'Road Surface',
            ficheRev: 'Revêtement',
            ficheEtat: 'État',
            ficheEffetNb: 'Routage aujourd’hui : comme l’ancienne case « Non bitumée ». L’état n’a pas encore d’effet.',
            ficheEffetAucun: 'Routage aujourd’hui : aucun effet. L’état n’a pas encore d’effet.',
            ficheEffetType: (ty) => 'Routage aujourd’hui : celui du type de route (' + ty + '), quel que soit le revêtement.',
            ficheMulti: (n) => n + ' segments sélectionnés',
            ficheMultiAlerte: (n, m) => n + (n > 1 ? ' segments signalés : ' : ' segment signalé : ') + m,
            ficheCtl: (i, n) => 'Contrôle ' + i + ' sur ' + n,
            ficheFermer: 'Fermer',
            ficheSuivant: 'Suivant',
            majBtn: (v) => 'La version ' + v + ' est disponible.',
            majInstall: 'Installer',
            lblNonLus: 'Non lus (revêtement inconnu)',
            lblSansEtat: 'État non renseigné',
            lblNonRoutiers: 'Voies non routières (sans effet)',
            ficheNonLu: 'Le revêtement de ce segment est illisible.',
            ficheType: 'Type',
            ficheBoucle: 'Dernier atteint : reprise au premier.',
            avisSautes: (n) => n + (n > 1 ? ' segments qui ne sont plus chargés ont été sautés' : ' segment qui n’est plus chargé a été sauté') + ' : revenez vers la zone de départ.',
            avisFin: 'Les segments restants ne sont plus chargés : revenez vers la zone de départ.',
            csvVide: 'Rien à copier dans cette zone.',
            reglesPropres: 'Ces valeurs sont propres à ce pays.',
            reglesDefaut: 'Pas de règle propre à ce pays : ce sont les valeurs par défaut.',
            reglesInjoignable: 'Les règles des pays n’ont pas pu être chargées : ce sont les valeurs par défaut.',
            reglesFutur: 'Les règles des pays sont dans un format plus récent que ce script : mettez-le à jour. Ce sont les valeurs par défaut.',
            reglesValeurs: (a, b, c, m) => 'Contrôle « non bitumé » : ' + a + '. Contrôle « mauvais état » : ' + b + '. Contrôle « chemin de terre » : ' + c + '. Tronçon court : moins de ' + m + '.',
            calqueNom: 'Revêtement (WRS)',
            tipCalque: 'Affiche ou masque le calque coloré. Même effet que sa case dans le menu « Calques » de la carte.',
            tipFiche: 'Affiche une petite fiche sur la carte quand des segments sont sélectionnés : revêtement, état, effet sur le routage, et pourquoi un contrôle le signale.',
            tipModeRev: 'Colore chaque segment selon son revêtement ; l’état n’est pas montré.',
            tipModeEtat: 'Ne marque que les segments en Mauvais état (tirets rouges) ; les revêtements ne sont pas colorés.',
            tipModeDeux: 'Colore tous les revêtements et ajoute des tirets rouges sur les segments en Mauvais état.',
            tipModeInhab: 'Comme « Les deux », mais masque {P1} + {E1}, le cas par défaut : il ne reste que ce qui sort de l’ordinaire.',
            tipCsv: 'Copie le tableau de la zone affichée (revêtement, état, segments, mètres) : collé dans un tableur, chaque valeur tombe dans sa colonne.',
            tipSuivant: 'Sélectionne et centre le prochain segment signalé, tous contrôles confondus.',
            tipSuivantCtl: (c) => 'Sélectionne et centre le prochain segment signalé par ce contrôle : ' + c + '.',
            tipCtlTerre: 'Le staff prévoit de passer les Chemins de terre en {S8} + {E2} (en vérification). Un chemin de terre bitumé, ou en état {E1}, mérite un coup d’œil ; ne corrigez pas en masse.',
            tipCtlRapide: 'Autoroutes, voies rapides et bretelles sont presque toujours bitumées. Les types de route concernés dépendent des règles de votre pays. Dans certains pays, une voie non bitumée est normale.',
            tipCtlDrapeau: 'L’ancienne case « Non bitumée » et le revêtement se contredisent. Vérifiez le revêtement sur photo ; s’il est juste, c’est la case qui est périmée.',
            tipCtlMauvais: 'Une autoroute ou une voie rapide en Mauvais état est rare : vérifiez que la dégradation est durable. Un chantier relève d’une fermeture, pas de l’état.',
            tipCtlCourt: (m) => 'Un segment court dont le revêtement diffère de ses deux voisins de la même rue, tous trois précisés. Vérifiez : un pont, un gué ont souvent leur propre revêtement ; ailleurs, c’est peut-être un oubli (sous ' + m + ').',
            hCouleursT: 'Les couleurs',
            hCouleursB: 'Chaque revêtement a sa couleur, dessinée en contour de part et d’autre de la route de WME, sur un liseré blanc : la route de WME (et ce qu’y dessinent d’autres scripts) reste visible au milieu. Les tirets du mauvais état courent sur la route elle-même. Les génériques (Bitumé, Non bitumé) ont un contour coloré en tirets. Les bitumés sont en couleurs froides (gris, bleus, violets), les non bitumés en couleurs chaudes (orange, ocre, brun, olive). Mauvais état : tirets rouges bordés de blanc. Bitumés et non bitumés restent distincts pour les trois daltonismes courants ; à l’intérieur d’une famille, deux revêtements peuvent se ressembler : le nom (fiche, tableau) fait foi.',
            hCtlT: 'Les contrôles, un par un',
            hFicheT: 'La fiche sur la carte',
            hFicheB: '<p>Le panneau latéral se ferme dès qu’on sélectionne quelque chose sur la carte : la fiche prend le relais. Elle montre le revêtement et l’état du segment sélectionné, avec les mots de WME, et ce que cela change pour le routage aujourd’hui.</p><p>Avec plusieurs segments sélectionnés, elle donne la répartition. Pendant le parcours des contrôles, elle dit pourquoi le segment est signalé et propose <b>Suivant</b>.</p><p>Fermez-la avec <b>×</b> : elle revient à la sélection suivante.</p>',
            hLimitesT: 'Ce que le script ne fait pas',
            hLimitesB: '<p><b>Il ne modifie jamais la carte.</b> Pour changer un revêtement, passez par le panneau du segment de WME.</p><p>Le SDK de WME ne fournit pas encore le revêtement ni l’état : le script les lit dans WME même, à un seul endroit, et se met en sommeil si WME change. Dans un WME sans Project Manta, il attend et n’affiche rien.</p><p>Il ne voit que les segments chargés par WME : zoomez pour en voir plus. Les kilomètres comptent la longueur entière de chaque segment qui touche l’écran ou passe tout près.</p>',
        },
        de: {
            secPrec: 'Genauigkeit des Bereichs',
            precLibKm: 'des sichtbaren Straßennetzes haben einen genauen Belag (nach Länge)',
            precLibSeg: 'der sichtbaren Straßensegmente haben einen genauen Belag',
            precPb: 'Befestigt, genau angegeben',
            precPnb: 'Unbefestigt, genau angegeben',
            precGen: 'Noch allgemein ({P1} oder {S8})',
            precHint: 'Nur Straßen: Wanderwege, Treppen, Fähren und Bahnstrecken zählen nicht. Wie das Waze-Team sagt: Im Zweifel ist der allgemeine Wert die richtige Antwort. Ziel sind nicht 100 %.',
            precVide: 'Keine Straße in diesem Bereich.',
            precAucun: 'Alle Straßen in diesem Bereich haben einen genauen Belag.',
            btnNp: 'Nächstes ohne genauen Belag',
            tipNp: 'Wählt das nächste Segment, das noch {P1} oder {S8} ist, und zentriert es – die längsten zuerst. Geben Sie den Belag nur an, wenn ein aktuelles Foto oder Ihre Ortskenntnis ihn klar zeigt.',
            legHint: 'Klick: ausblenden · Doppelklick: nur diesen zeigen',
            legTout: 'Alle',
            legRien: 'Keine',
            legNul: 'In diesem Modus ohne Wirkung',
            legToutAfficher: 'Alle anzeigen',
            legMasquees: (n) => n + (n > 1 ? ' Werte auf der Karte ausgeblendet' : ' Wert auf der Karte ausgeblendet'),
            tipLeg: 'Klick: blendet diesen Wert auf der Karte aus oder ein. Doppelklick (oder Umschalt+Klick): zeigt nur diesen. Zählungen und Prüfungen ändern sich nicht. Wird auf diesem Computer gespeichert.',
            tipTout: 'Zeigt alle Werte auf der Karte.',
            tipRien: 'Blendet alle Werte auf der Karte aus.',
            generique: 'allgemein',
            secReglages: 'Einstellungen',
            lblUnite: 'Genauigkeit messen nach',
            uniteLong: 'Länge',
            uniteSeg: 'Segmenten',
            tipUnite: 'Wie der Prozentsatz gezählt wird: nach Straßenlänge oder nach Anzahl der Segmente.',
            lblMotifs: 'Materialmuster (ab Zoom 17)',
            tipMotifs: 'Ab Zoom 17 wird die Struktur jedes genauen Belags (Fugen, Ziegel, Pflaster, Schotter, Erde, Sand) im farbigen Rand gezeichnet. Für eine leichtere Karte ausschalten.',
            ficheNp: (i, n) => 'Ohne genauen Belag ' + i + ' von ' + n,
            ficheTrNb: (l, n) => 'Durchgehender unbefestigter Abschnitt: ' + l + ' (' + n + (n > 1 ? ' Segmente' : ' Segment') + ').',
            ficheTrP: (l, n) => 'Durchgehender Abschnitt, Zustand {E2}: ' + l + ' (' + n + (n > 1 ? ' Segmente' : ' Segment') + ').',
            ficheTrNbP: (l, n) => 'Durchgehender unbefestigter Abschnitt, Zustand {E2}: ' + l + ' (' + n + (n > 1 ? ' Segmente' : ' Segment') + ').',
            btnTroncon: 'Abschnitt auswählen',
            trEmbr: ' Bis zur ersten Abzweigung.',
            tipTronconNb: 'Wählt alle Segmente dieses Abschnitts auf der Karte aus. Das Routing beurteilt durchgehende unbefestigte Abschnitte auf Abkürzungen, und die App wird vor langen warnen.',
            tipTronconP: 'Wählt alle Segmente dieses Abschnitts auf der Karte aus. Der Zustand wirkt sich noch nicht auf das Routing aus; ab Anfang 2027 warnt die App vor langen Abschnitten im Zustand {E2}.',
            hGuideT: 'Leitfaden des Teams: einen Belag erkennen',
            hGuideB: '<p>Die Referenzfotos und Beschreibungen des Waze-Teams, vom besten Belag (Asphalt) bis zum schlechtesten (Sand). Im Zweifel sind sie maßgeblich.</p>',
            guideSource: 'Fotos und Beschreibungen: Waze-Team (Discuss, 14.12.2026), vom Waze-Server angezeigt.',
            gS2: 'Glatter dunkelgrauer oder schwarzer Bitumenbelag: die übliche moderne Straße.',
            gS3: 'Hellgraue, starre Zementplatten, oft mit sichtbaren Fugen oder geriffelter Oberfläche (rechts auf dem Foto, neben Asphalt).',
            gS4: 'Bitumen mit aufgewalztem Splitt (Oberflächenbehandlung): rauer als glatter Asphalt.',
            gS5: 'Gebrannte Ziegel in einem wiederkehrenden Muster, oft rot oder braun (Stadt- oder Altstadtstraßen).',
            gS6: 'Behauene rechteckige oder quadratische Steinblöcke, meist Granit, mit flacher Oberseite, in Reihen oder Bögen.',
            gS7: 'Natürlich gerundete, unregelmäßige Steine im Straßenbett: deutlich holpriger als behauenes Pflaster.',
            gS9: 'Loser Schotter oder Kies auf einem Unterbau.',
            gS10: 'Natürlich verdichteter Boden oder Erdweg, ohne zugefügte Steine.',
            gS11: 'Loser, weicher Sand (Wüsten-, Küsten- oder ländliche Sandwege).',
            hConsignesT: 'Vorgaben des Teams',
            hConsignesB: '<ol><li><b>Kein Segment teilen</b> wegen eines Belag- oder Zustandswechsels: den Wert wählen, der das ganze Segment am besten beschreibt. Beurteilen Sie, ob ein kurzer Abschnitt das Fahren wirklich verändert.</li><li><b>Im Zweifel allgemein bleiben</b> ({P1} oder {S8}): ohne aktuelles Foto nicht raten.</li><li><b>{E1} oder {E2}</b>: jede Community legt es nach der örtlichen Realität fest.</li><li><b>Tempo</b>: nach dem Produktionsstart unterstützt das Team gezielte Aktionen, MapRaids eingeschlossen. Nichts hindert Sie, anzugeben, was Sie kennen.</li></ol><p><b>Routing heute</b>: befestigte Beläge zählen als {P1}; Schotter, Erde, Sand und {S8} wie das alte Feld „Unbefestigt“. Der Zustand wirkt noch nicht. Später nutzt das Routing beides, nach Abstimmung mit den Communities.</p>',
            consPays: (p) => 'Definition von {E1} / {E2} für ' + p + ':',
            hTronconB: '<p><b>Durchgehender Abschnitt</b>: Bei einem unbefestigten Segment (oder einem im Zustand {E2}) nennt die Infokarte die Länge des durchgehenden Abschnitts darum herum, gezählt über die von WME geladenen Segmente. Laut Team betrachtet das Routing durchgehende unbefestigte Abschnitte, nicht einzelne Segmente, und die App wird vor langen warnen. Es hilft auch bei „nicht teilen“: 80 m Schotter mitten in einer befestigten Straße sind eine Insel, kein Abschnitt. Die Länge endet an der ersten Abzweigung und am Rand der geladenen Segmente, die etwas über die Ansicht hinausreichen: „≥“ kennzeichnet einen Abschnitt, der außerhalb der Ansicht endet und weitergehen kann.</p>',
            hMotifsB: 'Ab Zoom 17 erhält jeder genaue Belag zusätzlich sein Materialmuster im Rand (Fugen, Ziegel, Pflaster, Schotter…); Asphalt bleibt einfarbig. Allgemeine Werte werden in jeder Zoomstufe gestrichelt gezeichnet, damit man sie erkennt, ohne sich auf die Farbe zu verlassen. Die Muster lassen sich in den Einstellungen ausschalten.',
            sbHint: 'Zeigt Fahrbahnbelag und Straßenzustand (Project Manta) auf der Karte und findet Widersprüche.',
            secCalque: 'Ebene',
            lblCalque: 'Ebene anzeigen',
            lblFiche: 'Infokarte der ausgewählten Segmente',
            modeRev: 'Belag',
            modeEtat: 'Zustand',
            modeDeux: 'Beides',
            modeInhab: 'Auffälliges',
            modeHint: '„Auffälliges“ blendet den Normalfall ({P1} + {E1}) aus.',
            secZone: 'Sichtbarer Bereich',
            famPaved: 'Befestigt',
            famUnpaved: 'Unbefestigt',
            famEtat: 'Zustand',
            zoneVide: 'Hier ist kein Segment geladen (hineinzoomen).',
            btnCsv: 'Tabelle kopieren',
            csvOk: 'Kopiert.',
            csvKo: 'Kopieren vom Browser abgelehnt.',
            secCtl: 'Prüfungen',
            ctlTerre: 'Feldweg befestigt oder mit Zustand {E1}',
            ctlRapide: 'Autobahn, Schnellstraße oder Rampe unbefestigt',
            ctlDrapeau: 'Belag und Kästchen „Unbefestigt“ widersprechen sich',
            ctlMauvais: 'Schlechter Zustand auf Autobahn oder Schnellstraße',
            ctlCourt: (m) => 'Belagwechsel auf kurzem Abschnitt (unter ' + m + ')',
            ctlTip: 'Klick: das erste anzeigen',
            btnSuivant: 'Nächstes zeigen',
            ctlAucun: 'In diesem Bereich gibt es nichts zu prüfen.',
            ctlOff: 'aus',
            tipCtlBasc: 'Diese Prüfung ein- oder ausschalten (auf diesem Rechner gespeichert).',
            ctlPays: 'In diesem Land nicht verwendet.',
            ficheEffetIncertain: 'Routing heute: unsicher, das alte Kästchen „Unbefestigt“ und der Belag widersprechen sich. Der Zustand wirkt noch nicht.',
            secAide: 'Hilfe',
            hCommentT: 'Wie funktioniert es?',
            hCommentB: '<p>Das Skript liest Belag und Zustand jedes geladenen Segments, färbt sie auf einer eigenen Ebene ein und zählt sie.</p><p>Modi: <b>Belag</b> färbt jeden Belag, <b>Zustand</b> markiert nur schlechte Straßen (rote Striche), <b>Beides</b> kombiniert, <b>Auffälliges</b> blendet {P1} + {E1} aus, den Normalfall.</p><p>Die Prüfungen listen vermutlich falsche Segmente. Klicken Sie eine Zeile oder <b>Nächstes zeigen</b>: das Segment wird ausgewählt und zentriert, die Infokarte nennt den Grund.</p><p>Routing heute: ein unbefestigter Belag zählt wie das alte Kästchen „Unbefestigt“; der Zustand wirkt noch nicht.</p>',
            hReglesT: 'Regeln Ihres Landes',
            hReglesB: (p) => '<p>Land: <b>' + p + '</b>. Straßentypen und Schwellen der Prüfungen folgen den Regeln dieses Landes, die mit dem Skript veröffentlicht werden. Sie können sich ohne neue Version ändern.</p>',
            lnkDiscuss: 'Discuss-Thread',
            foot: 'Das Skript ändert die Karte nie.',
            sommeilAbsent: 'Dieses WME liefert den Belag noch nicht (Project Manta). Das Skript wartet und zeigt nichts an. WME neu laden, um erneut zu prüfen.',
            sommeilIllisible: 'Der Belag ist in dieser WME-Version nicht lesbar. Das Skript ruht, statt etwas Falsches anzuzeigen.',
            sommeilSansW: 'Diese WME-Version lässt das Skript die Belagsdaten nicht mehr prüfen. Das Skript ruht, bis es wieder möglich ist.',
            avisPartiel: 'WME liefert den Belag, aber nicht den Zustand: Straßen im Zustand {E2} können nicht angezeigt werden.',
            avisZ: 'Die Ebene kann in dieser Version nicht unter die WME-Straßen: die Farben werden als dünne Linie darüber gezeichnet.',
            sommeilAttente: 'Abfrage beim Waze-Server, ob der Belag veröffentlicht ist. Bis zur Antwort zeigt das Skript nichts statt Standardwerten an. Es versucht es selbst erneut (oder WME neu laden).',
            zoneLecture: 'Bereich wird gelesen…',
            ficheTitre: 'Road Surface',
            ficheRev: 'Belag',
            ficheEtat: 'Zustand',
            ficheEffetNb: 'Routing heute: wie das alte Kästchen „Unbefestigt“. Der Zustand wirkt noch nicht.',
            ficheEffetAucun: 'Routing heute: keine Wirkung. Der Zustand wirkt noch nicht.',
            ficheEffetType: (ty) => 'Routing heute: das des Straßentyps (' + ty + '), unabhängig vom Belag.',
            ficheMulti: (n) => n + ' Segmente ausgewählt',
            ficheMultiAlerte: (n, m) => n + (n > 1 ? ' gemeldete Segmente: ' : ' gemeldetes Segment: ') + m,
            ficheCtl: (i, n) => 'Prüfung ' + i + ' von ' + n,
            ficheFermer: 'Schließen',
            ficheSuivant: 'Weiter',
            majBtn: (v) => 'Version ' + v + ' ist verfügbar.',
            majInstall: 'Installieren',
            lblNonLus: 'Nicht gelesen (Belag unbekannt)',
            lblSansEtat: 'Zustand nicht angegeben',
            lblNonRoutiers: 'Keine Fahrstraßen (ohne Wirkung)',
            ficheNonLu: 'Der Belag dieses Segments ist nicht lesbar.',
            ficheType: 'Typ',
            ficheBoucle: 'Letztes erreicht: zurück zum ersten.',
            avisSautes: (n) => n + (n > 1 ? ' nicht mehr geladene Segmente wurden übersprungen' : ' nicht mehr geladenes Segment wurde übersprungen') + ': zurück zum Ausgangsbereich.',
            avisFin: 'Die übrigen Segmente sind nicht mehr geladen: zurück zum Ausgangsbereich.',
            csvVide: 'Nichts zu kopieren in diesem Bereich.',
            reglesPropres: 'Diese Werte gelten eigens für dieses Land.',
            reglesDefaut: 'Keine eigenen Regeln für dieses Land: es gelten die Standardwerte.',
            reglesInjoignable: 'Die Länderregeln konnten nicht geladen werden: es gelten die Standardwerte.',
            reglesFutur: 'Die Länderregeln haben ein neueres Format als dieses Skript: bitte aktualisieren. Es gelten die Standardwerte.',
            reglesValeurs: (a, b, c, m) => 'Prüfung „unbefestigt“: ' + a + '. Prüfung „schlechter Zustand“: ' + b + '. Prüfung „Feldweg“: ' + c + '. Kurzer Abschnitt: unter ' + m + '.',
            calqueNom: 'Fahrbahnbelag (WRS)',
            tipCalque: 'Blendet die farbige Ebene ein oder aus. Gleiche Wirkung wie ihr Kästchen im Menü „Ebenen“ der Karte.',
            tipFiche: 'Zeigt bei ausgewählten Segmenten eine kleine Infokarte auf der Karte: Belag, Zustand, Wirkung auf das Routing und warum eine Prüfung sie meldet.',
            tipModeRev: 'Färbt jedes Segment nach seinem Belag; der Zustand wird nicht gezeigt.',
            tipModeEtat: 'Markiert nur Segmente in schlechtem Zustand (rote Striche); Beläge werden nicht gefärbt.',
            tipModeDeux: 'Färbt alle Beläge und fügt rote Striche auf schlechten Segmenten hinzu.',
            tipModeInhab: 'Wie „Beides“, blendet aber {P1} + {E1} aus, den Normalfall: es bleibt nur, was auffällt.',
            tipCsv: 'Kopiert die Tabelle des sichtbaren Bereichs (Belag, Zustand, Segmente, Meter); in eine Tabellenkalkulation eingefügt, landet jeder Wert in seiner Spalte.',
            tipSuivant: 'Wählt das nächste gemeldete Segment aus und zentriert es, alle Prüfungen zusammen.',
            tipSuivantCtl: (c) => 'Wählt das nächste von dieser Prüfung gemeldete Segment aus und zentriert es: ' + c + '.',
            tipCtlTerre: 'Das Team plant, Feldwege in {S8} + {E2} umzuwandeln (wird noch geprüft). Ein befestigter Feldweg oder einer in gutem Zustand verdient einen Blick; nicht massenhaft korrigieren.',
            tipCtlRapide: 'Autobahnen, Schnellstraßen und Rampen sind fast immer befestigt. Die betroffenen Straßentypen hängen von den Regeln Ihres Landes ab. In manchen Ländern ist eine unbefestigte normal.',
            tipCtlDrapeau: 'Das alte Feld „Unbefestigt“ und der Belag widersprechen sich. Prüfen Sie den Belag auf einem Foto; stimmt er, ist das Feld veraltet.',
            tipCtlMauvais: 'Eine Autobahn oder Schnellstraße in schlechtem Zustand ist selten: prüfen, ob der Schaden dauerhaft ist. Eine Baustelle ist eine Sperrung, kein Zustand.',
            tipCtlCourt: (m) => 'Ein kurzes Segment, dessen Belag sich von beiden Nachbarn derselben Straße unterscheidet, alle drei genau angegeben. Prüfen: Eine Brücke oder Furt hat oft einen eigenen Belag; sonst ist es vielleicht ein Versehen (unter ' + m + ').',
            hCouleursT: 'Die Farben',
            hCouleursB: 'Jeder Belag hat seine Farbe, als Kontur auf beiden Seiten der WME-Straße, mit weißem Rand: die WME-Straße (und was andere Skripte darauf zeichnen) bleibt in der Mitte sichtbar. Die Striche für schlechten Zustand laufen auf der Straße selbst. Allgemeine Werte haben eine gestrichelte farbige Kontur. Befestigte Beläge in kühlen Farben (Grau, Blau, Violett), unbefestigte in warmen Farben (Orange, Ocker, Braun, Oliv). Schlechter Zustand: rote, weiß umrandete Striche. Befestigt und unbefestigt bleiben bei den drei häufigen Farbsehschwächen unterscheidbar; innerhalb einer Familie können sich zwei Beläge ähneln: der Name (Infokarte, Tabelle) zählt.',
            hCtlT: 'Die Prüfungen im Einzelnen',
            hFicheT: 'Die Infokarte auf der Karte',
            hFicheB: '<p>Der Seitenbereich schließt sich, sobald Sie etwas auf der Karte auswählen: die Infokarte übernimmt. Sie zeigt Belag und Zustand des ausgewählten Segments mit den Worten von WME und was das heute für das Routing ändert.</p><p>Bei mehreren Segmenten zeigt sie die Verteilung. Beim Durchgehen der Prüfungen nennt sie den Grund und bietet <b>Weiter</b> an.</p><p>Mit <b>×</b> schließen: sie kommt bei der nächsten Auswahl wieder.</p>',
            hLimitesT: 'Was das Skript nicht tut',
            hLimitesB: '<p><b>Es ändert die Karte nie.</b> Um einen Belag zu ändern, nutzen Sie den Segmentbereich von WME.</p><p>Das WME-SDK liefert Belag und Zustand noch nicht: das Skript liest sie in WME selbst, an einer einzigen Stelle, und ruht, falls sich WME ändert. In einem WME ohne Project Manta wartet es und zeigt nichts.</p><p>Es sieht nur die von WME geladenen Segmente: hineinzoomen, um mehr zu sehen. Die Kilometer zählen die ganze Länge jedes Segments, das den Bildschirm berührt oder sehr nah daran vorbeiführt.</p>',
        },
        es: {
            secPrec: 'Precisión de la zona',
            precLibKm: 'de la red viaria visible tiene un firme preciso (por longitud)',
            precLibSeg: 'de los segmentos viarios visibles tienen un firme preciso',
            precPb: 'Pavimentado, precisado',
            precPnb: 'Sin pavimentar, precisado',
            precGen: 'Aún genérico ({P1} o {S8})',
            precHint: 'Solo vías de circulación: senderos, escaleras, ferris y vías férreas quedan fuera. Como dice el equipo de Waze: en caso de duda, el valor genérico es la respuesta correcta. El objetivo no es el 100 %.',
            precVide: 'Ninguna vía en esta zona.',
            precAucun: 'Todas las vías de esta zona tienen un firme preciso.',
            btnNp: 'Ver el siguiente sin precisar',
            tipNp: 'Selecciona y centra el siguiente segmento aún en {P1} o {S8}, los más largos primero. Precíselo solo si una foto reciente o su conocimiento del lugar muestra claramente el firme.',
            legHint: 'Clic: ocultar · doble clic: mostrar solo este',
            legTout: 'Todo',
            legRien: 'Nada',
            legNul: 'Sin efecto en este modo',
            legToutAfficher: 'Mostrar todo',
            legMasquees: (n) => n + (n > 1 ? ' valores ocultos en el mapa' : ' valor oculto en el mapa'),
            tipLeg: 'Clic: oculta o muestra este valor en el mapa. Doble clic (o Mayús+clic): muestra solo este. Los recuentos y los controles no cambian. Se recuerda en este ordenador.',
            tipTout: 'Muestra todos los valores en el mapa.',
            tipRien: 'Quita todos los valores del mapa.',
            generique: 'genérico',
            secReglages: 'Ajustes',
            lblUnite: 'Medir la precisión por',
            uniteLong: 'Longitud',
            uniteSeg: 'Segmentos',
            tipUnite: 'Cómo se cuenta el porcentaje de precisión: por longitud de vía o por número de segmentos.',
            lblMotifs: 'Texturas del material (zoom 17 y más)',
            tipMotifs: 'A partir del zoom 17, dibuja en el contorno la textura de cada firme preciso (juntas, ladrillos, adoquines, grava, tierra, arena). Desactívelo para un mapa más ligero.',
            ficheNp: (i, n) => 'Sin precisar ' + i + ' de ' + n,
            ficheTrNb: (l, n) => 'Tramo sin pavimentar continuo: ' + l + ' (' + n + (n > 1 ? ' segmentos' : ' segmento') + ').',
            ficheTrP: (l, n) => 'Tramo continuo en estado {E2}: ' + l + ' (' + n + (n > 1 ? ' segmentos' : ' segmento') + ').',
            ficheTrNbP: (l, n) => 'Tramo sin pavimentar continuo, estado {E2}: ' + l + ' (' + n + (n > 1 ? ' segmentos' : ' segmento') + ').',
            btnTroncon: 'Seleccionar el tramo',
            trEmbr: ' Hasta la primera bifurcación.',
            tipTronconNb: 'Selecciona en el mapa todos los segmentos de este tramo. El enrutamiento juzga los tramos sin pavimentar continuos en los atajos, y la app avisará de los largos.',
            tipTronconP: 'Selecciona en el mapa todos los segmentos de este tramo. El estado aún no afecta al enrutamiento; desde principios de 2027 la app avisará de los tramos largos en estado {E2}.',
            hGuideT: 'Guía del equipo: reconocer un firme',
            hGuideB: '<p>Las fotos y descripciones de referencia publicadas por el equipo de Waze, del mejor firme (asfalto) al peor (arena). En caso de duda, son la referencia.</p>',
            guideSource: 'Fotos y descripciones: equipo de Waze (Discuss, 14/12/2026), mostradas desde el servidor de Waze.',
            gS2: 'Pavimento bituminoso liso gris oscuro o negro: la carretera moderna habitual.',
            gS3: 'Losas de cemento gris claro, rígidas, a menudo con juntas visibles o superficie ranurada (a la derecha en la foto, junto al asfalto).',
            gS4: 'Betún cubierto de gravilla prensada (tratamiento superficial): más rugoso que el asfalto liso.',
            gS5: 'Ladrillos de arcilla cocida en un patrón repetido, a menudo rojos o marrones (calles urbanas o históricas).',
            gS6: 'Bloques de piedra tallada rectangulares o cuadrados, normalmente granito, de cara plana, en hileras o arcos.',
            gS7: 'Piedras redondeadas e irregulares en la calzada: claramente más irregular que el adoquín tallado.',
            gS9: 'Piedra triturada o grava suelta sobre la explanada.',
            gS10: 'Suelo natural compactado o camino de tierra, sin piedra añadida.',
            gS11: 'Arena suelta y blanda (pistas desérticas, costeras o rurales).',
            hConsignesT: 'Las pautas del equipo',
            hConsignesB: '<ol><li><b>No divida un segmento</b> por un cambio de firme o de estado: elija el valor que mejor describa todo el segmento. Juzgue si un tramo corto cambia de verdad la conducción.</li><li><b>En caso de duda, quédese en genérico</b> ({P1} o {S8}): sin foto reciente, no adivine.</li><li><b>{E1} o {E2}</b>: cada comunidad lo define según la realidad local.</li><li><b>Ritmo</b>: tras el paso a producción, el equipo apoyará esfuerzos específicos, MapRaids incluidos. Nada impide precisar lo que usted conoce.</li></ol><p><b>Enrutamiento hoy</b>: los firmes pavimentados cuentan como {P1}; grava, tierra, arena y {S8} como la antigua casilla «Sin pavimentar». El estado aún no tiene efecto. Más adelante, el enrutamiento usará ambos, tras consultar a las comunidades.</p>',
            consPays: (p) => 'Definición de {E1} / {E2} para ' + p + ':',
            hTronconB: '<p><b>Tramo continuo</b>: para un segmento sin pavimentar (o en estado {E2}), la ficha añade la longitud del tramo continuo a su alrededor, contada sobre los segmentos cargados por WME. Según el equipo, el enrutamiento juzga tramos sin pavimentar continuos, no segmentos sueltos, y la app avisará de los largos. También ayuda con «no dividir»: 80 m de grava en medio de una vía pavimentada son una isla, no un tramo. La longitud se detiene en la primera bifurcación y en el borde de los segmentos cargados, que rebasan un poco la vista: «≥» señala un tramo que termina fuera de la vista y puede seguir más allá.</p>',
            hMotifsB: 'A partir del zoom 17, cada firme preciso recibe además su textura en el contorno (juntas, ladrillos, adoquines, grava…); el asfalto queda liso. Los genéricos se dibujan a trazos en cualquier zoom, para reconocerlos sin depender del color. Las texturas se desactivan en los ajustes.',
            sbHint: 'Muestra el firme y el estado de las vías (Project Manta) en el mapa y detecta incoherencias.',
            secCalque: 'Capa',
            lblCalque: 'Mostrar la capa',
            lblFiche: 'Ficha de los segmentos seleccionados',
            modeRev: 'Firme',
            modeEtat: 'Estado',
            modeDeux: 'Ambos',
            modeInhab: 'Lo inusual',
            modeHint: '«Lo inusual» oculta el caso por defecto ({P1} + {E1}).',
            secZone: 'Zona visible',
            famPaved: 'Pavimentados',
            famUnpaved: 'Sin pavimentar',
            famEtat: 'Estado',
            zoneVide: 'No hay segmentos cargados aquí (acerque el zoom).',
            btnCsv: 'Copiar la tabla',
            csvOk: 'Copiado.',
            csvKo: 'El navegador ha rechazado la copia.',
            secCtl: 'Controles',
            ctlTerre: 'Camino de tierra pavimentado o con estado {E1}',
            ctlRapide: 'Autopista, autovía o ramal sin pavimentar',
            ctlDrapeau: 'Firme y casilla «Sin pavimentar» en desacuerdo',
            ctlMauvais: 'Mal estado en autopista o autovía',
            ctlCourt: (m) => 'Cambio de firme en un tramo corto (menos de ' + m + ')',
            ctlTip: 'Clic: ver el primero',
            btnSuivant: 'Ver el siguiente',
            ctlAucun: 'Nada que revisar en esta zona.',
            ctlOff: 'desactivado',
            tipCtlBasc: 'Activar o desactivar este control (se recuerda en este ordenador).',
            ctlPays: 'No se usa en este país.',
            ficheEffetIncertain: 'Enrutamiento hoy: incierto, la antigua casilla «Sin pavimentar» y el firme se contradicen. El estado aún no tiene efecto.',
            secAide: 'Ayuda',
            hCommentT: '¿Cómo funciona?',
            hCommentB: '<p>El script lee el firme y el estado de cada segmento cargado en pantalla, los colorea en una capa propia y los cuenta.</p><p>Modos: <b>Firme</b> colorea todos los firmes, <b>Estado</b> solo marca las vías en mal estado (trazos rojos), <b>Ambos</b> combina, <b>Lo inusual</b> oculta {P1} + {E1}, el caso por defecto.</p><p>Los controles listan segmentos probablemente erróneos. Haga clic en una línea o en <b>Ver el siguiente</b>: el segmento se selecciona y se centra, y la ficha del mapa explica por qué.</p><p>Enrutamiento hoy: un firme sin pavimentar cuenta como la antigua casilla «Sin pavimentar»; el estado aún no tiene efecto.</p>',
            hReglesT: 'Reglas de su país',
            hReglesB: (p) => '<p>País: <b>' + p + '</b>. Los tipos de vía y los umbrales de los controles siguen las reglas de este país, publicadas con el script. Pueden cambiar sin nueva versión.</p>',
            lnkDiscuss: 'Hilo en Discuss',
            foot: 'El script nunca modifica el mapa.',
            sommeilAbsent: 'Este WME aún no proporciona el firme (Project Manta). El script espera y no muestra nada. Recargue WME para volver a comprobarlo.',
            sommeilIllisible: 'El firme no se puede leer en esta versión de WME. El script se suspende en lugar de mostrar algo falso.',
            sommeilSansW: 'Esta versión de WME ya no permite al script comprobar los datos de firme. El script se suspende hasta que pueda de nuevo.',
            avisPartiel: 'WME da el firme pero no el estado: las vías en estado {E2} no se pueden mostrar.',
            avisZ: 'La capa no puede pasar bajo las vías de WME en esta versión: los colores se trazan con una línea fina encima.',
            sommeilAttente: 'Consultando al servidor de Waze si el firme está publicado. Hasta que responda, el script no muestra nada en lugar de valores por defecto. Lo reintenta solo (o recargue WME).',
            zoneLecture: 'Leyendo la zona…',
            ficheTitre: 'Road Surface',
            ficheRev: 'Firme',
            ficheEtat: 'Estado',
            ficheEffetNb: 'Enrutamiento hoy: como la antigua casilla «Sin pavimentar». El estado aún no tiene efecto.',
            ficheEffetAucun: 'Enrutamiento hoy: sin efecto. El estado aún no tiene efecto.',
            ficheEffetType: (ty) => 'Enrutamiento hoy: el del tipo de vía (' + ty + '), sea cual sea el firme.',
            ficheMulti: (n) => n + ' segmentos seleccionados',
            ficheMultiAlerte: (n, m) => n + (n > 1 ? ' segmentos señalados: ' : ' segmento señalado: ') + m,
            ficheCtl: (i, n) => 'Control ' + i + ' de ' + n,
            ficheFermer: 'Cerrar',
            ficheSuivant: 'Siguiente',
            majBtn: (v) => 'La versión ' + v + ' está disponible.',
            majInstall: 'Instalar',
            lblNonLus: 'No leídos (firme desconocido)',
            lblSansEtat: 'Estado sin indicar',
            lblNonRoutiers: 'Vías no para vehículos (sin efecto)',
            ficheNonLu: 'El firme de este segmento no se puede leer.',
            ficheType: 'Tipo',
            ficheBoucle: 'Último alcanzado: se vuelve al primero.',
            avisSautes: (n) => n + (n > 1 ? ' segmentos ya no cargados se han saltado' : ' segmento ya no cargado se ha saltado') + ': vuelva hacia la zona de partida.',
            avisFin: 'Los segmentos restantes ya no están cargados: vuelva hacia la zona de partida.',
            csvVide: 'Nada que copiar en esta zona.',
            reglesPropres: 'Estos valores son propios de este país.',
            reglesDefaut: 'No hay reglas propias de este país: son los valores por defecto.',
            reglesInjoignable: 'No se pudieron cargar las reglas de los países: son los valores por defecto.',
            reglesFutur: 'Las reglas de los países tienen un formato más reciente que este script: actualícelo. Son los valores por defecto.',
            reglesValeurs: (a, b, c, m) => 'Control «sin pavimentar»: ' + a + '. Control «mal estado»: ' + b + '. Control «camino de tierra»: ' + c + '. Tramo corto: menos de ' + m + '.',
            calqueNom: 'Firme (WRS)',
            tipCalque: 'Muestra u oculta la capa de colores. Mismo efecto que su casilla en el menú «Capas» del mapa.',
            tipFiche: 'Muestra una pequeña ficha en el mapa cuando hay segmentos seleccionados: firme, estado, efecto en el enrutamiento y por qué un control lo señala.',
            tipModeRev: 'Colorea cada segmento según su firme; el estado no se muestra.',
            tipModeEtat: 'Solo marca los segmentos en mal estado (trazos rojos); los firmes no se colorean.',
            tipModeDeux: 'Colorea todos los firmes y añade trazos rojos en los segmentos en mal estado.',
            tipModeInhab: 'Como «Ambos», pero oculta {P1} + {E1}, el caso por defecto: solo queda lo que se sale de lo normal.',
            tipCsv: 'Copia la tabla de la zona visible (firme, estado, segmentos, metros); al pegarla en una hoja de cálculo, cada valor cae en su columna.',
            tipSuivant: 'Selecciona y centra el siguiente segmento señalado, todos los controles juntos.',
            tipSuivantCtl: (c) => 'Selecciona y centra el siguiente segmento señalado por este control: ' + c + '.',
            tipCtlTerre: 'El equipo prevé pasar los caminos de tierra a {S8} + {E2} (en verificación). Uno pavimentado, o en buen estado, merece un vistazo; no lo corrija en masa.',
            tipCtlRapide: 'Autopistas, autovías y ramales casi siempre están pavimentados. Los tipos de vía afectados dependen de las reglas de su país. En algunos países, una sin pavimentar es normal.',
            tipCtlDrapeau: 'La antigua casilla «Sin pavimentar» y el firme se contradicen. Compruebe el firme en una foto; si es correcto, la casilla es la que está desfasada.',
            tipCtlMauvais: 'Una autopista o autovía en mal estado es rara: compruebe que el deterioro es duradero. Unas obras son un cierre, no un estado.',
            tipCtlCourt: (m) => 'Un segmento corto cuyo firme difiere de sus dos vecinos de la misma calle, los tres precisados. Compruebe: un puente o un vado suelen tener su propio firme; en otro caso, quizá sea un descuido (menos de ' + m + ').',
            hCouleursT: 'Los colores',
            hCouleursB: 'Cada firme tiene su color, dibujado como contorno a ambos lados de la vía de WME, con un borde blanco: la vía de WME (y lo que otros scripts dibujan en ella) sigue visible en el centro. Los trazos de mal estado van sobre la propia vía. Los genéricos tienen un contorno de color a trazos. Los pavimentados van en colores fríos (grises, azules, violetas), los no pavimentados en colores cálidos (naranja, ocre, marrón, oliva). Mal estado: trazos rojos bordeados de blanco. Pavimentados y no pavimentados siguen siendo distintos para los tres daltonismos comunes; dentro de una familia, dos firmes pueden parecerse: el nombre (ficha, tabla) es lo que cuenta.',
            hCtlT: 'Los controles, uno por uno',
            hFicheT: 'La ficha en el mapa',
            hFicheB: '<p>El panel lateral se cierra en cuanto se selecciona algo en el mapa: la ficha toma el relevo. Muestra el firme y el estado del segmento seleccionado, con las palabras de WME, y lo que eso cambia hoy en el enrutamiento.</p><p>Con varios segmentos seleccionados, da el reparto. Al recorrer los controles, dice por qué se señala el segmento y ofrece <b>Siguiente</b>.</p><p>Ciérrela con <b>×</b>: vuelve en la siguiente selección.</p>',
            hLimitesT: 'Lo que el script no hace',
            hLimitesB: '<p><b>Nunca modifica el mapa.</b> Para cambiar un firme, use el panel del segmento de WME.</p><p>El SDK de WME aún no proporciona el firme ni el estado: el script los lee en el propio WME, en un único lugar, y se suspende si WME cambia. En un WME sin Project Manta, espera y no muestra nada.</p><p>Solo ve los segmentos cargados por WME: acerque el zoom para ver más. Los kilómetros cuentan la longitud entera de cada segmento que toca la pantalla o pasa muy cerca.</p>',
        },
        it: {
            secPrec: 'Precisione della zona',
            precLibKm: 'della rete stradale visibile ha un fondo preciso (per lunghezza)',
            precLibSeg: 'dei segmenti stradali visibili hanno un fondo preciso',
            precPb: 'Asfaltato, precisato',
            precPnb: 'Non asfaltato, precisato',
            precGen: 'Ancora generico ({P1} o {S8})',
            precHint: 'Solo strade: sentieri, scale, traghetti e ferrovie sono esclusi. Come ricorda lo staff di Waze: nel dubbio, il valore generico è la risposta giusta. L’obiettivo non è il 100 %.',
            precVide: 'Nessuna strada in questa zona.',
            precAucun: 'Tutte le strade di questa zona hanno un fondo preciso.',
            btnNp: 'Vedi il prossimo non precisato',
            tipNp: 'Seleziona e centra il prossimo segmento ancora {P1} o {S8}, i più lunghi per primi. Precisalo solo se una foto recente o la tua conoscenza del luogo mostra chiaramente il fondo.',
            legHint: 'Clic: nascondi · doppio clic: mostra solo questo',
            legTout: 'Tutto',
            legRien: 'Niente',
            legNul: 'Nessun effetto in questa modalità',
            legToutAfficher: 'Mostra tutto',
            legMasquees: (n) => n + (n > 1 ? ' valori nascosti sulla mappa' : ' valore nascosto sulla mappa'),
            tipLeg: 'Clic: nasconde o mostra questo valore sulla mappa. Doppio clic (o Maiusc+clic): mostra solo questo. Conteggi e controlli non cambiano. Ricordato su questo computer.',
            tipTout: 'Mostra tutti i valori sulla mappa.',
            tipRien: 'Toglie tutti i valori dalla mappa.',
            generique: 'generico',
            secReglages: 'Impostazioni',
            lblUnite: 'Misura la precisione per',
            uniteLong: 'Lunghezza',
            uniteSeg: 'Segmenti',
            tipUnite: 'Come si conta la percentuale di precisione: per lunghezza di strada o per numero di segmenti.',
            lblMotifs: 'Motivi del materiale (zoom 17 e oltre)',
            tipMotifs: 'Dallo zoom 17 disegna nel contorno la trama di ogni fondo preciso (giunti, mattoni, cubetti, ghiaia, terra, sabbia). Disattivalo per una mappa più leggera.',
            ficheNp: (i, n) => 'Non precisato ' + i + ' di ' + n,
            ficheTrNb: (l, n) => 'Tratto non asfaltato continuo: ' + l + ' (' + n + (n > 1 ? ' segmenti' : ' segmento') + ').',
            ficheTrP: (l, n) => 'Tratto continuo in stato {E2}: ' + l + ' (' + n + (n > 1 ? ' segmenti' : ' segmento') + ').',
            ficheTrNbP: (l, n) => 'Tratto non asfaltato continuo, stato {E2}: ' + l + ' (' + n + (n > 1 ? ' segmenti' : ' segmento') + ').',
            btnTroncon: 'Seleziona il tratto',
            trEmbr: ' Fino al primo bivio.',
            tipTronconNb: 'Seleziona sulla mappa tutti i segmenti di questo tratto. L’instradamento valuta i tratti non asfaltati continui sulle scorciatoie, e l’app avviserà di quelli lunghi.',
            tipTronconP: 'Seleziona sulla mappa tutti i segmenti di questo tratto. Lo stato non influisce ancora sull’instradamento; da inizio 2027 l’app avviserà dei tratti lunghi in stato {E2}.',
            hGuideT: 'Guida dello staff: riconoscere un fondo',
            hGuideB: '<p>Le foto e le descrizioni di riferimento pubblicate dallo staff di Waze, dal fondo migliore (asfalto) al peggiore (sabbia). Nel dubbio, fanno fede.</p>',
            guideSource: 'Foto e descrizioni: staff di Waze (Discuss, 14/12/2026), mostrate dal server di Waze.',
            gS2: 'Pavimentazione bituminosa liscia grigio scuro o nera: la strada moderna comune.',
            gS3: 'Lastre di cemento grigio chiaro, rigide, spesso con giunti visibili o superficie scanalata (a destra nella foto, accanto all’asfalto).',
            gS4: 'Bitume ricoperto di pietrisco pressato (trattamento superficiale): più ruvido dell’asfalto liscio.',
            gS5: 'Mattoni di argilla cotta posati in uno schema regolare, spesso rossi o marroni (strade urbane o storiche).',
            gS6: 'Blocchi di pietra tagliata rettangolari o quadrati, di solito granito, con superficie piana, in file o ad archi.',
            gS7: 'Pietre arrotondate e irregolari nella carreggiata: nettamente più sconnesso dei cubetti tagliati.',
            gS9: 'Pietrisco o ciottoli non legati posati sul fondo stradale.',
            gS10: 'Terreno naturale compattato o strada di terra, senza pietre aggiunte.',
            gS11: 'Sabbia sciolta e morbida (piste desertiche, costiere o rurali).',
            hConsignesT: 'Le indicazioni dello staff',
            hConsignesB: '<ol><li><b>Non dividere un segmento</b> per un cambio di fondo o di stato: scegli il valore che descrive meglio tutto il segmento. Valuta se un breve tratto cambia davvero la guida.</li><li><b>Nel dubbio, resta generico</b> ({P1} o {S8}): senza foto recente, non indovinare.</li><li><b>{E1} o {E2}</b>: ogni comunità lo definisce secondo la realtà locale.</li><li><b>Ritmo</b>: dopo il rilascio in produzione, lo staff sosterrà sforzi mirati, MapRaid compresi. Niente vieta di precisare ciò che conosci.</li></ol><p><b>Instradamento oggi</b>: i fondi asfaltati contano come {P1}; ghiaia, terra, sabbia e {S8} come la vecchia casella «Non asfaltata». Lo stato non ha ancora effetto. In seguito l’instradamento userà entrambi, dopo aver consultato le comunità.</p>',
            consPays: (p) => 'Definizione di {E1} / {E2} per ' + p + ':',
            hTronconB: '<p><b>Tratto continuo</b>: per un segmento non asfaltato (o in stato {E2}), la scheda aggiunge la lunghezza del tratto continuo intorno a esso, contata sui segmenti caricati da WME. Secondo lo staff, l’instradamento giudica i tratti non asfaltati continui, non i singoli segmenti, e l’app avviserà di quelli lunghi. Aiuta anche con «non dividere»: 80 m di ghiaia in mezzo a una strada asfaltata sono un’isola, non un tratto. La lunghezza si ferma al primo bivio e al bordo dei segmenti caricati, che vanno un po’ oltre la vista: «≥» indica un tratto che finisce fuori vista e può proseguire oltre.</p>',
            hMotifsB: 'Dallo zoom 17, ogni fondo preciso riceve anche il suo motivo nel contorno (giunti, mattoni, cubetti, ghiaia…); l’asfalto resta in tinta unita. I generici sono tracciati a tratteggio a ogni livello di zoom, per riconoscerli senza affidarsi al colore. I motivi si disattivano nelle impostazioni.',
            sbHint: 'Mostra il fondo stradale e lo stato delle strade (Project Manta) sulla mappa e trova le incoerenze.',
            secCalque: 'Livello',
            lblCalque: 'Mostra il livello',
            lblFiche: 'Scheda dei segmenti selezionati',
            modeRev: 'Fondo',
            modeEtat: 'Stato',
            modeDeux: 'Entrambi',
            modeInhab: 'L’insolito',
            modeHint: '«L’insolito» nasconde il caso predefinito ({P1} + {E1}).',
            secZone: 'Area visibile',
            famPaved: 'Asfaltati',
            famUnpaved: 'Non asfaltati',
            famEtat: 'Stato',
            zoneVide: 'Nessun segmento caricato qui (aumenta lo zoom).',
            btnCsv: 'Copia la tabella',
            csvOk: 'Copiato.',
            csvKo: 'Copia rifiutata dal browser.',
            secCtl: 'Controlli',
            ctlTerre: 'Strada sterrata asfaltata o con stato {E1}',
            ctlRapide: 'Autostrada, superstrada o rampa non asfaltata',
            ctlDrapeau: 'Fondo e casella «Non asfaltata» in disaccordo',
            ctlMauvais: 'Cattivo stato su autostrada o superstrada',
            ctlCourt: (m) => 'Cambio di fondo su un tratto breve (meno di ' + m + ')',
            ctlTip: 'Clic: vedi il primo',
            btnSuivant: 'Vedi il successivo',
            ctlAucun: 'Niente da controllare in quest’area.',
            ctlOff: 'disattivato',
            tipCtlBasc: 'Attiva o disattiva questo controllo (memorizzato su questo computer).',
            ctlPays: 'Non usato in questo paese.',
            ficheEffetIncertain: 'Instradamento oggi: incerto, la vecchia casella «Non asfaltata» e il fondo si contraddicono. Lo stato non ha ancora effetto.',
            secAide: 'Aiuto',
            hCommentT: 'Come funziona?',
            hCommentB: '<p>Lo script legge il fondo e lo stato di ogni segmento caricato sullo schermo, li colora su un livello proprio e li conta.</p><p>Modalità: <b>Fondo</b> colora tutti i fondi, <b>Stato</b> segna solo le strade in cattivo stato (trattini rossi), <b>Entrambi</b> combina, <b>L’insolito</b> nasconde {P1} + {E1}, il caso predefinito.</p><p>I controlli elencano segmenti probabilmente errati. Clicca una riga o <b>Vedi il successivo</b>: il segmento viene selezionato e centrato, e la scheda sulla mappa spiega perché.</p><p>Instradamento oggi: un fondo non asfaltato conta come la vecchia casella «Non asfaltata»; lo stato non ha ancora effetto.</p>',
            hReglesT: 'Regole del tuo paese',
            hReglesB: (p) => '<p>Paese: <b>' + p + '</b>. I tipi di strada e le soglie dei controlli seguono le regole di questo paese, pubblicate con lo script. Possono cambiare senza nuova versione.</p>',
            lnkDiscuss: 'Discussione su Discuss',
            foot: 'Lo script non modifica mai la mappa.',
            sommeilAbsent: 'Questo WME non fornisce ancora il fondo stradale (Project Manta). Lo script attende e non mostra nulla. Ricarica WME per verificare di nuovo.',
            sommeilIllisible: 'Il fondo stradale non è leggibile in questa versione di WME. Lo script si sospende invece di mostrare qualcosa di falso.',
            sommeilSansW: 'Questa versione di WME non permette più allo script di verificare i dati del fondo stradale. Lo script si sospende finché non potrà di nuovo.',
            avisPartiel: 'WME fornisce il fondo ma non lo stato: le strade in stato {E2} non possono essere mostrate.',
            avisZ: 'In questa versione il livello non può passare sotto le strade di WME: i colori sono tracciati con una linea sottile sopra.',
            sommeilAttente: 'Verifica presso il server di Waze: il fondo stradale è pubblicato? Finché non risponde, lo script non mostra nulla invece di valori predefiniti. Riprova da solo (o ricarica WME).',
            zoneLecture: 'Lettura della zona…',
            ficheTitre: 'Road Surface',
            ficheRev: 'Fondo',
            ficheEtat: 'Stato',
            ficheEffetNb: 'Instradamento oggi: come la vecchia casella «Non asfaltata». Lo stato non ha ancora effetto.',
            ficheEffetAucun: 'Instradamento oggi: nessun effetto. Lo stato non ha ancora effetto.',
            ficheEffetType: (ty) => 'Instradamento oggi: quello del tipo di strada (' + ty + '), qualunque sia il fondo.',
            ficheMulti: (n) => n + ' segmenti selezionati',
            ficheMultiAlerte: (n, m) => n + (n > 1 ? ' segmenti segnalati: ' : ' segmento segnalato: ') + m,
            ficheCtl: (i, n) => 'Controllo ' + i + ' di ' + n,
            ficheFermer: 'Chiudi',
            ficheSuivant: 'Successivo',
            majBtn: (v) => 'La versione ' + v + ' è disponibile.',
            majInstall: 'Installa',
            lblNonLus: 'Non letti (fondo sconosciuto)',
            lblSansEtat: 'Stato non indicato',
            lblNonRoutiers: 'Vie non stradali (senza effetto)',
            ficheNonLu: 'Il fondo di questo segmento non è leggibile.',
            ficheType: 'Tipo',
            ficheBoucle: 'Ultimo raggiunto: si riparte dal primo.',
            avisSautes: (n) => n + (n > 1 ? ' segmenti non più caricati sono stati saltati' : ' segmento non più caricato è stato saltato') + ': torna verso la zona di partenza.',
            avisFin: 'I segmenti rimanenti non sono più caricati: torna verso la zona di partenza.',
            csvVide: 'Niente da copiare in quest’area.',
            reglesPropres: 'Questi valori sono propri di questo paese.',
            reglesDefaut: 'Nessuna regola propria per questo paese: sono i valori predefiniti.',
            reglesInjoignable: 'Non è stato possibile caricare le regole dei paesi: sono i valori predefiniti.',
            reglesFutur: 'Le regole dei paesi hanno un formato più recente di questo script: aggiornalo. Sono i valori predefiniti.',
            reglesValeurs: (a, b, c, m) => 'Controllo «non asfaltato»: ' + a + '. Controllo «cattivo stato»: ' + b + '. Controllo «strada sterrata»: ' + c + '. Tratto corto: sotto ' + m + '.',
            calqueNom: 'Fondo stradale (WRS)',
            tipCalque: 'Mostra o nasconde il livello colorato. Stesso effetto della sua casella nel menu «Livelli» della mappa.',
            tipFiche: 'Mostra una piccola scheda sulla mappa quando ci sono segmenti selezionati: fondo, stato, effetto sull’instradamento e perché un controllo lo segnala.',
            tipModeRev: 'Colora ogni segmento secondo il fondo; lo stato non è mostrato.',
            tipModeEtat: 'Segna solo i segmenti in cattivo stato (trattini rossi); i fondi non sono colorati.',
            tipModeDeux: 'Colora tutti i fondi e aggiunge trattini rossi sui segmenti in cattivo stato.',
            tipModeInhab: 'Come «Entrambi», ma nasconde {P1} + {E1}, il caso predefinito: resta solo ciò che si nota.',
            tipCsv: 'Copia la tabella dell’area visibile (fondo, stato, segmenti, metri); incollata in un foglio di calcolo, ogni valore va nella sua colonna.',
            tipSuivant: 'Seleziona e centra il prossimo segmento segnalato, tutti i controlli insieme.',
            tipSuivantCtl: (c) => 'Seleziona e centra il prossimo segmento segnalato da questo controllo: ' + c + '.',
            tipCtlTerre: 'Lo staff prevede di convertire le strade sterrate in {S8} + {E2} (in verifica). Una asfaltata, o in buono stato, merita un controllo; non correggere in massa.',
            tipCtlRapide: 'Autostrade, superstrade e rampe sono quasi sempre asfaltate. I tipi di strada interessati dipendono dalle regole del tuo paese. In alcuni paesi una non asfaltata è normale.',
            tipCtlDrapeau: 'La vecchia casella «Non asfaltata» e il fondo si contraddicono. Verifica il fondo su una foto; se è giusto, è la casella a essere superata.',
            tipCtlMauvais: 'Un’autostrada o superstrada in cattivo stato è rara: verifica che il degrado sia duraturo. Un cantiere è una chiusura, non uno stato.',
            tipCtlCourt: (m) => 'Un segmento corto il cui fondo differisce dai due vicini della stessa via, tutti e tre precisati. Verifica: un ponte o un guado hanno spesso un fondo proprio; altrove forse è una svista (sotto ' + m + ').',
            hCouleursT: 'I colori',
            hCouleursB: 'Ogni fondo ha il suo colore, disegnato come contorno ai due lati della strada di WME, con un bordo bianco: la strada di WME (e ciò che altri script vi disegnano) resta visibile al centro. I trattini del cattivo stato corrono sulla strada stessa. I generici hanno un contorno colorato tratteggiato. Gli asfaltati in colori freddi (grigi, blu, viola), i non asfaltati in colori caldi (arancio, ocra, marrone, oliva). Cattivo stato: trattini rossi bordati di bianco. Asfaltati e non asfaltati restano distinti per i tre daltonismi più comuni; all’interno di una famiglia due fondi possono somigliarsi: fa fede il nome (scheda, tabella).',
            hCtlT: 'I controlli, uno per uno',
            hFicheT: 'La scheda sulla mappa',
            hFicheB: '<p>Il pannello laterale si chiude appena si seleziona qualcosa sulla mappa: la scheda prende il suo posto. Mostra il fondo e lo stato del segmento selezionato, con le parole di WME, e cosa cambia oggi per l’instradamento.</p><p>Con più segmenti selezionati, dà la ripartizione. Durante il giro dei controlli, dice perché il segmento è segnalato e propone <b>Successivo</b>.</p><p>Chiudila con <b>×</b>: torna alla selezione seguente.</p>',
            hLimitesT: 'Cosa lo script non fa',
            hLimitesB: '<p><b>Non modifica mai la mappa.</b> Per cambiare un fondo, usa il pannello del segmento di WME.</p><p>L’SDK di WME non fornisce ancora fondo e stato: lo script li legge in WME stesso, in un solo punto, e si sospende se WME cambia. In un WME senza Project Manta attende e non mostra nulla.</p><p>Vede solo i segmenti caricati da WME: aumenta lo zoom per vederne di più. I chilometri contano l’intera lunghezza di ogni segmento che tocca lo schermo o vi passa molto vicino.</p>',
        },
        'pt-BR': {
            secPrec: 'Precisão da área',
            precLibKm: 'da malha viária visível tem um pavimento preciso (por extensão)',
            precLibSeg: 'dos segmentos viários visíveis têm um pavimento preciso',
            precPb: 'Pavimentado, especificado',
            precPnb: 'Não pavimentado, especificado',
            precGen: 'Ainda genérico ({P1} ou {S8})',
            precHint: 'Somente vias de tráfego: trilhas, escadas, balsas e ferrovias ficam de fora. Como lembra a equipe do Waze: na dúvida, o valor genérico é a resposta certa. A meta não é 100 %.',
            precVide: 'Nenhuma via nesta área.',
            precAucun: 'Todas as vias desta área têm um pavimento preciso.',
            btnNp: 'Ver o próximo não especificado',
            tipNp: 'Seleciona e centraliza o próximo segmento ainda em {P1} ou {S8}, os mais longos primeiro. Especifique só se uma foto recente ou seu conhecimento do local mostrar o pavimento com clareza.',
            legHint: 'Clique: ocultar · clique duplo: mostrar só este',
            legTout: 'Tudo',
            legRien: 'Nada',
            legNul: 'Sem efeito neste modo',
            legToutAfficher: 'Mostrar tudo',
            legMasquees: (n) => n + (n > 1 ? ' valores ocultos no mapa' : ' valor oculto no mapa'),
            tipLeg: 'Clique: oculta ou mostra este valor no mapa. Clique duplo (ou Shift+clique): mostra só este. Contagens e verificações não mudam. Fica salvo neste computador.',
            tipTout: 'Mostra todos os valores no mapa.',
            tipRien: 'Tira todos os valores do mapa.',
            generique: 'genérico',
            secReglages: 'Configurações',
            lblUnite: 'Medir a precisão por',
            uniteLong: 'Extensão',
            uniteSeg: 'Segmentos',
            tipUnite: 'Como a porcentagem de precisão é contada: por extensão de via ou por número de segmentos.',
            lblMotifs: 'Texturas do material (zoom 17 ou mais)',
            tipMotifs: 'A partir do zoom 17, desenha no contorno a textura de cada pavimento preciso (juntas, tijolos, paralelepípedos, cascalho, terra, areia). Desative para um mapa mais leve.',
            ficheNp: (i, n) => 'Não especificado ' + i + ' de ' + n,
            ficheTrNb: (l, n) => 'Trecho não pavimentado contínuo: ' + l + ' (' + n + (n > 1 ? ' segmentos' : ' segmento') + ').',
            ficheTrP: (l, n) => 'Trecho contínuo em condição {E2}: ' + l + ' (' + n + (n > 1 ? ' segmentos' : ' segmento') + ').',
            ficheTrNbP: (l, n) => 'Trecho não pavimentado contínuo, condição {E2}: ' + l + ' (' + n + (n > 1 ? ' segmentos' : ' segmento') + ').',
            btnTroncon: 'Selecionar o trecho',
            trEmbr: ' Até a primeira bifurcação.',
            tipTronconNb: 'Seleciona no mapa todos os segmentos deste trecho. O roteamento avalia trechos não pavimentados contínuos em atalhos, e o app avisará sobre os longos.',
            tipTronconP: 'Seleciona no mapa todos os segmentos deste trecho. A condição ainda não afeta o roteamento; a partir do início de 2027 o app avisará sobre trechos longos em condição {E2}.',
            hGuideT: 'Guia da equipe: reconhecer um pavimento',
            hGuideB: '<p>As fotos e descrições de referência publicadas pela equipe do Waze, do melhor pavimento (asfalto) ao pior (areia). Na dúvida, elas são a referência.</p>',
            guideSource: 'Fotos e descrições: equipe do Waze (Discuss, 14/12/2026), exibidas a partir do servidor do Waze.',
            gS2: 'Pavimento betuminoso liso cinza-escuro ou preto: a via moderna comum.',
            gS3: 'Placas de cimento cinza-claro, rígidas, muitas vezes com juntas visíveis ou superfície ranhurada (à direita na foto, ao lado do asfalto).',
            gS4: 'Betume coberto de brita prensada (tratamento superficial): mais áspero que o asfalto liso.',
            gS5: 'Tijolos de argila cozida em padrão repetido, muitas vezes vermelhos ou marrons (ruas urbanas ou históricas).',
            gS6: 'Blocos de pedra talhada retangulares ou quadrados, geralmente granito, com topo plano, em fileiras ou arcos.',
            gS7: 'Pedras arredondadas e irregulares no leito: bem mais irregular que o paralelepípedo talhado.',
            gS9: 'Brita ou pedregulho solto sobre o leito da via.',
            gS10: 'Solo natural compactado ou estrada de terra, sem pedra adicionada.',
            gS11: 'Areia solta e fofa (trilhas de deserto, litoral ou zona rural).',
            hConsignesT: 'As orientações da equipe',
            hConsignesB: '<ol><li><b>Não divida um segmento</b> por mudança de pavimento ou condição: escolha o valor que melhor descreve o segmento inteiro. Avalie se um trecho curto muda de fato a condução.</li><li><b>Na dúvida, fique no genérico</b> ({P1} ou {S8}): sem foto recente, não adivinhe.</li><li><b>{E1} ou {E2}</b>: cada comunidade o define conforme a realidade local.</li><li><b>Ritmo</b>: após a liberação em produção, a equipe apoiará esforços direcionados, MapRaids incluídos. Nada impede de especificar o que você conhece.</li></ol><p><b>Roteamento hoje</b>: as superfícies pavimentadas contam como {P1}; cascalho, terra, areia e {S8} como a antiga caixa “Não pavimentada”. A condição ainda não tem efeito. Mais tarde, o roteamento usará os dois, após consulta às comunidades.</p>',
            consPays: (p) => 'Definição de {E1} / {E2} para ' + p + ':',
            hTronconB: '<p><b>Trecho contínuo</b>: para um segmento não pavimentado (ou em condição {E2}), a ficha acrescenta a extensão do trecho contínuo ao redor, contada nos segmentos carregados pelo WME. Segundo a equipe, o roteamento avalia trechos não pavimentados contínuos, não segmentos isolados, e o app avisará sobre os longos. Também ajuda no “não dividir”: 80 m de cascalho no meio de uma via pavimentada são uma ilha, não um trecho. O comprimento para na primeira bifurcação e na borda dos segmentos carregados, que passam um pouco da vista: “≥” indica um trecho que termina fora da vista e pode continuar além.</p>',
            hMotifsB: 'A partir do zoom 17, cada pavimento preciso recebe também sua textura no contorno (juntas, tijolos, paralelepípedos, cascalho…); o asfalto fica liso. Os genéricos são desenhados tracejados em qualquer zoom, para reconhecê-los sem depender da cor. As texturas podem ser desativadas nas configurações.',
            sbHint: 'Mostra o tipo de pavimento e a condição das vias (Project Manta) no mapa e aponta incoerências.',
            secCalque: 'Camada',
            lblCalque: 'Mostrar a camada',
            lblFiche: 'Ficha dos segmentos selecionados',
            modeRev: 'Pavimento',
            modeEtat: 'Condição',
            modeDeux: 'Ambos',
            modeInhab: 'O incomum',
            modeHint: '“O incomum” oculta o caso padrão ({P1} + {E1}).',
            secZone: 'Área visível',
            famPaved: 'Pavimentados',
            famUnpaved: 'Não pavimentados',
            famEtat: 'Condição',
            zoneVide: 'Nenhum segmento carregado aqui (aproxime o zoom).',
            btnCsv: 'Copiar a tabela',
            csvOk: 'Copiado.',
            csvKo: 'Cópia recusada pelo navegador.',
            secCtl: 'Verificações',
            ctlTerre: 'Estrada de terra pavimentada ou com condição {E1}',
            ctlRapide: 'Rodovia expressa, rodovia principal ou acesso não pavimentado',
            ctlDrapeau: 'Pavimento e caixa “Não pavimentada” em desacordo',
            ctlMauvais: 'Condição ruim em rodovia expressa ou principal',
            ctlCourt: (m) => 'Troca de pavimento num trecho curto (menos de ' + m + ')',
            ctlTip: 'Clique: ver o primeiro',
            btnSuivant: 'Ver o próximo',
            ctlAucun: 'Nada a verificar nesta área.',
            ctlOff: 'desativada',
            tipCtlBasc: 'Ativar ou desativar esta verificação (lembrado neste computador).',
            ctlPays: 'Não usada neste país.',
            ficheEffetIncertain: 'Roteamento hoje: incerto, a antiga caixa “Não pavimentada” e o pavimento se contradizem. A condição ainda não tem efeito.',
            secAide: 'Ajuda',
            hCommentT: 'Como funciona?',
            hCommentB: '<p>O script lê o pavimento e a condição de cada segmento carregado na tela, colore-os numa camada própria e conta-os.</p><p>Modos: <b>Pavimento</b> colore todos os pavimentos, <b>Condição</b> marca só as vias em condição ruim (traços vermelhos), <b>Ambos</b> combina, <b>O incomum</b> oculta {P1} + {E1}, o caso padrão.</p><p>As verificações listam segmentos provavelmente errados. Clique numa linha ou em <b>Ver o próximo</b>: o segmento é selecionado e centralizado, e a ficha no mapa diz por quê.</p><p>Roteamento hoje: uma superfície não pavimentada conta como a antiga caixa “Não pavimentada”; a condição ainda não tem efeito.</p>',
            hReglesT: 'Regras do seu país',
            hReglesB: (p) => '<p>País: <b>' + p + '</b>. Os tipos de via e os limites das verificações seguem as regras deste país, publicadas com o script. Podem mudar sem nova versão.</p>',
            lnkDiscuss: 'Tópico no Discuss',
            foot: 'O script nunca altera o mapa.',
            sommeilAbsent: 'Este WME ainda não fornece o pavimento (Project Manta). O script aguarda e não mostra nada. Recarregue o WME para verificar de novo.',
            sommeilIllisible: 'O pavimento não pode ser lido nesta versão do WME. O script fica em espera em vez de mostrar algo falso.',
            sommeilSansW: 'Esta versão do WME não permite mais ao script verificar os dados de pavimento. O script fica em espera até poder de novo.',
            avisPartiel: 'O WME fornece o pavimento, mas não a condição: as vias em condição {E2} não podem ser mostradas.',
            avisZ: 'Nesta versão, a camada não pode ficar sob as vias do WME: as cores são desenhadas como uma linha fina por cima.',
            sommeilAttente: 'Consultando o servidor do Waze se o pavimento está publicado. Até ele responder, o script não mostra nada em vez de valores padrão. Ele tenta de novo sozinho (ou recarregue o WME).',
            zoneLecture: 'Lendo a área…',
            ficheTitre: 'Road Surface',
            ficheRev: 'Pavimento',
            ficheEtat: 'Condição',
            ficheEffetNb: 'Roteamento hoje: como a antiga caixa “Não pavimentada”. A condição ainda não tem efeito.',
            ficheEffetAucun: 'Roteamento hoje: nenhum efeito. A condição ainda não tem efeito.',
            ficheEffetType: (ty) => 'Roteamento hoje: o do tipo de via (' + ty + '), qualquer que seja o pavimento.',
            ficheMulti: (n) => n + ' segmentos selecionados',
            ficheMultiAlerte: (n, m) => n + (n > 1 ? ' segmentos sinalizados: ' : ' segmento sinalizado: ') + m,
            ficheCtl: (i, n) => 'Verificação ' + i + ' de ' + n,
            ficheFermer: 'Fechar',
            ficheSuivant: 'Próximo',
            majBtn: (v) => 'A versão ' + v + ' está disponível.',
            majInstall: 'Instalar',
            lblNonLus: 'Não lidos (pavimento desconhecido)',
            lblSansEtat: 'Condição não informada',
            lblNonRoutiers: 'Vias não rodoviárias (sem efeito)',
            ficheNonLu: 'O pavimento deste segmento não pode ser lido.',
            ficheType: 'Tipo',
            ficheBoucle: 'Último alcançado: de volta ao primeiro.',
            avisSautes: (n) => n + (n > 1 ? ' segmentos que não estão mais carregados foram pulados' : ' segmento que não está mais carregado foi pulado') + ': volte para a área de partida.',
            avisFin: 'Os segmentos restantes não estão mais carregados: volte para a área de partida.',
            csvVide: 'Nada para copiar nesta área.',
            reglesPropres: 'Estes valores são próprios deste país.',
            reglesDefaut: 'Não há regras próprias deste país: são os valores padrão.',
            reglesInjoignable: 'Não foi possível carregar as regras dos países: são os valores padrão.',
            reglesFutur: 'As regras dos países estão num formato mais recente que este script: atualize-o. São os valores padrão.',
            reglesValeurs: (a, b, c, m) => 'Verificação “não pavimentado”: ' + a + '. Verificação “condição ruim”: ' + b + '. Verificação “estrada de terra”: ' + c + '. Trecho curto: menos de ' + m + '.',
            calqueNom: 'Pavimento (WRS)',
            tipCalque: 'Mostra ou oculta a camada colorida. Mesmo efeito da caixa dela no menu “Camadas” do mapa.',
            tipFiche: 'Mostra uma pequena ficha no mapa quando há segmentos selecionados: pavimento, condição, efeito no roteamento e por que uma verificação o aponta.',
            tipModeRev: 'Colore cada segmento conforme o pavimento; a condição não é mostrada.',
            tipModeEtat: 'Marca só os segmentos em condição ruim (traços vermelhos); os pavimentos não são coloridos.',
            tipModeDeux: 'Colore todos os pavimentos e acrescenta traços vermelhos nos segmentos em condição ruim.',
            tipModeInhab: 'Como “Ambos”, mas oculta {P1} + {E1}, o caso padrão: só fica o que chama a atenção.',
            tipCsv: 'Copia a tabela da área visível (pavimento, condição, segmentos, metros); colada numa planilha, cada valor cai na sua coluna.',
            tipSuivant: 'Seleciona e centraliza o próximo segmento apontado, todas as verificações juntas.',
            tipSuivantCtl: (c) => 'Seleciona e centraliza o próximo segmento sinalizado por esta verificação: ' + c + '.',
            tipCtlTerre: 'A equipe prevê converter as estradas de terra em {S8} + {E2} (em verificação). Uma pavimentada, ou em boa condição, merece uma olhada; não corrija em massa.',
            tipCtlRapide: 'Rodovias expressas, rodovias principais e acessos quase sempre são pavimentados. Os tipos de via em questão dependem das regras do seu país. Em alguns países, uma não pavimentada é normal.',
            tipCtlDrapeau: 'A antiga caixa “Não pavimentada” e o pavimento se contradizem. Confira o pavimento numa foto; se estiver certo, é a caixa que está desatualizada.',
            tipCtlMauvais: 'Uma rodovia expressa ou principal em condição ruim é rara: confira se o desgaste é duradouro. Obras são um fechamento, não uma condição.',
            tipCtlCourt: (m) => 'Um segmento curto cujo pavimento difere dos dois vizinhos da mesma rua, os três especificados. Confira: uma ponte ou um vau costumam ter pavimento próprio; fora isso, talvez seja um descuido (abaixo de ' + m + ').',
            hCouleursT: 'As cores',
            hCouleursB: 'Cada pavimento tem sua cor, desenhada como contorno dos dois lados da via do WME, com borda branca: a via do WME (e o que outros scripts desenham nela) continua visível no meio. Os traços de condição ruim correm sobre a própria via. Os genéricos têm um contorno colorido tracejado. Os pavimentados em cores frias (cinzas, azuis, violetas), os não pavimentados em cores quentes (laranja, ocre, marrom, oliva). Condição ruim: traços vermelhos com borda branca. Pavimentados e não pavimentados continuam distintos para os três daltonismos comuns; dentro de uma família, dois pavimentos podem se parecer: vale o nome (ficha, tabela).',
            hCtlT: 'As verificações, uma a uma',
            hFicheT: 'A ficha no mapa',
            hFicheB: '<p>O painel lateral fecha assim que algo é selecionado no mapa: a ficha assume. Ela mostra o pavimento e a condição do segmento selecionado, com as palavras do WME, e o que isso muda hoje no roteamento.</p><p>Com vários segmentos selecionados, dá a distribuição. Ao percorrer as verificações, diz por que o segmento foi apontado e oferece <b>Próximo</b>.</p><p>Feche-a com <b>×</b>: ela volta na próxima seleção.</p>',
            hLimitesT: 'O que o script não faz',
            hLimitesB: '<p><b>Ele nunca altera o mapa.</b> Para mudar um pavimento, use o painel do segmento do WME.</p><p>O SDK do WME ainda não fornece pavimento e condição: o script os lê no próprio WME, num único lugar, e fica em espera se o WME mudar. Num WME sem Project Manta, ele aguarda e não mostra nada.</p><p>Ele só vê os segmentos carregados pelo WME: aproxime o zoom para ver mais. Os quilômetros contam o comprimento inteiro de cada segmento que toca a tela ou passa bem perto dela.</p>',
        },
        'pt-PT': {
            secPrec: 'Precisão da área',
            precLibKm: 'da rede viária visível tem um pavimento preciso (por extensão)',
            precLibSeg: 'dos segmentos viários visíveis têm um pavimento preciso',
            precPb: 'Pavimentado, especificado',
            precPnb: 'Não pavimentado, especificado',
            precGen: 'Ainda genérico ({P1} ou {S8})',
            precHint: 'Só vias de circulação: trilhos, escadas, ferries e linhas férreas ficam de fora. Como lembra a equipa do Waze: na dúvida, o valor genérico é a resposta certa. O objetivo não são os 100 %.',
            precVide: 'Nenhuma via nesta área.',
            precAucun: 'Todas as vias desta área têm um pavimento preciso.',
            btnNp: 'Ver o seguinte não especificado',
            tipNp: 'Seleciona e centra o segmento seguinte ainda em {P1} ou {S8}, os mais longos primeiro. Especifique-o só se uma fotografia recente ou o seu conhecimento do local mostrar o pavimento com clareza.',
            legHint: 'Clique: ocultar · duplo clique: mostrar só este',
            legTout: 'Tudo',
            legRien: 'Nada',
            legNul: 'Sem efeito neste modo',
            legToutAfficher: 'Mostrar tudo',
            legMasquees: (n) => n + (n > 1 ? ' valores ocultos no mapa' : ' valor oculto no mapa'),
            tipLeg: 'Clique: oculta ou mostra este valor no mapa. Duplo clique (ou Shift+clique): mostra só este. As contagens e as verificações não mudam. Fica guardado neste computador.',
            tipTout: 'Mostra todos os valores no mapa.',
            tipRien: 'Retira todos os valores do mapa.',
            generique: 'genérico',
            secReglages: 'Definições',
            lblUnite: 'Medir a precisão por',
            uniteLong: 'Extensão',
            uniteSeg: 'Segmentos',
            tipUnite: 'Como se conta a percentagem de precisão: por extensão de via ou por número de segmentos.',
            lblMotifs: 'Texturas do material (zoom 17 ou mais)',
            tipMotifs: 'A partir do zoom 17, desenha no contorno a textura de cada pavimento preciso (juntas, tijolos, calçada, gravilha, terra, areia). Desative para um mapa mais leve.',
            ficheNp: (i, n) => 'Não especificado ' + i + ' de ' + n,
            ficheTrNb: (l, n) => 'Troço não pavimentado contínuo: ' + l + ' (' + n + (n > 1 ? ' segmentos' : ' segmento') + ').',
            ficheTrP: (l, n) => 'Troço contínuo em estado {E2}: ' + l + ' (' + n + (n > 1 ? ' segmentos' : ' segmento') + ').',
            ficheTrNbP: (l, n) => 'Troço não pavimentado contínuo, estado {E2}: ' + l + ' (' + n + (n > 1 ? ' segmentos' : ' segmento') + ').',
            btnTroncon: 'Selecionar o troço',
            trEmbr: ' Até à primeira bifurcação.',
            tipTronconNb: 'Seleciona no mapa todos os segmentos deste troço. O encaminhamento avalia troços não pavimentados contínuos em atalhos, e a app avisará dos longos.',
            tipTronconP: 'Seleciona no mapa todos os segmentos deste troço. O estado ainda não afeta o encaminhamento; a partir do início de 2027 a app avisará dos troços longos em estado {E2}.',
            hGuideT: 'Guia da equipa: reconhecer um pavimento',
            hGuideB: '<p>As fotografias e descrições de referência publicadas pela equipa do Waze, do melhor pavimento (asfalto) ao pior (areia). Na dúvida, são a referência.</p>',
            guideSource: 'Fotografias e descrições: equipa do Waze (Discuss, 14/12/2026), apresentadas a partir do servidor do Waze.',
            gS2: 'Pavimento betuminoso liso cinzento-escuro ou preto: a estrada moderna habitual.',
            gS3: 'Lajes de cimento cinzento-claro, rígidas, muitas vezes com juntas visíveis ou superfície ranhurada (à direita na fotografia, ao lado do asfalto).',
            gS4: 'Betume coberto de gravilha prensada (revestimento superficial): mais rugoso do que o asfalto liso.',
            gS5: 'Tijolos de barro cozido num padrão repetido, muitas vezes vermelhos ou castanhos (ruas urbanas ou históricas).',
            gS6: 'Blocos de pedra talhada retangulares ou quadrados, geralmente granito, de topo plano, em fiadas ou arcos.',
            gS7: 'Pedras arredondadas e irregulares no leito: bem mais irregular do que a calçada talhada.',
            gS9: 'Brita ou seixos soltos sobre o leito da estrada.',
            gS10: 'Solo natural compactado ou caminho de terra, sem pedra adicionada.',
            gS11: 'Areia solta e mole (trilhos de deserto, costeiros ou rurais).',
            hConsignesT: 'As orientações da equipa',
            hConsignesB: '<ol><li><b>Não divida um segmento</b> por uma mudança de pavimento ou de estado: escolha o valor que melhor descreve todo o segmento. Avalie se um troço curto muda realmente a condução.</li><li><b>Na dúvida, fique no genérico</b> ({P1} ou {S8}): sem fotografia recente, não adivinhe.</li><li><b>{E1} ou {E2}</b>: cada comunidade define-o de acordo com a realidade local.</li><li><b>Ritmo</b>: após a passagem a produção, a equipa apoiará esforços direcionados, MapRaids incluídos. Nada impede de especificar o que conhece.</li></ol><p><b>Encaminhamento hoje</b>: as superfícies pavimentadas contam como {P1}; gravilha, terra, areia e {S8} como a antiga caixa «Não pavimentada». O estado ainda não tem efeito. Mais tarde, o encaminhamento usará ambos, após consulta às comunidades.</p>',
            consPays: (p) => 'Definição de {E1} / {E2} para ' + p + ':',
            hTronconB: '<p><b>Troço contínuo</b>: para um segmento não pavimentado (ou em estado {E2}), a ficha acrescenta a extensão do troço contínuo à sua volta, contada nos segmentos carregados pelo WME. Segundo a equipa, o encaminhamento avalia troços não pavimentados contínuos, não segmentos isolados, e a app avisará dos longos. Também ajuda no «não dividir»: 80 m de gravilha a meio de uma estrada pavimentada são uma ilha, não um troço. O comprimento para na primeira bifurcação e no limite dos segmentos carregados, que ultrapassam um pouco a vista: «≥» indica um troço que termina fora da vista e pode continuar para lá.</p>',
            hMotifsB: 'A partir do zoom 17, cada pavimento preciso recebe também a sua textura no contorno (juntas, tijolos, calçada, gravilha…); o asfalto fica liso. Os genéricos são desenhados a tracejado em qualquer zoom, para os reconhecer sem depender da cor. As texturas desativam-se nas definições.',
            sbHint: 'Mostra o pavimento e o estado das estradas (Project Manta) no mapa e assinala incoerências.',
            secCalque: 'Camada',
            lblCalque: 'Mostrar a camada',
            lblFiche: 'Ficha dos segmentos selecionados',
            modeRev: 'Pavimento',
            modeEtat: 'Estado',
            modeDeux: 'Ambos',
            modeInhab: 'O invulgar',
            modeHint: '«O invulgar» oculta o caso por omissão ({P1} + {E1}).',
            secZone: 'Área visível',
            famPaved: 'Pavimentados',
            famUnpaved: 'Não pavimentados',
            famEtat: 'Estado',
            zoneVide: 'Nenhum segmento carregado aqui (aproxime o zoom).',
            btnCsv: 'Copiar a tabela',
            csvOk: 'Copiado.',
            csvKo: 'Cópia recusada pelo navegador.',
            secCtl: 'Verificações',
            ctlTerre: 'Caminho de terra pavimentado ou com estado {E1}',
            ctlRapide: 'Autoestrada, via rápida ou ramal não pavimentado',
            ctlDrapeau: 'Pavimento e caixa «Não pavimentada» em desacordo',
            ctlMauvais: 'Mau estado em autoestrada ou via rápida',
            ctlCourt: (m) => 'Mudança de pavimento num troço curto (menos de ' + m + ')',
            ctlTip: 'Clique: ver o primeiro',
            btnSuivant: 'Ver o seguinte',
            ctlAucun: 'Nada a verificar nesta área.',
            ctlOff: 'desativada',
            tipCtlBasc: 'Ativar ou desativar esta verificação (memorizado neste computador).',
            ctlPays: 'Não usada neste país.',
            ficheEffetIncertain: 'Encaminhamento hoje: incerto, a antiga caixa «Não pavimentada» e o pavimento contradizem-se. O estado ainda não tem efeito.',
            secAide: 'Ajuda',
            hCommentT: 'Como funciona?',
            hCommentB: '<p>O script lê o pavimento e o estado de cada segmento carregado no ecrã, colore-os numa camada própria e conta-os.</p><p>Modos: <b>Pavimento</b> colore todos os pavimentos, <b>Estado</b> marca só as estradas em mau estado (traços vermelhos), <b>Ambos</b> combina, <b>O invulgar</b> oculta {P1} + {E1}, o caso por omissão.</p><p>As verificações listam segmentos provavelmente errados. Clique numa linha ou em <b>Ver o seguinte</b>: o segmento é selecionado e centrado, e a ficha no mapa diz porquê.</p><p>Encaminhamento hoje: uma superfície não pavimentada conta como a antiga caixa «Não pavimentada»; o estado ainda não tem efeito.</p>',
            hReglesT: 'Regras do seu país',
            hReglesB: (p) => '<p>País: <b>' + p + '</b>. Os tipos de via e os limiares das verificações seguem as regras deste país, publicadas com o script. Podem mudar sem nova versão.</p>',
            lnkDiscuss: 'Tópico no Discuss',
            foot: 'O script nunca altera o mapa.',
            sommeilAbsent: 'Este WME ainda não fornece o pavimento (Project Manta). O script aguarda e não mostra nada. Recarregue o WME para voltar a verificar.',
            sommeilIllisible: 'O pavimento não pode ser lido nesta versão do WME. O script fica em pausa em vez de mostrar algo falso.',
            sommeilSansW: 'Esta versão do WME já não permite ao script verificar os dados de pavimento. O script fica em pausa até o poder de novo.',
            avisPartiel: 'O WME fornece o pavimento, mas não o estado: as estradas em estado {E2} não podem ser mostradas.',
            avisZ: 'Nesta versão, a camada não pode ficar sob as vias do WME: as cores são desenhadas como uma linha fina por cima.',
            sommeilAttente: 'A verificar junto do servidor do Waze se o pavimento está publicado. Até responder, o script não mostra nada em vez de valores predefinidos. Volta a tentar sozinho (ou recarregue o WME).',
            zoneLecture: 'A ler a área…',
            ficheTitre: 'Road Surface',
            ficheRev: 'Pavimento',
            ficheEtat: 'Estado',
            ficheEffetNb: 'Encaminhamento hoje: como a antiga caixa «Não pavimentada». O estado ainda não tem efeito.',
            ficheEffetAucun: 'Encaminhamento hoje: nenhum efeito. O estado ainda não tem efeito.',
            ficheEffetType: (ty) => 'Encaminhamento hoje: o do tipo de via (' + ty + '), seja qual for o pavimento.',
            ficheMulti: (n) => n + ' segmentos selecionados',
            ficheMultiAlerte: (n, m) => n + (n > 1 ? ' segmentos assinalados: ' : ' segmento assinalado: ') + m,
            ficheCtl: (i, n) => 'Verificação ' + i + ' de ' + n,
            ficheFermer: 'Fechar',
            ficheSuivant: 'Seguinte',
            majBtn: (v) => 'A versão ' + v + ' está disponível.',
            majInstall: 'Instalar',
            lblNonLus: 'Não lidos (pavimento desconhecido)',
            lblSansEtat: 'Estado não indicado',
            lblNonRoutiers: 'Vias não rodoviárias (sem efeito)',
            ficheNonLu: 'O pavimento deste segmento não pode ser lido.',
            ficheType: 'Tipo',
            ficheBoucle: 'Último atingido: regresso ao primeiro.',
            avisSautes: (n) => n + (n > 1 ? ' segmentos que já não estão carregados foram saltados' : ' segmento que já não está carregado foi saltado') + ': volte à zona de partida.',
            avisFin: 'Os segmentos restantes já não estão carregados: volte à zona de partida.',
            csvVide: 'Nada para copiar nesta área.',
            reglesPropres: 'Estes valores são próprios deste país.',
            reglesDefaut: 'Não há regras próprias deste país: são os valores por omissão.',
            reglesInjoignable: 'Não foi possível carregar as regras dos países: são os valores por omissão.',
            reglesFutur: 'As regras dos países estão num formato mais recente que este script: atualize-o. São os valores por omissão.',
            reglesValeurs: (a, b, c, m) => 'Verificação «não pavimentado»: ' + a + '. Verificação «mau estado»: ' + b + '. Verificação «caminho de terra»: ' + c + '. Troço curto: menos de ' + m + '.',
            calqueNom: 'Pavimento (WRS)',
            tipCalque: 'Mostra ou oculta a camada colorida. Mesmo efeito que a sua caixa no menu «Camadas» do mapa.',
            tipFiche: 'Mostra uma pequena ficha no mapa quando há segmentos selecionados: pavimento, estado, efeito no encaminhamento e porque uma verificação o assinala.',
            tipModeRev: 'Colore cada segmento segundo o pavimento; o estado não é mostrado.',
            tipModeEtat: 'Marca só os segmentos em mau estado (traços vermelhos); os pavimentos não são coloridos.',
            tipModeDeux: 'Colore todos os pavimentos e acrescenta traços vermelhos nos segmentos em mau estado.',
            tipModeInhab: 'Como «Ambos», mas oculta {P1} + {E1}, o caso por omissão: só fica o que se destaca.',
            tipCsv: 'Copia a tabela da área visível (pavimento, estado, segmentos, metros); colada numa folha de cálculo, cada valor fica na sua coluna.',
            tipSuivant: 'Seleciona e centra o próximo segmento assinalado, todas as verificações juntas.',
            tipSuivantCtl: (c) => 'Seleciona e centra o próximo segmento assinalado por esta verificação: ' + c + '.',
            tipCtlTerre: 'A equipa prevê converter os caminhos de terra em {S8} + {E2} (em verificação). Um pavimentado, ou em bom estado, merece uma vista de olhos; não corrija em massa.',
            tipCtlRapide: 'Autoestradas, vias rápidas e ramais são quase sempre pavimentados. Os tipos de via em causa dependem das regras do seu país. Em alguns países, uma não pavimentada é normal.',
            tipCtlDrapeau: 'A antiga caixa «Não pavimentada» e o pavimento contradizem-se. Verifique o pavimento numa fotografia; se estiver certo, é a caixa que está desatualizada.',
            tipCtlMauvais: 'Uma autoestrada ou via rápida em mau estado é rara: verifique se a degradação é duradoura. Obras são um corte, não um estado.',
            tipCtlCourt: (m) => 'Um segmento curto cujo pavimento difere dos dois vizinhos da mesma rua, os três especificados. Verifique: uma ponte ou um vau têm muitas vezes pavimento próprio; fora isso, talvez seja um lapso (abaixo de ' + m + ').',
            hCouleursT: 'As cores',
            hCouleursB: 'Cada pavimento tem a sua cor, desenhada como contorno dos dois lados da via do WME, com orla branca: a via do WME (e o que outros scripts nela desenham) mantém-se visível ao meio. Os traços de mau estado correm sobre a própria via. Os genéricos têm um contorno colorido tracejado. Os pavimentados em cores frias (cinzentos, azuis, violetas), os não pavimentados em cores quentes (laranja, ocre, castanho, azeitona). Mau estado: traços vermelhos orlados de branco. Pavimentados e não pavimentados mantêm-se distintos para os três daltonismos comuns; dentro de uma família, dois pavimentos podem parecer-se: vale o nome (ficha, tabela).',
            hCtlT: 'As verificações, uma a uma',
            hFicheT: 'A ficha no mapa',
            hFicheB: '<p>O painel lateral fecha-se assim que algo é selecionado no mapa: a ficha toma o lugar. Mostra o pavimento e o estado do segmento selecionado, com as palavras do WME, e o que isso muda hoje no encaminhamento.</p><p>Com vários segmentos selecionados, dá a distribuição. Ao percorrer as verificações, diz porque o segmento foi assinalado e propõe <b>Seguinte</b>.</p><p>Feche-a com <b>×</b>: volta na seleção seguinte.</p>',
            hLimitesT: 'O que o script não faz',
            hLimitesB: '<p><b>Nunca altera o mapa.</b> Para mudar um pavimento, use o painel do segmento do WME.</p><p>O SDK do WME ainda não fornece pavimento nem estado: o script lê-os no próprio WME, num único sítio, e fica em pausa se o WME mudar. Num WME sem Project Manta, aguarda e não mostra nada.</p><p>Só vê os segmentos carregados pelo WME: aproxime o zoom para ver mais. Os quilómetros contam o comprimento inteiro de cada segmento que toca o ecrã ou passa muito perto.</p>',
        },
        he: {
            secPrec: 'דיוק האזור',
            precLibKm: 'מרשת הדרכים המוצגת יש פני כביש מדויקים (לפי אורך)',
            precLibSeg: 'ממקטעי הדרך המוצגים יש פני כביש מדויקים',
            precPb: 'סלול, מפורט',
            precPnb: 'לא סלול, מפורט',
            precGen: 'עדיין כללי ({P1} או {S8})',
            precHint: 'דרכים בלבד: שבילים, מדרגות, מעבורות ומסילות אינם נספרים. כפי שצוות Waze מזכיר: במקרה של ספק, הערך הכללי הוא התשובה הנכונה. המטרה אינה 100 %.',
            precVide: 'אין דרך באזור זה.',
            precAucun: 'לכל הדרכים באזור זה יש פני כביש מדויקים.',
            btnNp: 'הצג את הבא שלא פורט',
            tipNp: 'בוחר וממרכז את המקטע הבא שעדיין {P1} או {S8}, הארוכים קודם. פרטו אותו רק אם תמונה עדכנית או היכרותכם עם המקום מראות בבירור את פני הכביש.',
            legHint: 'לחיצה: הסתרה · לחיצה כפולה: רק ערך זה',
            legTout: 'הכול',
            legRien: 'כלום',
            legNul: 'ללא השפעה במצב זה',
            legToutAfficher: 'הצג הכול',
            legMasquees: (n) => (n === 1 ? 'ערך אחד מוסתר במפה' : n + ' ערכים מוסתרים במפה'),
            tipLeg: 'לחיצה: מסתירה או מציגה ערך זה במפה. לחיצה כפולה (או Shift+לחיצה): מציגה רק אותו. הספירות והבדיקות אינן משתנות. נשמר במחשב זה.',
            tipTout: 'מציג את כל הערכים במפה.',
            tipRien: 'מסיר את כל הערכים מהמפה.',
            generique: 'כללי',
            secReglages: 'הגדרות',
            lblUnite: 'מדידת הדיוק לפי',
            uniteLong: 'אורך',
            uniteSeg: 'מקטעים',
            tipUnite: 'כיצד נספר אחוז הדיוק: לפי אורך הדרך או לפי מספר המקטעים.',
            lblMotifs: 'דוגמאות חומר (זום 17 ומעלה)',
            tipMotifs: 'מזום 17, משרטט בקו המתאר את מרקם כל פני כביש מדויקים (תפרים, לבנים, אבני ריצוף, חצץ, עפר, חול). כבו למפה קלה יותר.',
            ficheNp: (i, n) => 'לא פורט ' + i + ' מתוך ' + n,
            ficheTrNb: (l, n) => 'קטע לא סלול רציף: ' + l + ' (' + (n > 1 ? n + ' מקטעים' : 'מקטע אחד') + ').',
            ficheTrP: (l, n) => 'קטע רציף במצב {E2}: ' + l + ' (' + (n > 1 ? n + ' מקטעים' : 'מקטע אחד') + ').',
            ficheTrNbP: (l, n) => 'קטע רציף לא סלול, במצב {E2}: ' + l + ' (' + (n > 1 ? n + ' מקטעים' : 'מקטע אחד') + ').',
            btnTroncon: 'בחירת הקטע',
            trEmbr: ' עד הצומת הראשון.',
            tipTronconNb: 'בוחר במפה את כל המקטעים בקטע זה. הניווט שוקל קטעים רציפים לא סלולים בקיצורי דרך, והאפליקציה תזהיר מפני קטעים ארוכים.',
            tipTronconP: 'בוחר במפה את כל המקטעים בקטע זה. המצב עדיין אינו משפיע על הניווט; מתחילת 2027 האפליקציה תזהיר מפני קטעים ארוכים במצב {E2}.',
            hGuideT: 'מדריך הצוות: זיהוי פני כביש',
            hGuideB: '<p>תמונות ותיאורי הייחוס שפרסם צוות Waze, מפני הכביש הטובים ביותר (אספלט) ועד הגרועים ביותר (חול). במקרה של ספק, הם הקובעים.</p>',
            guideSource: 'תמונות ותיאורים: צוות Waze (Discuss, 14/12/2026), מוצגים משרת Waze.',
            gS2: 'ציפוי ביטומני חלק אפור כהה או שחור: הכביש המודרני הרגיל.',
            gS3: 'לוחות מלט אפורים בהירים, קשיחים, לרוב עם תפרים גלויים או משטח מחורץ (מימין בתמונה, ליד האספלט).',
            gS4: 'ביטומן מכוסה שבבי אבן כתושים ודחוסים: מחוספס יותר מאספלט חלק.',
            gS5: 'לבני חרס שרופות בדוגמה חוזרת, לרוב אדומות או חומות (רחובות עירוניים או היסטוריים).',
            gS6: 'גושי אבן מסותתים מלבניים או מרובעים, לרוב גרניט, עם פנים שטוחות, בשורות או בקשתות.',
            gS7: 'אבנים מעוגלות ולא סדירות בתשתית הדרך: משובשות יותר באופן ניכר מאבן מסותתת.',
            gS9: 'אבן כתושה או חלוקים לא מלוכדים על תשתית הדרך.',
            gS10: 'קרקע טבעית מהודקת או דרך עפר, ללא אבן מוספת.',
            gS11: 'חול רך ותחוח (דרכי מדבר, חוף או כפר).',
            hConsignesT: 'הנחיות הצוות',
            hConsignesB: '<ol><li><b>אל תפצלו מקטע</b> בגלל שינוי בפני הכביש או במצב: בחרו את הערך שמתאר הכי טוב את כל המקטע. שקלו אם קטע קצר באמת משנה את הנהיגה.</li><li><b>במקרה של ספק, הישארו בכללי</b> ({P1} או {S8}): בלי תמונה עדכנית, אל תנחשו.</li><li><b>{E1} או {E2}</b>: כל קהילה מגדירה זאת לפי המציאות המקומית.</li><li><b>קצב</b>: אחרי ההשקה בייצור, הצוות יתמוך במאמצים ממוקדים, כולל מיפויים (MapRaids). שום דבר לא מונע מכם לפרט את מה שאתם מכירים.</li></ol><p><b>הניווט היום</b>: פני כביש סלולים נחשבים {P1}; חצץ, עפר, חול ו-{S8} כמו התיבה הישנה „לא סלול“. למצב עדיין אין השפעה. בהמשך הניווט ישתמש בשניהם, אחרי התייעצות עם הקהילות.</p>',
            consPays: (p) => 'הגדרת {E1} / {E2} עבור ' + p + ':',
            hTronconB: '<p><b>קטע רציף</b>: עבור מקטע לא סלול (או במצב {E2}), הכרטיס מוסיף את אורך הקטע הרציף סביבו, כפי שנספר במקטעים ש-WME טען. לדברי הצוות, הניווט בוחן קטעים לא סלולים רציפים, לא מקטעים בודדים, והאפליקציה תזהיר מפני ארוכים. זה עוזר גם ב„לא לפצל“: 80 מ\' חצץ באמצע כביש סלול הם אי, לא קטע. האורך נעצר בצומת הראשון ובקצה המקטעים שנטענו, שחורגים מעט מהתצוגה: „≥“ מסמן קטע שמסתיים מחוץ לתצוגה ועשוי להימשך הלאה.</p>',
            hMotifsB: 'מזום 17, כל פני כביש מדויקים מקבלים גם את דוגמת החומר שלהם בקו המתאר (תפרים, לבנים, אבני ריצוף, חצץ…); האספלט נשאר אחיד. הערכים הכלליים מצוירים בקו מקווקו בכל זום, כדי לזהות אותם בלי להסתמך על הצבע. ניתן לכבות את הדוגמאות בהגדרות.',
            sbHint: 'מציג את סוג פני הכביש ואת מצב הדרך (Project Manta) על המפה ומאתר חוסר עקביות.',
            secCalque: 'שכבה',
            lblCalque: 'הצגת השכבה',
            lblFiche: 'כרטיס המקטעים הנבחרים',
            modeRev: 'פני כביש',
            modeEtat: 'מצב',
            modeDeux: 'שניהם',
            modeInhab: 'החריג',
            modeHint: '"החריג" מסתיר את מקרה ברירת המחדל ({P1} + {E1}).',
            secZone: 'האזור המוצג',
            famPaved: 'סלולים',
            famUnpaved: 'לא סלולים',
            famEtat: 'מצב',
            zoneVide: 'אין כאן מקטעים טעונים (יש להתקרב).',
            btnCsv: 'העתקת הטבלה',
            csvOk: 'הועתק.',
            csvKo: 'הדפדפן סירב להעתקה.',
            secCtl: 'בדיקות',
            ctlTerre: 'דרך עפר סלולה או במצב {E1}',
            ctlRapide: 'כביש מהיר, כביש ראשי או מחלף לא סלולים',
            ctlDrapeau: 'פני הכביש והתיבה "לא סלול" סותרים',
            ctlMauvais: 'מצב גרוע בכביש מהיר או ראשי',
            ctlCourt: (m) => 'שינוי פני כביש בקטע קצר (פחות מ-' + m + ')',
            ctlTip: 'לחיצה: הצגת הראשון',
            btnSuivant: 'הצגת הבא',
            ctlAucun: 'אין מה לבדוק באזור זה.',
            ctlOff: 'כבוי',
            tipCtlBasc: 'הפעלה או כיבוי של בדיקה זו (נשמר במחשב זה).',
            ctlPays: 'לא בשימוש במדינה זו.',
            ficheEffetIncertain: 'ניווט היום: לא ודאי, התיבה הישנה "לא סלול" ופני הכביש סותרים זה את זה. למצב אין עדיין השפעה.',
            secAide: 'עזרה',
            hCommentT: 'איך זה עובד?',
            hCommentB: '<p>הסקריפט קורא את פני הכביש ואת המצב של כל מקטע טעון במסך, צובע אותם בשכבה משלו וסופר אותם.</p><p>מצבים: <b>פני כביש</b> צובע את כל סוגי פני הכביש, <b>מצב</b> מסמן רק דרכים במצב גרוע (קווים אדומים), <b>שניהם</b> משלב, <b>החריג</b> מסתיר {P1} + {E1}, מקרה ברירת המחדל.</p><p>הבדיקות מציגות מקטעים שכנראה שגויים. לחצו על שורה או על <b>הצגת הבא</b>: המקטע נבחר וממורכז, והכרטיס על המפה מסביר למה.</p><p>ניווט היום: פני כביש לא סלולים נחשבים כמו התיבה הישנה "לא סלול"; למצב אין עדיין השפעה.</p>',
            hReglesT: 'הכללים של המדינה שלך',
            hReglesB: (p) => '<p>מדינה: <b><bdi>' + p + '</bdi></b>. סוגי הדרכים והספים של הבדיקות נקבעים לפי כללי המדינה, המתפרסמים עם הסקריפט. הם יכולים להשתנות ללא גרסה חדשה.</p>',
            lnkDiscuss: 'שרשור ב-Discuss',
            foot: 'הסקריפט לעולם אינו משנה את המפה.',
            sommeilAbsent: 'WME זה עדיין אינו מספק את פני הכביש (Project Manta). הסקריפט ממתין ואינו מציג דבר. טענו מחדש את WME כדי לבדוק שוב.',
            sommeilIllisible: 'לא ניתן לקרוא את פני הכביש בגרסה זו של WME. הסקריפט נרדם במקום להציג משהו שגוי.',
            sommeilSansW: 'גרסה זו של WME כבר לא מאפשרת לסקריפט לבדוק את נתוני פני הכביש. הסקריפט נרדם עד שיוכל שוב.',
            avisPartiel: 'WME מספק את פני הכביש אבל לא את המצב: לא ניתן להציג דרכים במצב {E2}.',
            avisZ: 'בגרסה זו השכבה לא יכולה לעבור מתחת לדרכים של WME: הצבעים מצוירים כקו דק מעליהן.',
            sommeilAttente: 'בודק מול שרת Waze אם פני הכביש מפורסמים. עד שתתקבל תשובה, הסקריפט אינו מציג דבר במקום ערכי ברירת מחדל. הוא ינסה שוב בעצמו (או טענו מחדש את WME).',
            zoneLecture: 'קורא את האזור…',
            ficheTitre: 'Road Surface',
            ficheRev: 'פני כביש',
            ficheEtat: 'מצב',
            ficheEffetNb: 'ניווט היום: כמו התיבה הישנה "לא סלול". למצב אין עדיין השפעה.',
            ficheEffetAucun: 'ניווט היום: ללא השפעה. למצב אין עדיין השפעה.',
            ficheEffetType: (ty) => 'הניווט היום: לפי סוג הדרך (' + ty + '), בלי קשר לפני הכביש.',
            ficheMulti: (n) => n + ' מקטעים נבחרו',
            ficheMultiAlerte: (n, m) => (n === 1 ? 'מקטע אחד מסומן: ' : n + ' מקטעים מסומנים: ') + m,
            ficheCtl: (i, n) => 'בדיקה ' + i + ' מתוך ' + n,
            ficheFermer: 'סגירה',
            ficheSuivant: 'הבא',
            majBtn: (v) => 'גרסה ' + v + ' זמינה.',
            majInstall: 'התקנה',
            lblNonLus: 'לא נקראו (פני כביש לא ידועים)',
            lblSansEtat: 'מצב לא צוין',
            lblNonRoutiers: 'דרכים שאינן לרכב (ללא השפעה)',
            ficheNonLu: 'לא ניתן לקרוא את פני הכביש של מקטע זה.',
            ficheType: 'סוג',
            ficheBoucle: 'הגענו לאחרון: חוזרים לראשון.',
            avisSautes: (n) => (n === 1 ? 'מקטע אחד שכבר אינו טעון דולג' : n + ' מקטעים שכבר אינם טעונים דולגו') + ': חזרו לאזור ההתחלה.',
            avisFin: 'המקטעים הנותרים כבר אינם טעונים: חזרו לאזור ההתחלה.',
            csvVide: 'אין מה להעתיק באזור זה.',
            reglesPropres: 'ערכים אלה ייחודיים למדינה זו.',
            reglesDefaut: 'אין כללים ייחודיים למדינה זו: אלה ערכי ברירת המחדל.',
            reglesInjoignable: 'לא ניתן היה לטעון את כללי המדינות: אלה ערכי ברירת המחדל.',
            reglesFutur: 'כללי המדינות בפורמט חדש יותר מהסקריפט הזה: יש לעדכן אותו. אלה ערכי ברירת המחדל.',
            reglesValeurs: (a, b, c, m) => 'בדיקת "לא סלול": ' + a + '. בדיקת "מצב גרוע": ' + b + '. בדיקת "דרך עפר": ' + c + '. קטע קצר: פחות מ-' + m + '.',
            calqueNom: 'פני כביש (WRS)',
            tipCalque: 'מציג או מסתיר את השכבה הצבעונית. אותה השפעה כמו התיבה שלה בתפריט "שכבות" של המפה.',
            tipFiche: 'מציג כרטיס קטן על המפה כשנבחרים מקטעים: פני כביש, מצב, השפעה על הניווט ולמה בדיקה מסמנת אותו.',
            tipModeRev: 'צובע כל מקטע לפי פני הכביש; המצב אינו מוצג.',
            tipModeEtat: 'מסמן רק מקטעים במצב גרוע (קווים אדומים); פני הכביש אינם נצבעים.',
            tipModeDeux: 'צובע את כל סוגי פני הכביש ומוסיף קווים אדומים על מקטעים במצב גרוע.',
            tipModeInhab: 'כמו "שניהם", אבל מסתיר {P1} + {E1}, מקרה ברירת המחדל: נשאר רק מה שבולט.',
            tipCsv: 'מעתיק את טבלת האזור המוצג (פני כביש, מצב, מקטעים, מטרים); בהדבקה בגיליון אלקטרוני כל ערך נכנס לעמודה שלו.',
            tipSuivant: 'בוחר וממרכז את המקטע המסומן הבא, כל הבדיקות יחד.',
            tipSuivantCtl: (c) => 'בוחר וממרכז את המקטע הבא שסומן בבדיקה זו: ' + c + '.',
            tipCtlTerre: 'הצוות מתכנן להמיר דרכי עפר ל"{S8} + {E2}" (בבדיקה). דרך עפר סלולה, או במצב טוב, שווה בדיקה; אל תתקנו באופן גורף.',
            tipCtlRapide: 'כבישים מהירים, כבישים ראשיים ומחלפים כמעט תמיד סלולים. סוגי הדרכים הרלוונטיים תלויים בכללי המדינה שלך. בחלק מהמדינות דרך לא סלולה היא תקינה.',
            tipCtlDrapeau: 'התיבה הישנה „לא סלול“ ופני הכביש סותרים זה את זה. בדקו את פני הכביש בתמונה; אם הם נכונים, התיבה היא שמיושנת.',
            tipCtlMauvais: 'כביש מהיר או ראשי במצב גרוע הוא נדיר: בדקו שהנזק מתמשך. עבודות הן סגירה, לא מצב.',
            tipCtlCourt: (m) => 'מקטע קצר שפני הכביש שלו שונים משני שכניו באותו רחוב, שלושתם מפורטים. בדקו: לגשר או למעבר מים יש לרוב פני כביש משלהם; במקום אחר זו אולי טעות (מתחת ל-' + m + ').',
            hCouleursT: 'הצבעים',
            hCouleursB: 'לכל סוג פני כביש צבע משלו, המצויר כמתאר משני צדי הכביש של WME, עם שוליים לבנים: הכביש של WME (ומה שסקריפטים אחרים מציירים עליו) נשאר גלוי באמצע. קווי המצב הגרוע עוברים על הכביש עצמו. לערכים הכלליים יש קו מתאר צבעוני מקווקו. סלולים בצבעים קרים (אפורים, כחולים, סגולים), לא סלולים בצבעים חמים (כתום, אוקר, חום, זית). מצב גרוע: קווים אדומים עם שוליים לבנים. סלול ולא סלול נשארים נבדלים בשלושת סוגי עיוורון הצבעים הנפוצים; בתוך אותה משפחה שני סוגים עשויים להיראות דומים: השם (כרטיס, טבלה) הוא הקובע.',
            hCtlT: 'הבדיקות, אחת אחת',
            hFicheT: 'הכרטיס על המפה',
            hFicheB: '<p>הלוח הצדדי נסגר ברגע שבוחרים משהו במפה: הכרטיס מחליף אותו. הוא מציג את פני הכביש ואת המצב של המקטע הנבחר, במילים של WME, ומה זה משנה היום לניווט.</p><p>כשנבחרים כמה מקטעים, הוא מציג את ההתפלגות. בזמן מעבר על הבדיקות, הוא מסביר למה המקטע מסומן ומציע <b>הבא</b>.</p><p>סגרו אותו עם <b>×</b>: הוא יחזור בבחירה הבאה.</p>',
            hLimitesT: 'מה הסקריפט אינו עושה',
            hLimitesB: '<p><b>הוא לעולם אינו משנה את המפה.</b> כדי לשנות פני כביש, השתמשו בלוח המקטע של WME.</p><p>ה-SDK של WME עדיין אינו מספק פני כביש ומצב: הסקריפט קורא אותם ב-WME עצמו, במקום אחד בלבד, ונרדם אם WME משתנה. ב-WME ללא Project Manta הוא ממתין ואינו מציג דבר.</p><p>הוא רואה רק מקטעים ש-WME טען: התקרבו כדי לראות יותר. הקילומטרים סופרים את האורך המלא של כל מקטע שנוגע במסך או עובר קרוב מאוד אליו.</p>',
        },
    };

    const detectLang = async () => {
        try {
            let code = '';
            try { code = (await sdk.Settings.getLocale())?.localeCode || ''; } catch (e) { }
            const l = (code || document.documentElement.lang || navigator.language || 'en').toLowerCase();
            if (l.startsWith('pt')) return l.includes('br') ? 'pt-BR' : 'pt-PT';
            if (l.startsWith('he') || l.startsWith('iw')) return 'he';
            return ['fr', 'de', 'es', 'it', 'en'].find(c => l.startsWith(c)) || 'en';
        } catch (e) { return 'en'; }
    };
    let _lang = 'en';
    const traduire = (f, key, args) => {
        const v = (DICO[_lang] && DICO[_lang][key]) || DICO.en[key];
        const r = typeof v === 'function' ? v(...args) : v !== void 0 ? v : key;
        // {P1} {S8} {E1} {E2} : les mots mêmes de WME (Bitumé, Non bitumé, Bien, Mauvais), pour ne pas dire
        // « Bon » dans l'aide quand le tableau et le panneau de WME disent « Bien ».
        return typeof r === 'string' && r.includes('{') ? r.replace(/\{(P1|S8|E1|E2)\}/g, (x, k) => f(k === 'P1' ? nomSurface(1) : k === 'S8' ? nomSurface(8) : nomEtat(k === 'E1' ? 1 : 2))) : r;
    };
    const t = (key, ...args) => traduire(String, key, args);
    // Pour un texte posé en HTML : les noms venus de WME y sont échappés (le texte de la traduction, lui, est à nous).
    const tH = (key, ...args) => traduire(s => esc(s), key, args);
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    // =====================================================================
    //  Revêtements et états — codes de WME (mesurés en bêta, 13/12/2026)
    // =====================================================================

    // Code ⇒ clé de traduction de WME (edit.segment.surface.<clé>). 1 à 7 : bitumés ; 8 à 11 : non bitumés
    // (la liste [UNPAVED, GRAVEL, DIRT, SAND] est codée en dur dans WME).
    const SURFACES = { 1: 'paved', 2: 'asphalt', 3: 'concrete', 4: 'chipseal', 5: 'brick', 6: 'sett', 7: 'cobblestone', 8: 'unpaved', 9: 'gravel', 10: 'dirt', 11: 'sand' };
    const ETATS = { 1: 'good', 2: 'poor' };
    const NOMS_REPLI = {
        paved: 'Paved', asphalt: 'Asphalt', concrete: 'Concrete', chipseal: 'Chip seal', brick: 'Brick', sett: 'Sett', cobblestone: 'Cobblestone',
        unpaved: 'Unpaved', gravel: 'Gravel', dirt: 'Dirt', sand: 'Sand', good: 'Good', poor: 'Poor',
    };
    const nonBitume = s => s >= 8 && s <= 11;
    const generique = s => s === 1 || s === 8;
    // Palette du calque, passée au banc (tools/banc-palette.js) : chaque couleur à 3:1 au moins sur le liseré blanc
    // posé sous le trait (trait opaque), et les deux FAMILLES séparables en vision normale comme pour les trois
    // daltonismes. À l'intérieur d'une famille, deux revêtements peuvent se confondre pour un daltonien : le nom
    // (fiche, tableau) fait foi.
    // Bitumés : gris, bleus, violets, vert foncé (teintes froides) ; non bitumés : orange, ocre, brun, olive.
    // Les couleurs « parlantes » (brique rouge, sable jaune) ont été écartées : jaune pâle invisible sur le blanc,
    // rouge brique confondu avec l'orange par les daltoniens (banc du 13/12/2026).
    const COULEURS = {
        1: '#5f6f76', 2: '#222634', 3: '#0a8696', 4: '#046db2', 5: '#454cc1', 6: '#351b82', 7: '#0c6e62',
        8: '#d4750f', 9: '#a47d09', 10: '#41281b', 11: '#6c6a19',
    };
    const COULEUR_MAUVAIS = '#d50000';
    // Motifs de matière (0.04, maquette validée le 15/12/2026) : un trait de MÊME largeur que la bande de couleur, en
    // tirets, posé sur elle et sous la route de WME : seuls ses bords se voient, de part et d'autre de la route. Une
    // entité de plus par segment, et seulement à partir du zoom 17. Le premier nombre est le trait DESSINÉ (joint,
    // grain), le second le fond de couleur laissé visible. Les génériques (Bitumé, Non bitumé) n'ont pas de motif mais
    // un contour en tirets (TIRET_GEN, à tout zoom) ; l'asphalte, surface lisse de référence, reste uni. WME rend un motif chiffré tel quel, en pixels (relevé le 13/12/2026).
    const MOTIFS = {
        3: ['1.5 14', '#ffffff'],                     // béton : dalles et joints
        4: ['1 2', '#9fd0f0'],                        // enduit : gravillons fins
        5: ['1.2 5', '#ffffff'],                      // brique
        6: ['1.2 2.6', '#ffffff'],                    // pavé taillé : petits blocs réguliers
        7: ['1.4 3.5 1.4 2.2 1.4 4.2', '#ffffff'],    // pierres arrondies : irrégulier
        9: ['1.3 2.4', '#f6e7a8'],                    // gravier
        10: ['7 5', '#b07c52'],                       // terre : taches (3,79:1 sur la bande, au lieu de 2,95)
        11: ['1 1.8', '#f2eeb0'],                     // sable fin
    };
    const ZOOM_MOTIFS = 17;
    const TIRET_GEN = '14 6';
    // La puce d'un revêtement, comme sur la carte : les génériques en tirets.
    const fondPuce = s => generique(+s) ? `repeating-linear-gradient(90deg,${COULEURS[s]} 0 6px,#ffffff 6px 8px)` : COULEURS[s];
    // Barre de précision : des couleurs ABSENTES du calque (un même orange y disait « précisé » et, sur la carte, « générique »).
    const BARRE = { pb: '#144752', pnb: '#854c0f', gen: '#b8c2cc' };
    // Types qui ne portent pas de circulation : le staff leur donne des valeurs « sans effet sur le routage » (412264,
    // 16/09/2026). Ils ne comptent ni dans la précision de la zone ni dans un tronçon continu.
    // 5 sentier, 9 allée piétonne, 10 passerelle, 15 ferry, 16 escalier, 18 voie ferrée, 19 piste d'aéroport.
    const NON_ROUTIERS = new Set([5, 9, 10, 15, 16, 18, 19]);
    // Les photos de référence du staff (Discuss 419937, Ruben, 14/12/2026), classées du meilleur revêtement au pire.
    // Affichées depuis le serveur de Waze (publiques, et autorisées dans WME : mesuré le 15/12/2026), jamais copiées,
    // et chargées seulement quand on ouvre la section de l'aide.
    const PHOTOS = 'https://web-assets.waze.com/discuss/prod/';
    const GUIDE = [
        [2, 'gS2', 'optimized/3X/3/0/301037fbd37043f156283b1477a046024fb1f99b_2_233x175.jpeg'],
        [3, 'gS3', 'optimized/3X/f/8/f8215ae98394d52a362b9b09b92ae3cc9d9ea5a9_2_233x311.jpeg'],
        [4, 'gS4', 'optimized/3X/8/0/80da2c009a30e99143b3d5fbc06aea8ac0b2f0cf_2_233x175.jpeg'],
        [5, 'gS5', 'optimized/3X/5/9/590e921fb0f6bfcbd244363708d0c9bd16cb5f29_2_233x175.jpeg'],
        [6, 'gS6', 'optimized/3X/9/f/9fc812419db61a3812c9b8b1b7f351aee653b459_2_233x184.jpeg'],
        [7, 'gS7', 'optimized/3X/a/5/a510def203000a795004af562015629aafae4899_2_233x175.jpeg'],
        [9, 'gS9', 'optimized/3X/d/0/d03d8f9aed3d2d5c519ae390506c31e40c4ece91_2_233x156.jpeg'],
        [10, 'gS10', 'original/3X/0/b/0b71abc9173143b724a845345a824aec9df4e614.jpeg'],
        [11, 'gS11', 'optimized/3X/e/9/e917a6b7964ada43e390ad2332354c65791f48a1_2_233x155.jpeg'],
    ];
    // Largeur (px) de la route que WME dessine, par type et par zoom, MESURÉE dans les tuiles de WME (bêta v2.385-6,
    // Le Tampon, 13/12/2026, médianes) : rues 7 (z16) 9 (z17) 13 (z18-19) ; principales 6 (z14) 12 (z16) ;
    // secondaires 8 (z14) 11 (z16) 12 (z17) 14 (z18) 15-16 (z19-20) ; autoroutes 14 (z14) 16 (z16) jusqu'à 18.
    // Colonnes : zoom ≤ 15, 16, 17, ≥ 18. Le contour déborde de la route de m px de couleur de chaque côté
    // (4 à partir du zoom 18, 3 en dessous), plus 2 px de liseré blanc. Un contour de largeur fixe (21 px) écrasait
    // la carte au zoom 16 (essai en bêta).
    const LARGEUR_ROUTE = { 3: [15, 17, 18, 18], 6: [15, 17, 18, 18], 4: [9, 12, 13, 16], 7: [9, 12, 13, 16], 2: [7, 12, 13, 14] };
    const LARGEUR_RUE = [7, 8, 10, 13];
    const largeurRoute = (rt, z) => {
        const t = LARGEUR_ROUTE[rt] || LARGEUR_RUE;
        return t[z >= 18 ? 3 : z === 17 ? 2 : z === 16 ? 1 : 0];
    };
    // Épaisseur d'un trait du contour : 'l' = liseré blanc, 's' = couleur, 'm' = motif (même largeur que la couleur) ;
    // les autres traits ont leur w.
    let zRepli = false;   // profondeur des routes de WME illisible : le contour passe AU-DESSUS, donc fin
    const epaisseur = (p, z) => {
        if (p.k !== 'l' && p.k !== 's' && p.k !== 'm') return p.w;
        if (zRepli) return p.k === 'l' ? 5 : 3;   // trait fin par-dessus la route, liseré blanc encore visible
        const m = z >= 18 ? 4 : 3;
        return largeurRoute(p.rt, z) + 2 * m + (p.k === 'l' ? 4 : 0);
    };

    // Les noms affichés par WME dans la langue de l'éditeur ; à défaut, l'anglais.
    function nomWme(groupe, cle) {
        try {
            const tr = pw.I18n && pw.I18n.translations && pw.I18n.translations[pw.I18n.locale];
            const v = tr && tr.edit && tr.edit.segment && tr.edit.segment[groupe] && tr.edit.segment[groupe][cle];
            if (typeof v === 'string' && v) return v;
        } catch (e) { }
        return NOMS_REPLI[cle] || cle;
    }
    const nomSurface = s => SURFACES[s] ? nomWme('surface', SURFACES[s]) : '?';
    const nomEtat = c => ETATS[c] ? nomWme('road_condition', ETATS[c]) : '?';
    // Type de route : le nom de WME (segment.road_types.<code>, mesuré en bêta le 13/12/2026), sinon le code.
    function nomType(rt) {
        try {
            const tr = pw.I18n && pw.I18n.translations && pw.I18n.translations[pw.I18n.locale];
            const v = tr && tr.segment && tr.segment.road_types && tr.segment.road_types[rt];
            if (typeof v === 'string' && v) return v;
        } catch (e) { }
        return '#' + rt;
    }

    // =====================================================================
    //  L'ADAPTATEUR — le SEUL endroit qui lit le modèle interne de WME
    // =====================================================================
    // Rend { surface, cond } (codes numériques), ou null si l'objet n'est pas lisible.
    // ⚠️ À remplacer par le SDK dès qu'il exposera ces deux champs.
    // Un code de WME : entier connu, ou nom (« asphalt », « POOR ») si le SDK les rend un jour en chaînes.
    // Un entier hors table (un 12e revêtement) est dit une fois dans la console et le segment reste « non lu ».
    const lireCode = (v, table, quoi) => {
        if (Number.isInteger(v)) { if (table[v]) return v; if (v > 0) logUneFois('code:' + quoi + v, quoi + ' : code inconnu ' + v + ' (segment compté non lu)'); return null; }
        if (typeof v === 'string' && v) { const k = Object.keys(table).find(c => table[c] === v.toLowerCase()); return k ? Number(k) : null; }
        return null;
    };
    const adaptateur = {
        etat: 'inconnu',    // 'ok' | 'absent' (WME sans Manta) | 'illisible' (WME a changé)
        partiel: false,     // le SDK rend le revêtement mais pas l'état, et W ne le donne plus : « Mauvais » invisible
        sansW: false,       // W retiré de WME et le SDK n'expose pas encore le revêtement
        // Une exception de WME ne doit jamais remonter : le segment est alors « non lu », compté comme tel.
        // sdkSeg : le segment du SDK, essayé d'abord — le jour où le SDK exposera ces deux champs, l'adaptateur s'efface.
        lire: (id, sdkSeg) => {
            try {
                const W = pw.W;
                const segW = () => W && W.model && W.model.segments && W.model.segments.getObjectById ? W.model.segments.getObjectById(id) : null;
                const sS = sdkSeg ? lireCode(sdkSeg.surface, SURFACES, 'revêtement') : null;
                if (sS) {
                    let c = lireCode(sdkSeg.roadCondition, ETATS, 'état');
                    // Revêtement servi par le SDK sans l'état : l'état est repris de W tant qu'il existe.
                    // Champ ABSENT du SDK (undefined) : repris de W. Un null servi par le SDK veut dire « non saisi » et reste tel.
                    if (sdkSeg.roadCondition === undefined) { const w = segW(); c = w && w.attributes ? lireCode(w.attributes.roadCondition, ETATS, 'état') : null; adaptateur.partiel = !(W && W.model); }
                    else adaptateur.partiel = false;
                    return { surface: sS, cond: c };
                }
                const seg = segW();
                if (!seg || !seg.attributes) return null;
                const s = lireCode(seg.attributes.surface, SURFACES, 'revêtement');
                if (!s) return null;
                return { surface: s, cond: lireCode(seg.attributes.roadCondition, ETATS, 'état') };
            } catch (e) { return null; }
        },
        // Le démarrage du SDK, lu ici et seulement ici quand SDK_INITIALIZED manque (anciens WME).
        sdkPret: () => { try { const W = pw.W; return !!(W && W.userscripts && W.userscripts.state && W.userscripts.state.isReady); } catch (e) { return false; } },
        // Diagnostic sur un échantillon des segments chargés.
        diagnostiquer: (ids) => {
            try { return adaptateur.diagnostiquerSansFilet(ids); } catch (e) { logUneFois('diag:' + e.message, 'diagnostic : ' + e.message); return (adaptateur.etat = 'illisible'); }
        },
        // segs : les segments du SDK (ou leurs seuls identifiants). Le SDK est essayé d'abord : le jour où il expose le
        // revêtement, le script vit sans W (retiré de WME le 05/01/2027) ; sans W ni SDK lisible, il dort.
        diagnostiquerSansFilet: (segs) => {
            const W = pw.W;
            const wOk = !!(W && W.model && W.model.segments && typeof W.model.segments.getObjectById === 'function');
            adaptateur.sansW = !wOk;
            if (!segs.length) return wOk ? adaptateur.etat : (adaptateur.etat = 'illisible');
            let vus = 0, avecCle = 0, avecValeur = 0, lisibles = 0;
            for (const x of segs.slice(0, 200)) {
                const sdkSeg = x && typeof x === 'object' ? x : null, id = sdkSeg ? sdkSeg.id : x;
                if (sdkSeg && lireCode(sdkSeg.surface, SURFACES, 'revêtement')) { vus++; avecCle++; avecValeur++; lisibles++; continue; }
                if (!wOk) continue;
                const seg = W.model.segments.getObjectById(id);
                if (!seg || !seg.attributes) continue;
                vus++;
                if ('surface' in seg.attributes) { avecCle++; if (seg.attributes.surface != null) avecValeur++; }
                if (adaptateur.lire(id, sdkSeg)) lisibles++;
            }
            if (!vus) { if (!wOk) logUneFois('sansW', 'W absent et revêtement absent du SDK : sommeil'); return wOk ? adaptateur.etat : (adaptateur.etat = 'illisible'); }
            adaptateur.sansW = false;
            // Clé absente : WME sans Manta… sauf si ses traductions connaissent le revêtement, auquel cas l'attribut a
            // changé de nom (illisible). Clé présente mais toujours vide : rien n'est encore saisi (absent, pas illisible).
            let mantaConnu = false;
            try { const tr = pw.I18n && pw.I18n.translations && pw.I18n.translations[pw.I18n.locale]; mantaConnu = !!(tr && tr.edit && tr.edit.segment && tr.edit.segment.fields && tr.edit.segment.fields.surface); } catch (e) { }
            adaptateur.etat = !avecCle ? (mantaConnu ? 'illisible' : 'absent') : !avecValeur ? 'absent' : lisibles ? 'ok' : 'illisible';
            return adaptateur.etat;
        },
    };

    // =====================================================================
    //  Règles par pays — fichier publié avec le script, défauts ci-dessous
    // =====================================================================
    // Types de route : 3 autoroute, 4 bretelle, 6 voie rapide (Major Highway), 8 chemin de terre (Off-road).
    const REGLES_DEFAUT = { rapide: [3, 4, 6], mauvaisRapide: [3, 6], terre: [8], court: 50 };
    let reglesPays = {};          // { <id du pays>: { …surcharges } }, lu sur GitHub
    let reglesEtat = 'attente';   // 'attente' | 'ok' | 'echec' | 'futur' : dit à l'aide d'où viennent les valeurs affichées
    let paysCourant = null;       // { id, name }
    const regles = () => Object.assign({}, REGLES_DEFAUT, (paysCourant && Object.prototype.hasOwnProperty.call(reglesPays, paysCourant.id) && reglesPays[paysCourant.id]) || {});
    const reglesPropres = () => !!(paysCourant && Object.prototype.hasOwnProperty.call(reglesPays, paysCourant.id));
    // Le fichier vient du réseau : on ne garde que des champs connus, de la bonne forme. Le reste est ignoré.
    function nettoyerRegles(pays) {
        const out = {};
        const types = v => Array.isArray(v) && v.length >= 1 && v.length <= 30 && v.every(x => Number.isInteger(x) && x > 0 && x < 100);
        for (const [id, r] of Object.entries(pays)) {
            if (!/^\d+$/.test(id) || !r || typeof r !== 'object') continue;
            const o = {};
            for (const k of ['rapide', 'mauvaisRapide', 'terre']) if (types(r[k])) o[k] = r[k].slice();
            if (Number.isFinite(r.court) && r.court >= 5 && r.court <= 500) o.court = r.court;
            // Les contrôles retenus pour ce pays : une liste vide éteindrait tout en silence, elle est refusée.
            if (Array.isArray(r.actifs) && r.actifs.length && r.actifs.every(k => CONTROLES.includes(k))) o.actifs = [...new Set(r.actifs)];
            // La définition locale de « Bon / Mauvais » (le staff la laisse à chaque communauté), par langue : texte
            // brut, court, affiché tel quel (échappé) dans l'aide.
            if (r.etat && typeof r.etat === 'object' && !Array.isArray(r.etat)) {
                const d = {};
                for (const [l, v] of Object.entries(r.etat)) if (/^[a-z]{2}(-[A-Z]{2})?$/.test(l) && typeof v === 'string' && v.trim() && v.length <= 600) d[l] = v.trim();
                if (Object.keys(d).length) o.etat = d;
            }
            if (Object.keys(o).length) out[id] = o;
        }
        return out;
    }
    function lireReglesPays() {
        if (typeof GM_xmlhttpRequest !== 'function') return;
        try {
            GM_xmlhttpRequest({
                method: 'GET', url: URL_REGLES + '?t=' + Date.now(), timeout: 8000,
                onload: r => {
                    if (r.status !== 200) { reglesEtat = 'echec'; rendreOnglet(); return; }
                    try {
                        const j = JSON.parse(r.responseText);
                        // Une version de fichier plus récente que ce script : sa forme peut avoir changé, on ne l'interprète pas.
                        if (j && j.pays && typeof j.pays === 'object' && !(Number(j.version) > 1)) { reglesPays = nettoyerRegles(j.pays); reglesEtat = 'ok'; planifier(); }
                        else { reglesEtat = j && Number(j.version) > 1 ? 'futur' : 'echec'; rendreOnglet(); }
                    } catch (e) { reglesEtat = 'echec'; rendreOnglet(); logUneFois('regles', 'règles illisibles : ' + e.message); }
                },
                onerror: () => { reglesEtat = 'echec'; rendreOnglet(); }, ontimeout: () => { reglesEtat = 'echec'; rendreOnglet(); },
            });
        } catch (e) { reglesEtat = 'echec'; }
    }

    // =====================================================================
    //  Options
    // =====================================================================
    const CONTROLES = ['terre', 'rapide', 'drapeau', 'mauvais', 'court'];
    const NOM_CTL = { terre: 'ctlTerre', rapide: 'ctlRapide', drapeau: 'ctlDrapeau', mauvais: 'ctlMauvais', court: 'ctlCourt' };
    const TIP_CTL = { terre: 'tipCtlTerre', rapide: 'tipCtlRapide', drapeau: 'tipCtlDrapeau', mauvais: 'tipCtlMauvais', court: 'tipCtlCourt' };
    // masques : ce que la légende retire du calque (codes de revêtement, et 'p' pour les tirets « Mauvais ») ;
    // unite : la précision de la zone en kilomètres ('km') ou en segments ('seg') ; motifs : motifs de matière au zoom 17+.
    const OPTS_DEFAUT = { calque: true, fiche: true, mode: 'inhab', off: [], masques: [], unite: 'km', motifs: true };
    const MASQUABLES = Object.keys(SURFACES).concat('p');
    let opts = Object.assign({}, OPTS_DEFAUT);
    function lireOpts() {
        try {
            const o = JSON.parse(localStorage.getItem(OPTS_KEY) || '{}') || {};
            return {
                calque: typeof o.calque === 'boolean' ? o.calque : OPTS_DEFAUT.calque,
                fiche: typeof o.fiche === 'boolean' ? o.fiche : OPTS_DEFAUT.fiche,
                mode: ['rev', 'etat', 'deux', 'inhab'].includes(o.mode) ? o.mode : OPTS_DEFAUT.mode,
                off: Array.isArray(o.off) ? o.off.filter(k => CONTROLES.includes(k)) : [],
                masques: Array.isArray(o.masques) ? [...new Set(o.masques.map(String).filter(k => MASQUABLES.includes(k)))] : [],
                unite: o.unite === 'seg' ? 'seg' : 'km',
                motifs: typeof o.motifs === 'boolean' ? o.motifs : OPTS_DEFAUT.motifs,
            };
        } catch (e) { return Object.assign({}, OPTS_DEFAUT); }
    }
    // Les unités de WME (Paramètres ▸ unités impériales) : relues par lireUnites() à chaque analyse, donc un changement
    // s'applique au déplacement suivant. Mode async du SDK : getUserSettings rend une promesse, d'où la valeur gardée.
    let uniteImp = false;
    const imperial = () => uniteImp;
    async function lireUnites() { try { const u = await sdk.Settings.getUserSettings(); uniteImp = !!(u && u.isImperial); } catch (e) { } }
    // Le seuil du tronçon court, dans les unités de WME (la règle reste en mètres).
    const seuil = m => imperial() ? avecUnite(fmtNb(Math.round(m * PIEDS), 0), 'ft') : avecUnite(fmtNb(m, Number.isInteger(m) ? 0 : 1), 'm');
    // Un contrôle compte s'il n'est pas décoché ici ET si les règles du pays ne l'écartent pas (clé « actifs »).
    const actifPays = k => { const a = regles().actifs; return !a || a.includes(k); };
    const actif = k => !opts.off.includes(k) && actifPays(k);
    function ecrireOpts() { try { localStorage.setItem(OPTS_KEY, JSON.stringify(opts)); } catch (e) { } }

    // =====================================================================
    //  Analyse de la zone affichée
    // =====================================================================

    // Le résultat de la dernière analyse : tout l'affichage en découle.
    let analyse = { etat: 'inconnu', stats: null, alertes: {}, parId: new Map(), nonPrecis: [], noeuds: null };

    const dansEmprise = (geom, e) => {
        const c = geom && geom.coordinates;
        if (!c || !c.length) return false;
        let w = Infinity, s = Infinity, ea = -Infinity, n = -Infinity;
        for (const [x, y] of c) { if (x < w) w = x; if (x > ea) ea = x; if (y < s) s = y; if (y > n) n = y; }
        return !(ea < e[0] || w > e[2] || n < e[1] || s > e[3]);
    };

    // Pur : prend les segments (forme du SDK + revêtement lu), rend statistiques et alertes.
    // Séparé de WME pour être éprouvé hors du navigateur (tools/banc-analyse.js).
    function analyser(segs, r) {
        const stats = { surf: {}, cond: { 1: { n: 0, m: 0 }, 2: { n: 0, m: 0 } }, sansEtat: { n: 0, m: 0 }, nonLus: { n: 0, m: 0 }, nonRoutiers: { n: 0, m: 0 }, n: 0, m: 0, combi: {} };
        // Précision de la zone (0.04) : sur les seules voies routières, part des revêtements précis contre les génériques.
        stats.prec = { gen: { n: 0, m: 0 }, pb: { n: 0, m: 0 }, pnb: { n: 0, m: 0 } };
        const nonPrecis = [];
        for (const k of Object.keys(SURFACES)) stats.surf[k] = { n: 0, m: 0 };
        const alertes = {};
        for (const k of CONTROLES) alertes[k] = [];
        const parNoeud = new Map();
        const ajouter = (nd, s) => { if (nd == null) return; if (!parNoeud.has(nd)) parNoeud.set(nd, []); parNoeud.get(nd).push(s); };
        for (const s of segs) { ajouter(s.fromNodeId, s); ajouter(s.toNodeId, s); }
        for (const s of segs) {
            if (!s.visible) continue;
            const L = Number(s.length) || 0;
            // Voies ferrées, ferries, sentiers, escaliers… : le staff leur donne des valeurs « sans effet sur le routage »
            // (412264 #1). Comptées à part, hors des revêtements, de la précision et des contrôles (audit du 15/12/2026).
            if (NON_ROUTIERS.has(s.roadType)) { stats.nonRoutiers.n++; stats.nonRoutiers.m += L; continue; }
            stats.n++; stats.m += L;
            stats.surf[s.surface].n++; stats.surf[s.surface].m += L;
            if (s.cond) { stats.cond[s.cond].n++; stats.cond[s.cond].m += L; } else { stats.sansEtat.n++; stats.sansEtat.m += L; }
            const ck = s.surface + '-' + (s.cond || 0);
            if (!stats.combi[ck]) stats.combi[ck] = { surface: s.surface, cond: s.cond, n: 0, m: 0 };
            stats.combi[ck].n++; stats.combi[ck].m += L;
            const nb = nonBitume(s.surface);
            {
                const p = stats.prec[s.surface === 1 || s.surface === 8 ? 'gen' : nb ? 'pnb' : 'pb'];
                p.n++; p.m += L;
                if (s.surface === 1 || s.surface === 8) nonPrecis.push(s);
            }
            if (r.terre.includes(s.roadType) && (!nb || s.cond === 1)) alertes.terre.push(s.id);
            if (r.rapide.includes(s.roadType) && nb) alertes.rapide.push(s.id);
            if (typeof s.unpaved === 'boolean' && s.unpaved !== nb) alertes.drapeau.push(s.id);
            if (r.mauvaisRapide.includes(s.roadType) && s.cond === 2) alertes.mauvais.push(s.id);
            // Tronçon court : les deux voisins de MÊME rue (un à chaque bout) s'accordent entre eux, pas avec lui.
            // Rue sans nom : WME donne le même identifiant à toutes les voies sans nom d'une commune (329 segments au
            // Tampon, mesuré le 13/12/2026) : ce n'est pas « la même rue », le contrôle s'abstient. Il s'abstient aussi
            // quand un bout touche plusieurs segments de la rue : le voisin n'est pas désigné sans ambiguïté.
            if (L > 0 && L < r.court && s.primaryStreetId != null && !s.rueVide) {
                const voisin = nd => { const v = (parNoeud.get(nd) || []).filter(o => o !== s && o.primaryStreetId === s.primaryStreetId && !NON_ROUTIERS.has(o.roadType)); return v.length === 1 ? v[0] : null; };
                const a = voisin(s.fromNodeId), b = voisin(s.toNodeId);
                // Les trois PRÉCIS (un générique entre deux précis, c'est juste « pas encore précisé »), et deux voisins
                // distincts (une boucle revient sur elle-même).
                if (a && b && a !== b && a.surface === b.surface && a.surface !== s.surface && !generique(a.surface) && !generique(s.surface)) alertes.court.push(s.id);
            }
        }
        // Les plus longs d'abord : c'est là qu'une précision apporte le plus.
        nonPrecis.sort((a, b) => (Number(b.length) || 0) - (Number(a.length) || 0));
        return { stats, alertes, nonPrecis: nonPrecis.map(s => s.id), noeuds: parNoeud };
    }

    const MESURES_MAX = 500;
    let planif = null;
    function planifier(ms, raison) {
        try { const nom = 'wrs-planif-' + (raison || '?'); if (pw.performance.getEntriesByName(nom, 'mark').length >= MESURES_MAX) pw.performance.clearMarks(nom); pw.performance.mark(nom); } catch (e) { }
        clearTimeout(planif);
        planif = setTimeout(() => { analyserZone().catch(e => logUneFois('analyse', 'analyse : ' + e.message)); }, ms == null ? 250 : ms);
    }

    let generation = 0;
    let zoomCourant = 0;
    // Rien n'a bougé depuis la dernière analyse (même vue, mêmes segments, mêmes règles) : on ne refait rien.
    let versionModele = 0, signature = '', signatureMontree = '', dejaAnalyse = false;
    // Laisser la main au navigateur entre deux étapes : un déplacement de carte ne doit jamais attendre WRS.
    const pause = () => new Promise(r => setTimeout(r, 0));
    // Mesures de fluidité, lisibles dans l'onglet Performance du navigateur (wrs-analyse, wrs-dessin) ; sans effet sinon.
    // Au-delà de MESURES_MAX entrées d'un même nom, on repart de zéro : quelques centaines suffisent à lire une séance,
    // et une longue séance ne fait plus grossir la mémoire (audit du 15/12/2026). On ne les supprime pas : c'est
    // l'instrument de la fluidité. Pour compter des analyses (chercher une boucle), un PerformanceObserver ou un
    // enregistrement de l'onglet Performance, pas getEntriesByName : son compte retombe à zéro au plafond.
    const mesurer = (nom, debut) => { try { if (pw.performance.getEntriesByName(nom, 'measure').length >= MESURES_MAX) pw.performance.clearMeasures(nom); pw.performance.measure(nom, { start: debut, end: pw.performance.now() }); } catch (e) { } };    // wrs-analyse est un temps ÉCOULÉ (il compte les attentes du SDK, pendant lesquelles WME travaille) ; wrs-lecture,
    // wrs-calcul, wrs-dessin et wrs-onglet sont les tranches de calcul de WRS lui-même, sans attente.
    const ruesVides = new Map();    // id de rue ⇒ true si sans nom (ou illisible : on s'abstient)
    async function rueVide(id) {
        if (ruesVides.has(id)) return ruesVides.get(id);
        let v = true;
        try { const r = await sdk.DataModel.Streets.getById({ streetId: id }); v = !r || !r.name; } catch (e) { v = true; }
        ruesVides.set(id, v);
        return v;
    }
    // Une analyse qui échoue n'affiche JAMAIS l'ancienne : elle vide le calque et met le script en sommeil.
    async function poserEchec() {
        analyse = { etat: 'illisible', stats: null, alertes: {}, parId: new Map(), nonPrecis: [], noeuds: null };
        await dessinerCalque();
        rendreOnglet();
        await rendreFiche();
    }
    // Le serveur envoie-t-il le revêtement ? true / false, ou null tant qu'on ne le sait pas.
    // Une réponse sûre vaut pour la session : Manta est en service ou non pour tout l'environnement.
    // Sans réponse nette, le script N'AFFICHE RIEN (état « attente ») : le modèle de WME remplit sinon Bitumé / Bon
    // partout (audit du 15/12/2026). Nouvel essai DANS LE TEMPS (30 s, 2 min, puis toutes les 15 min), jamais à chaque
    // déplacement, une seule requête à la fois, sur un autre segment à chaque essai, abandonnée au bout de 8 s.
    // Lecture seule : un GET de Features sur un carré de ~100 m autour d'un segment chargé, même origine que WME.
    let serveurManta = null, essaisSonde = 0, sondeEnVol = null, prochainEssai = 0, minuterieSonde = 0;
    const DELAIS_SONDE = [30e3, 120e3, 900e3];
    function serveurFournitRevetement(tous) {
        if (serveurManta !== null) return Promise.resolve(serveurManta);
        if (sondeEnVol) return sondeEnVol;
        if (pw.performance.now() < prochainEssai) return Promise.resolve(null);
        sondeEnVol = sonder(tous).then(v => {
            sondeEnVol = null;
            // Rien à sonder (aucun segment chargé) : pas un essai ; la prochaine analyse qui en a réessaie aussitôt.
            if (v === 'rien') return null;
            // WME sans chemin vers Features : on ne peut pas vérifier, et on ne fera pas mieux plus tard dans la session.
            if (v === 'impossible') return v;
            if (v === null) {
                const d = DELAIS_SONDE[Math.min(essaisSonde, DELAIS_SONDE.length) - 1];
                prochainEssai = pw.performance.now() + d;
                clearTimeout(minuterieSonde);
                minuterieSonde = setTimeout(() => planifier(0, 'sonde'), d + 50);
            } else {
                serveurManta = v;
                if (!v) logUneFois('srv-manta', 'le serveur ne fournit pas le revêtement : mise en sommeil');
            }
            return v;
        });
        return sondeEnVol;
    }
    async function sonder(tous) {
        let minuterie = 0;
        try {
            const W = pw.W;
            const chemin = W && W.Config && W.Config.paths && W.Config.paths.features;
            if (typeof chemin !== 'string') return 'impossible';
            const cand = (tous || []).filter(x => x && x.geometry && Array.isArray(x.geometry.coordinates) && x.geometry.coordinates.length && Number.isInteger(x.roadType));
            if (!cand.length) return 'rien';
            const k = essaisSonde++;
            const s = cand[(k * 7919) % cand.length];
            const p = s.geometry.coordinates[0], d = 0.0005;
            if (!Array.isArray(p) || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return null;
            const bbox = [p[0] - d, p[1] - d, p[0] + d, p[1] + d].map(v => v.toFixed(6)).join(',');
            const ac = typeof pw.AbortController === 'function' ? new pw.AbortController() : null;
            if (ac) minuterie = setTimeout(() => ac.abort(), 8000);
            const r = await pw.fetch(chemin + '?bbox=' + bbox + '&roadTypes=' + s.roadType, ac ? { credentials: 'same-origin', signal: ac.signal } : { credentials: 'same-origin' });
            if (!r.ok) return null;
            const j = await r.json();
            const objs = j && j.segments && Array.isArray(j.segments.objects) ? j.segments.objects : [];
            if (!objs.length) return null;
            return objs.some(o => o && typeof o === 'object' && 'surface' in o);
        } catch (e) { logUneFois('srv:' + e.message, 'sonde serveur : ' + e.message); return null; }
        finally { clearTimeout(minuterie); }
    }

    async function analyserZone() {
        // Sommeil confirmé par le serveur (tout WME de production aujourd'hui) : rien ne changera avant un rechargement.
        if (serveurManta === false && analyse.etat === 'absent') return;
        const g = ++generation;
        const t0 = pw.performance.now();
        let tous, emprise;
        try {
            const tg = pw.performance.now();
            tous = await sdk.DataModel.Segments.getAll();
            mesurer('wrs-getall', tg);
            emprise = await sdk.Map.getMapExtent();
            zoomCourant = Number(await sdk.Map.getZoomLevel()) || 0;
        } catch (e) {
            if (g !== generation) return;
            logUneFois('sdk:' + e.message, 'lecture de la zone : ' + e.message);
            return poserEchec();
        }
        if (g !== generation) return;   // une analyse plus récente est partie
        const sig = [emprise.map(v => Number(v).toFixed(6)).join(','), zoomCourant, tous.length, versionModele, reglesEtat, adaptateur.etat].join('|');
        // La signature n'est retenue qu'une fois l'analyse ACHEVÉE : une analyse interrompue ne doit pas en faire sauter une autre.
        if (sig === signature && analyse.etat === 'ok') {
            // Même vue que l'analyse précédente, mais celle-ci a pu être devancée avant d'être montrée : on la montre.
            if (signatureMontree !== sig) {
                await dessinerCalque();
                rendreOnglet();
                await rendreFiche();
                if (g === generation) signatureMontree = sig;
            }
            return;
        }
        await lireUnites();
        // Pas de pays lisible : plus de règles propres (celles du pays quitté ne doivent pas suivre la carte).
        try { const p = await sdk.DataModel.Countries.getTopCountry(); paysCourant = p && p.id != null ? { id: p.id, name: p.name || String(p.id) } : null; } catch (e) { paysCourant = null; }
        if (g !== generation) return;
        try {
            let etat = adaptateur.diagnostiquer(tous);
            // 0.03.02 — le modèle de WME remplit revêtement et état PAR DÉFAUT (1 Bitumé, 1 Bien) même quand le serveur
            // ne les envoie pas (WME de production v2.382, 14/12/2026 : Civitavecchia, case « non bitumée » lue « Bitumé »,
            // fausse alerte de désaccord). Seul le serveur dit si Manta est en service : on le lui demande (audit du 15/12 : sans réponse nette, rien n’est affiché).
            if (etat === 'ok') {
                const srv = await serveurFournitRevetement(tous);
                if (g !== generation) return;
                if (srv === false) etat = adaptateur.etat = 'absent';
                else if (srv === 'impossible') { etat = 'illisible'; if (!pw.W) adaptateur.sansW = true; }
                else if (srv !== true) etat = 'attente';
            }
            const t1 = pw.performance.now();
            const segs = [];
            const parId = new Map();
            const nonLus = { n: 0, m: 0 };
            const r = regles();
            if (etat === 'ok') {
                for (const s of tous) {
                    const visible = dansEmprise(s.geometry, emprise);
                    const v = adaptateur.lire(s.id, s);
                    if (!v) { if (visible) { nonLus.n++; nonLus.m += Number(s.length) || 0; } continue; }
                    const fa = s.flagAttributes;
                    const o = {
                        id: s.id, roadType: s.roadType, length: s.length, fromNodeId: s.fromNodeId, toNodeId: s.toNodeId,
                        primaryStreetId: s.primaryStreetId, geometry: s.geometry,
                        // Clé absente ⇒ inconnu (pas « faux ») : le contrôle « drapeau » ne juge que ce qu'il voit.
                        unpaved: fa && typeof fa.unpaved === 'boolean' ? fa.unpaved : void 0,
                        surface: v.surface, cond: v.cond, visible, rueVide: false,
                    };
                    segs.push(o); parId.set(o.id, o);
                }
                // Le nom de rue n'est demandé que pour les segments courts : ce sont les seuls que « court » examine.
                // Les rues encore inconnues sont demandées ENSEMBLE (une à une, la première analyse d'une zone attendait
                // chaque réponse du SDK).
                mesurer('wrs-lecture', t1);
                const courts = segs.filter(o => o.visible && o.primaryStreetId != null && (Number(o.length) || 0) < r.court);
                await Promise.all([...new Set(courts.map(o => o.primaryStreetId))].filter(id => !ruesVides.has(id)).map(rueVide));
                for (const o of courts) o.rueVide = ruesVides.get(o.primaryStreetId) !== false;
                if (g !== generation) return;
            }
            const t2 = pw.performance.now();
            const res = analyser(segs, r);
            mesurer('wrs-calcul', t2);
            res.stats.nonLus = nonLus;
            analyse = { etat, stats: res.stats, alertes: res.alertes, parId, nonPrecis: res.nonPrecis || [], noeuds: res.noeuds || null, emprise: emprise.map(Number) };
            dejaAnalyse = true;
            signature = sig;
        } catch (e) {
            if (g !== generation) return;
            logUneFois('analyse:' + e.message, 'analyse : ' + e.message);
            return poserEchec();
        }
        mesurer('wrs-analyse', t0);
        await pause();
        if (g !== generation) return;
        await dessinerCalque();
        await pause();
        rendreOnglet();
        await rendreFiche();
        if (g === generation) signatureMontree = sig;
    }

    // =====================================================================
    //  Le calque
    // =====================================================================

    // Que montrer d'un segment selon le mode : couleur du revêtement (ou rien), tirets « Mauvais » (ou non).
    // La légende peut retirer un revêtement (ou les tirets « Mauvais ») du calque : opts.masques.
    // Le motif de matière s'ajoute à la couleur à partir du zoom 17, si le réglage le permet.
    function aspect(s, mode, z) {
        if (NON_ROUTIERS.has(s.roadType)) return { couleur: null, tirets: false, motif: null };
        const habituel = s.surface === 1 && s.cond !== 2;
        const masque = opts.masques.includes(String(s.surface));
        const couleur = mode === 'etat' || masque ? null : (mode === 'inhab' && habituel) ? null : COULEURS[s.surface];
        const tirets = mode !== 'rev' && s.cond === 2 && !opts.masques.includes('p');
        const motif = couleur && opts.motifs && z >= ZOOM_MOTIFS && MOTIFS[s.surface] ? MOTIFS[s.surface] : null;
        return { couleur, tirets, motif };
    }

    // Deux calques (0.03.01, retour de MisterLogik le 13/12/2026 : avec WME Color Highlights, qui recolore les routes
    // de WME en orange et jaune, on ne savait plus qui dessinait quoi, et il fallait couper l'un pour lire l'autre).
    // Le revêtement est un CONTOUR posé SOUS la route que WME dessine : la route (et ce qu'un autre script y dessine)
    // reste lisible au milieu, la couleur de WRS déborde de chaque côté. Les tirets « Mauvais » restent AU-DESSUS.
    const STYLE = {
        styleContext: {
            coul: ctx => ctx.feature.properties.c,
            ep: ctx => epaisseur(ctx.feature.properties, Number(ctx.zoomLevel) || 18),
            tiret: ctx => ctx.feature.properties.d,
            // Un motif en tirets se dessine à bouts carrés : arrondis, ses traits fins devenaient des pastilles.
            bout: ctx => ctx.feature.properties.k === 'm' || (ctx.feature.properties.k === 's' && ctx.feature.properties.d !== 'solid') ? 'butt' : 'round',
        },
        styleRules: [{ style: { strokeColor: '${coul}', strokeWidth: '${ep}', strokeDashstyle: '${tiret}', strokeOpacity: 1, strokeLinecap: '${bout}', pointerEvents: 'none' } }],
    };
    const CALQUES = [CALQUE, CALQUE_M, CALQUE_T];
    async function poserCalque() {
        await sdk.Map.addLayer(Object.assign({ layerName: CALQUE }, STYLE));
        await sdk.Map.addLayer(Object.assign({ layerName: CALQUE_M }, STYLE));
        await sdk.Map.addLayer(Object.assign({ layerName: CALQUE_T }, STYLE));
        // Juste sous les routes de WME (« roads », 2065 en bêta v2.385-6) et au-dessus de l'imagerie (2010). Sans le
        // z-index, le contour resterait au-dessus et recouvrirait la route : on le dit dans la console.
        try {
            const zr = Number(await sdk.Map.getLayerZIndex({ layerName: 'roads' }));
            let zi = 0;
            try { zi = Number(await sdk.Map.getLayerZIndex({ layerName: 'satellite_imagery' })) || 0; } catch (e) { }
            if (zr > 0) {
                await sdk.Map.setLayerZIndex({ layerName: CALQUE, zIndex: Math.max(zr - 5, zi + 1) });
                // Le motif juste au-dessus du contour, et toujours sous la route. Son échec ne touche pas au contour.
                try { await sdk.Map.setLayerZIndex({ layerName: CALQUE_M, zIndex: Math.max(zr - 4, zi + 2) }); } catch (e) { logUneFois('zm', 'calque des motifs : z-index impossible : ' + e.message); }
            }
            else { zRepli = true; logUneFois('z', 'calque : profondeur des routes de WME illisible, contour fin au-dessus'); }
        } catch (e) { zRepli = true; logUneFois('z', 'calque : z-index impossible : ' + e.message); }
        if (zRepli && panneau) rendreOnglet();
        for (const n of CALQUES) {
            try { await sdk.Map.setLayerVisibility({ layerName: n, visibility: !!opts.calque }); } catch (e) { logUneFois('vis', 'visibilité du calque : ' + e.message); }
        }
        try {
            await sdk.LayerSwitcher.addLayerCheckbox({ name: t('calqueNom') });
            await sdk.LayerSwitcher.setLayerCheckboxChecked({ name: t('calqueNom'), isChecked: !!opts.calque });
            sdk.Events.on({
                eventName: 'wme-layer-checkbox-toggled', eventHandler: async () => {
                    try {
                        const coche = await sdk.LayerSwitcher.isLayerCheckboxChecked({ name: t('calqueNom') });
                        if (coche !== opts.calque) basculerCalque(coche);
                    } catch (e) { }
                },
            });
        } catch (e) { logUneFois('case', 'case du gestionnaire de calques : ' + e.message); }
    }

    async function basculerCalque(v) {
        opts.calque = !!v; ecrireOpts();
        for (const n of CALQUES) { try { await sdk.Map.setLayerVisibility({ layerName: n, visibility: opts.calque }); } catch (e) { } }
        await dessinerCalque();
        try { await sdk.LayerSwitcher.setLayerCheckboxChecked({ name: t('calqueNom'), isChecked: opts.calque }); } catch (e) { }
        const cb = document.getElementById('wrs-opt-calque');
        if (cb) cb.checked = opts.calque;
        majFab();
    }

    // Les dessins passent l'un après l'autre : deux dessins mêlés ajouteraient les entités deux fois.
    let dessin = Promise.resolve();
    function dessinerCalque() {
        dessin = dessin.then(dessinerMaintenant).catch(e => logUneFois('dessin:' + e.message, 'calque : ' + e.message));
        return dessin;
    }
    // Dessin INCRÉMENTAL : seuls les segments qui apparaissent, disparaissent ou changent d'aspect (ou de tracé)
    // sont retirés et ajoutés. Tout redessiner à chaque déplacement coûtait ~1 s de gel en mode « Les deux »
    // (Saint-Denis, zoom 15, 2 540 segments colorés : trois tâches de ~350 ms par déplacement, mesuré le 13/12/2026).
    const dessines = new Map();   // id de segment ⇒ { cle, c: ids du contour, m: ids du motif, t: ids des tirets }
    const traitsDe = (s, a) => {
        const c = [], t = [], m = [];
        // Contour : liseré blanc puis couleur, plus larges que la route de WME qui les recouvre au milieu. Il reste
        // 3 ou 4 px de couleur et 2 px de blanc de chaque côté : la couleur est donc toujours vue sur le blanc, comme au
        // banc de palette (tools/banc-palette.js), et le blanc la détache du satellite.
        // L'épaisseur se calcule au dessin selon le zoom (epaisseur) : le trait porte son type de route.
        if (a.couleur) {
            c.push({ type: 'Feature', id: 'wrs-l-' + s.id, geometry: s.geometry, properties: { c: '#ffffff', k: 'l', rt: s.roadType, d: 'solid' } });
            // Les génériques (Bitumé, Non bitumé) en tirets, à tout zoom : un indice qui ne dépend pas de la couleur
            // (8 et 9 se confondent en protanopie ; décision de l'auteur, 15/12/2026).
            c.push({ type: 'Feature', id: 'wrs-s-' + s.id, geometry: s.geometry, properties: { c: a.couleur, k: 's', rt: s.roadType, d: generique(s.surface) ? TIRET_GEN : 'solid' } });
        }
        if (a.motif) m.push({ type: 'Feature', id: 'wrs-m-' + s.id, geometry: s.geometry, properties: { c: a.motif[1], k: 'm', rt: s.roadType, d: a.motif[0] } });
        // Tirets rouges bordés de blanc : rouge seul sur orange (non bitumé) ne se voyait pas (essai en bêta, 13/12).
        // WME étire le motif NOMMÉ selon l'épaisseur ('dash' = 4 × w : rouge w3 ⇒ 12,12), mais pas un motif
        // écrit en chiffres, rendu tel quel (relevé dans le DOM le 13/12/2026 : « 2 2 » ⇒ 2,2). Le liseré
        // blanc reçoit donc « 12 12 » en pixels : même pas que le rouge, chaque tiret a son liseré.
        if (a.tirets) {
            t.push({ type: 'Feature', id: 'wrs-h-' + s.id, geometry: s.geometry, properties: { c: '#ffffff', w: 6, d: '12 12' } });
            t.push({ type: 'Feature', id: 'wrs-c-' + s.id, geometry: s.geometry, properties: { c: COULEUR_MAUVAIS, w: 3, d: 'dash' } });
        }
        return { c, t, m };
    };
    // L'empreinte d'un segment dessiné : son aspect, son type (largeur du contour) et son tracé, résumé en UN nombre :
    // somme de tous les points pondérée par leur rang (un point intermédiaire déplacé la change, l'ordre aussi).
    const empreinte = (s, a) => {
        const c = s.geometry.coordinates;
        let h = c.length;
        for (let i = 0; i < c.length; i++) { const p = c[i]; h += (p[0] * 1.000003 + p[1] * 0.999991) * (i + 1); }
        return (a.couleur || '') + '|' + (a.motif ? a.motif[0] : '') + '|' + a.tirets + '|' + s.roadType + '|' + h;
    };
    async function toutVider() {
        dessines.clear();
        for (const n of CALQUES) {
            try { await sdk.Map.removeAllFeaturesFromLayer({ layerName: n }); } catch (e) { logUneFois('vider', 'calque : ' + e.message); }
        }
    }
    async function ajouterA(layerName, f) {
        if (!f.length) return;
        // Sans validation (O(n²) sinon, mesuré sur les gros lots) ; repli sur la méthode validée si elle disparaît.
        if (typeof sdk.Map.dangerouslyAddFeaturesToLayerWithoutValidation === 'function') await sdk.Map.dangerouslyAddFeaturesToLayerWithoutValidation({ layerName, features: f });
        else await sdk.Map.addFeaturesToLayer({ layerName, features: f });
    }
    async function ajouterTraits(tr) {
        await ajouterA(CALQUE, tr.c);
        await ajouterA(CALQUE_M, tr.m);
        await ajouterA(CALQUE_T, tr.t);
    }
    async function dessinerMaintenant() {
        // Calque masqué ou script en sommeil : rien de dessiné (il sera dessiné quand on le réaffiche).
        if (analyse.etat !== 'ok' || !opts.calque) { if (dessines.size) await toutVider(); return; }
        const t0 = pw.performance.now();
        const voulu = new Map();
        for (const s of analyse.parId.values()) {
            if (!s.visible || !s.geometry || s.geometry.type !== 'LineString' || !s.geometry.coordinates.length) continue;
            const a = aspect(s, opts.mode, zoomCourant);
            if (a.couleur || a.tirets) voulu.set(s.id, { s, a, cle: empreinte(s, a) });
        }
        const retC = [], retT = [], retM = [];
        for (const [id, d] of dessines) {
            const v = voulu.get(id);
            if (!v || v.cle !== d.cle) { retC.push(...d.c); retT.push(...d.t); retM.push(...d.m); dessines.delete(id); }
        }
        const ajout = { c: [], t: [], m: [] }, aNoter = [];
        const noter = (id, v, tr) => dessines.set(id, { cle: v.cle, c: tr.c.map(x => x.id), t: tr.t.map(x => x.id), m: tr.m.map(x => x.id) });
        for (const [id, v] of voulu) {
            if (dessines.has(id)) continue;
            const tr = traitsDe(v.s, v.a);
            ajout.c.push(...tr.c); ajout.t.push(...tr.t); ajout.m.push(...tr.m);
            aNoter.push([id, v, tr]);
        }
        try {
            if (retC.length) await sdk.Map.removeFeaturesFromLayer({ layerName: CALQUE, featureIds: retC });
            if (retM.length) await sdk.Map.removeFeaturesFromLayer({ layerName: CALQUE_M, featureIds: retM });
            if (retT.length) await sdk.Map.removeFeaturesFromLayer({ layerName: CALQUE_T, featureIds: retT });
        } catch (e) {
            // Repli : tout redessiner plutôt que laisser un trait périmé.
            logUneFois('retirer:' + e.message, 'calque (retrait) : ' + e.message);
            await toutVider();
            const tout = { c: [], t: [], m: [] };
            const aNoterTout = [];
            for (const [id, v] of voulu) { const tr = traitsDe(v.s, v.a); tout.c.push(...tr.c); tout.t.push(...tr.t); tout.m.push(...tr.m); aNoterTout.push([id, v, tr]); }
            try { await ajouterTraits(tout); } catch (e2) { await toutVider(); throw e2; }
            for (const [id, v, tr] of aNoterTout) noter(id, v, tr);
            return;
        }
        // Noté seulement une fois ajouté : un ajout qui échoue sera retenté au dessin suivant, pas oublié pour de bon.
        // Un ajout en partie réussi (contour posé, motif refusé) : tout vider, le dessin suivant repart propre.
        try { await ajouterTraits(ajout); } catch (e) { await toutVider(); throw e; }
        for (const [id, v, tr] of aNoter) noter(id, v, tr);
        mesurer('wrs-dessin', t0);
    }

    // =====================================================================
    //  Parcours des contrôles
    // =====================================================================
    let parcours = null;          // { ctl, ids, i } : le contrôle parcouru, sa liste figée, la position

    async function montrer(id) {
        const s = analyse.parId.get(id);
        if (!s) return;
        const c = s.geometry.coordinates, m = c[Math.floor(c.length / 2)];
        const centre = c.length % 2 ? { lon: m[0], lat: m[1] } : { lon: (c[c.length / 2 - 1][0] + m[0]) / 2, lat: (c[c.length / 2 - 1][1] + m[1]) / 2 };
        // Centrer seulement si la sélection a réussi : sinon la carte bouge vers un segment qui n'est pas montré.
        try { await sdk.Editing.setSelection({ selection: { ids: [id], objectType: 'segment' } }); } catch (e) { log('sélection : ' + e.message); return; }
        try { await sdk.Map.setMapCenter({ lonLat: centre }); } catch (e) { log('centrage : ' + e.message); }
    }
    // Un contrôle donné, ou tous ceux qui ont des alertes (dans l'ordre de la liste), à la suite.
    // 'prec' : le parcours des segments encore génériques (précision de la zone), les plus longs d'abord.
    function idsDe(ctl) {
        if (ctl === 'prec') return analyse.nonPrecis || [];
        if (ctl) return actif(ctl) ? analyse.alertes[ctl] || [] : [];
        const vus = new Set(), out = [];
        for (const k of CONTROLES.filter(actif)) for (const id of analyse.alertes[k] || []) if (!vus.has(id)) { vus.add(id); out.push(id); }
        return out;
    }
    // ctl : une clé = (re)commencer ce contrôle ; null = tous à la suite (ou continuer s'il y a un parcours) ;
    // undefined = continuer le parcours en cours.
    // La liste est FIGÉE au départ : centrer la carte relance l'analyse, qui ne voit que la nouvelle zone. À chaque
    // pas, on en retire les segments CORRIGÉS (visibles et plus signalés) ; après le dernier, on repart au premier
    // en le disant.
    async function suivant(ctl) {
        let p;
        // « Suivant » des contrôles ne reprend pas le parcours des non-précisés (relecture du 15/12, B5).
        if (ctl === void 0 || (ctl === null && parcours && parcours.ctl !== 'prec')) {
            if (!parcours) return;
            const encore = new Set(idsDe(parcours.ctl));
            const courant = parcours.ids[parcours.i];
            const corrige = id => { const o = analyse.parId.get(id); return !!(o && o.visible && !encore.has(id)); };
            const ids = parcours.ids.filter(id => !corrige(id));
            const k = ids.indexOf(courant);
            const i = k >= 0 ? k + 1 : parcours.ids.slice(0, parcours.i).filter(id => !corrige(id)).length;
            p = { ctl: parcours.ctl, ids, i, boucle: false };
        } else p = { ctl, ids: idsDe(ctl).slice(), i: 0, boucle: false };
        if (!p.ids.length) { parcours = null; await rendreFiche(); rendreOnglet(); return; }
        // Un segment qui n'est plus chargé (carte déplacée loin entre-temps) est sauté, et on le DIT : « dernier atteint »
        // ne s'annonce que si l'on a vraiment fait le tour.
        let sautes = 0;
        for (let k = 0; k < p.ids.length; k++, p.i++) {
            if (p.i >= p.ids.length) { p.i = 0; if (p.ids.length > 1 || k > 0) p.boucle = true; }
            if (analyse.parId.has(p.ids[p.i])) { p.sautes = sautes; parcours = p; await montrer(p.ids[p.i]); return; }
            sautes++;
        }
        parcours = null; avisFin = true;
        const m = document.getElementById('wrs-suiv-msg');
        if (m) { m.textContent = t('avisFin'); clearTimeout(m._wrs); m._wrs = setTimeout(() => { m.textContent = ''; }, 6000); }
        await rendreFiche(); rendreOnglet();
    }
    const motifsDe = id => CONTROLES.filter(k => actif(k) && (analyse.alertes[k] || []).includes(id));

    // Tronçon continu (0.04) : le staff dit que le routage juge les tronçons NON BITUMÉS CONTINUS, pas chaque segment, et
    // l'appli avertira des « longs tronçons » non bitumés ou en mauvais état (418881 #50, 419937, 13/12/2026). Depuis le
    // segment choisi, on suit de nœud en nœud les voies routières de même nature, dans les segments chargés par WME.
    // Index nœud ⇒ segments, calculé une fois par analyse et seulement quand la fiche en a besoin.
    function noeuds() {
        if (analyse.noeuds) return analyse.noeuds;
        const n = new Map();
        const aj = (nd, s) => { if (nd == null) return; let l = n.get(nd); if (!l) n.set(nd, (l = [])); l.push(s); };
        for (const s of analyse.parId.values()) { aj(s.fromNodeId, s); aj(s.toNodeId, s); }
        return (analyse.noeuds = n);
    }
    // critere(s) : le segment fait-il partie du tronçon ? Rend { m, ids, borne, ouvert, embr } ; borne = coupé à TRONCON_MAX.
    // Un FIL, pas un réseau (relecture indépendante du 15/12/2026) : de chaque bout, on ne continue que si UN seul segment
    // de même nature prolonge la route ; un embranchement arrête le tronçon (sans cela, un maillage de pistes devenait un
    // « tronçon » de 38 km).
    // Rend aussi ouvert (le fil finit hors de la vue : la route continue peut-être, au-delà de ce qu'on voit) et embr (arrêt à un
    // embranchement). Une voie privée ou une voie de parking qui s'en détache ne coupe pas une route (audit du 15/12/2026).
    const TRONCON_MAX = 500;
    const MINEURS = new Set([17, 20]);
    function troncon(dep, critere) {
        if (!dep || NON_ROUTIERS.has(dep.roadType) || !critere(dep)) return null;
        const nx = noeuds(), vus = new Set([dep.id]), ids = [dep.id], e = analyse.emprise;
        let m = Number(dep.length) || 0, borne = false, ouvert = false, embr = false;
        for (const depart of [dep.fromNodeId, dep.toNodeId]) {
            let s = dep, nd = depart;
            while (nd != null && !borne) {
                let suite = (nx.get(nd) || []).filter(o => o !== s && !NON_ROUTIERS.has(o.roadType) && critere(o));
                if (suite.length > 1 && !MINEURS.has(s.roadType)) { const p = suite.filter(o => !MINEURS.has(o.roadType)); if (p.length === 1) suite = p; }
                if (suite.length > 1) { embr = true; break; }
                if (!suite.length) {
                    const c = s.geometry && s.geometry.coordinates;
                    const pt = c && c.length ? (s.fromNodeId === nd ? c[0] : c[c.length - 1]) : null;
                    const seul = (nx.get(nd) || []).every(o => o === s);
                    if (seul && e && pt && (pt[0] < e[0] || pt[0] > e[2] || pt[1] < e[1] || pt[1] > e[3])) ouvert = true;
                    break;
                }
                if (vus.has(suite[0].id)) break;
                s = suite[0]; vus.add(s.id); ids.push(s.id); m += Number(s.length) || 0;
                if (ids.length >= TRONCON_MAX) borne = true;
                nd = s.fromNodeId === nd ? s.toNodeId : s.fromNodeId;
            }
        }
        return { m, ids, borne, ouvert, embr };
    }
    let tronconMontre = null;     // ids du dernier tronçon affiché dans la fiche (bouton « Sélectionner le tronçon »)

    // =====================================================================
    //  La fiche sur la carte (le panneau latéral disparaît dès qu'on sélectionne)
    // =====================================================================

    function annoncer(txt) {
        let r = document.getElementById('wrs-live');
        if (!r) { r = document.createElement('div'); r.id = 'wrs-live'; r.className = 'wrs-vh'; r.setAttribute('role', 'status'); r.setAttribute('aria-live', 'polite'); couche().appendChild(r); }
        if (r.textContent !== txt) r.textContent = txt;
    }
    function couche() {
        let c = document.getElementById(COUCHE_ID);
        if (c) return c;
        const hote = document.querySelector('.edit-area-main') || document.body;
        c = document.createElement('div');
        c.id = COUCHE_ID;
        c.style.cssText = hote === document.body ? 'position:fixed;inset:0;pointer-events:none;z-index:1000' : 'position:absolute;inset:0;pointer-events:none;z-index:1';
        hote.appendChild(c);
        return c;
    }
    let ficheFermee = false;
    // La fiche se pose en bas à gauche de la carte, mais jamais SOUS un élément de WME : sous WME Studio, le panneau du
    // segment flotte sur la carte au lieu de se fermer (fiche cachée dessous, vu le 13/12/2026) ; en hébreu, WME
    // retourne la page et la fiche passait sous la colonne des boutons de la carte (vu le même jour). On la décale à
    // droite de chaque obstacle qu'elle toucherait.
    function placerFiche(f) {
        try {
            const c = couche(), rc = c.getBoundingClientRect();
            const fw = f.offsetWidth || 250, fh = f.offsetHeight || 150;
            const bas = rc.height - 72, haut = bas - fh;
            const obst = ['sidebar', 'overlay-buttons'].map(id => document.getElementById(id)).filter(Boolean)
                .map(e => e.getBoundingClientRect()).filter(r => r.width > 0 && r.height > 0)
                .map(r => ({ g: r.left - rc.left, d: r.right - rc.left, h: r.top - rc.top, b: r.bottom - rc.top }));
            let x = 12;
            for (let k = 0; k < 4; k++) {
                const o = obst.find(o => o.g < x + fw && o.d > x && o.h < bas && o.b > haut);
                if (!o) break;
                x = Math.round(o.d + 12);
            }
            if (x + fw > rc.width - 12) x = 12;   // pas de place à côté : retour au bord plutôt que hors de l'écran
            f.style.left = x + 'px';
            f.style.right = 'auto';
        } catch (e) { }
        suivreObstacles();
    }
    // Studio ouvre son panneau APRÈS l'événement de sélection : la fiche, placée trop tôt, restait dessous (essai de
    // la 0.02.05, 13/12/2026). On la replace donc chaque fois que le panneau ou les boutons changent de taille.
    let obsObstacles = null;
    function suivreObstacles() {
        const RO = window.ResizeObserver;
        if (obsObstacles || typeof RO !== 'function') return;
        const els = ['sidebar', 'overlay-buttons'].map(id => document.getElementById(id)).filter(Boolean);
        if (!els.length) return;
        obsObstacles = new RO(() => {
            const f = document.getElementById(FICHE_ID);
            if (f && !f.hidden) placerFiche(f);
        });
        for (const e of els) obsObstacles.observe(e);
    }
    let refocus = false;          // « Suivant » cliqué au clavier : rendre le focus au nouveau bouton
    // La demande ne vaut que 2 s : si WME ne renvoie aucune sélection (segment déjà sélectionné, échec), une sélection
    // faite plus tard à la souris ne doit pas voler le focus (relecture du 15/12/2026).
    let minuterieFocus = 0;
    const demanderFocus = (oui) => { clearTimeout(minuterieFocus); refocus = !!oui; if (oui) minuterieFocus = setTimeout(() => { refocus = false; }, 2000); };
    let avisFin = false;          // le parcours s'est arrêté faute de segments chargés : le dire une fois dans la fiche
    let selTroncon = null;        // le tronçon que l'on vient de sélectionner (il n'arrête pas le parcours)

    async function rendreFiche() {
        let sel = null;
        try { sel = await sdk.Editing.getSelection(); } catch (e) { }
        const ids = sel && sel.objectType === 'segment' ? sel.ids || [] : [];
        let f = document.getElementById(FICHE_ID);
        if (!opts.fiche || analyse.etat !== 'ok' || !ids.length || ficheFermee) { avisFin = false; demanderFocus(false); if (f) f.hidden = true; return; }
        if (!f) {
            f = document.createElement('div');
            f.id = FICHE_ID;
            f.setAttribute('role', 'region');
            f.setAttribute('aria-label', SCRIPT_NAME);
            couche().appendChild(f);
            f.addEventListener('click', ev => {
                if (ev.target.closest('[data-wrs="fermer"]')) { const fb = document.getElementById('wrs-fab-btn'); if (ev.detail === 0 && fb && fb.getClientRects().length) fb.focus(); ficheFermee = true; f.hidden = true; }
                else if (ev.target.closest('[data-wrs="suivant"]')) { demanderFocus(true); suivant(); }
                else {
                    const b = ev.target.closest('[data-wrs="troncon"]');
                    const ids = b && tronconMontre ? tronconMontre[b.getAttribute('data-tr')] : null;
                    if (ids && ids.length) { selTroncon = new Set(ids); demanderFocus(ev.detail === 0); sdk.Editing.setSelection({ selection: { ids: ids.slice(), objectType: 'segment' } }).catch(e => log('sélection du tronçon : ' + e.message)); }
                }
            });
        }
        f.dir = _lang === 'he' ? 'rtl' : 'ltr';
        const lus = ids.map(id => analyse.parId.get(id)).filter(Boolean);
        let corps = '';
        if (ids.length === 1 && !lus.length) {
            corps = `<p class="wrs-fi-multi">${esc(t('ficheNonLu'))}</p>`;
        } else if (ids.length === 1) {
            const s = lus[0];
            // La famille entre parenthèses, avec le mot de WME (Bitumé / Non bitumé), sauf pour ces deux génériques.
            const fam = s.surface === 1 || s.surface === 8 ? '' : ' (' + nomSurface(nonBitume(s.surface) ? 8 : 1) + ')';
            corps = `<dl class="wrs-fi-dl"><dt>${esc(t('ficheType'))}</dt><dd><bdi>${esc(nomType(s.roadType))}</bdi></dd>` +
                `<dt>${esc(t('ficheRev'))}</dt><dd><span class="wrs-puce" style="background:${fondPuce(s.surface)}"></span><bdi>${esc(nomSurface(s.surface) + fam)}</bdi></dd>` +
                `<dt>${esc(t('ficheEtat'))}</dt><dd>${s.cond === 2 ? '<span class="wrs-puce wrs-puce-mauvais"></span>' : ''}${esc(s.cond ? nomEtat(s.cond) : '?')}</dd></dl>` +
                // Chemin de terre, sentier et voies non routières : leur routage est celui de leur type (staff, 412264 #1).
                `<p class="wrs-fi-effet">${esc(s.roadType === 8 || s.roadType === 5 || NON_ROUTIERS.has(s.roadType) ? t('ficheEffetType', nomType(s.roadType)) : (analyse.alertes.drapeau || []).includes(s.id) ? t('ficheEffetIncertain') : nonBitume(s.surface) ? t('ficheEffetNb') : t('ficheEffetAucun'))}</p>`;
            // Le tronçon continu non bitumé, puis en mauvais état, autour du segment : ce que le routage et l'appli regardent.
            const trNb = nonBitume(s.surface) ? troncon(s, o => nonBitume(o.surface)) : null;
            const trP = s.cond === 2 ? troncon(s, o => o.cond === 2) : null;
            tronconMontre = { nb: trNb ? trNb.ids : null, p: trP ? trP.ids : null };
            // « ≥ » quand le fil finit hors de la vue ou atteint la borne : la longueur est peut-être un minimum.
            const ligneTr = (tr, cle, cible, tip, quoi) => tr ? `<div class="wrs-fi-tr"><p>${esc(t(cle, (tr.borne || tr.ouvert ? '≥ ' : '') + fmtKm(tr.m), tr.ids.length) + (tr.embr ? t('trEmbr') : ''))}</p>` +
                (tr.ids.length > 1 ? `<button type="button" class="wrs-btn-sec" data-wrs="troncon" data-tr="${cible}" title="${esc(t(tip))}"${quoi ? ` aria-label="${esc(t('btnTroncon') + ' – ' + quoi)}"` : ''}>${esc(t('btnTroncon'))}</button>` : '') + '</div>' : '';
            // Non bitumé ET mauvais sur le même fil : une seule ligne.
            const memes = trNb && trP && trNb.ids.length === trP.ids.length && (() => { const v = new Set(trNb.ids); return trP.ids.every(id => v.has(id)); })();
            corps += memes ? ligneTr(trNb, 'ficheTrNbP', 'nb', 'tipTronconNb', '')
                : ligneTr(trNb, 'ficheTrNb', 'nb', 'tipTronconNb', trP ? nomSurface(8) : '') + ligneTr(trP, 'ficheTrP', 'p', 'tipTronconP', trNb ? nomEtat(2) : '');
        } else if (ids.length > 1) {
            const rep = {};
            for (const s of lus) { const k = nomSurface(s.surface) + (s.cond === 2 ? ' · ' + nomEtat(2) : ''); rep[k] = (rep[k] || 0) + 1; }
            const nl = ids.length - lus.length;
            if (nl) rep[t('lblNonLus')] = nl;
            corps = `<p class="wrs-fi-multi">${esc(t('ficheMulti', ids.length))}</p><ul class="wrs-fi-rep">` +
                Object.entries(rep).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<li><bdi>${esc(k)}</bdi><b>${n}</b></li>`).join('') + '</ul>';
        }
        let alerte = '';
        const nomCtl = k => t(NOM_CTL[k], seuil(regles().court));
        if (lus.length === 1) {
            const motifs = motifsDe(lus[0].id);
            if (motifs.length) alerte = `<div class="wrs-fi-alerte">${motifs.map(k => esc(nomCtl(k))).join('<br>')}</div>`;
        } else if (lus.length > 1) {
            // Sélection multiple (le tronçon, par exemple) : combien sont signalés, et pour quoi.
            const signales = new Set(), ks = new Set(), selS = new Set(ids);
            for (const k of CONTROLES.filter(actif)) for (const id of analyse.alertes[k] || []) if (selS.has(id)) { signales.add(id); ks.add(k); }
            if (signales.size) alerte = `<div class="wrs-fi-alerte">${esc(t('ficheMultiAlerte', signales.size, CONTROLES.filter(k => ks.has(k)).map(nomCtl).join(' · ')))}</div>`;
        }
        let pied = '';
        if (parcours) {
            const n = parcours.ids.length;
            const tip = parcours.ctl === 'prec' ? t('tipNp') : parcours.ctl ? t('tipSuivantCtl', nomCtl(parcours.ctl)) : t('tipSuivant');
            const avis = [parcours.sautes ? t('avisSautes', parcours.sautes) : '', parcours.boucle ? t('ficheBoucle') : ''].filter(Boolean).join(' ');
            pied = (avis ? `<p class="wrs-fi-boucle" role="status">${esc(avis)}</p>` : '') +
                `<div class="wrs-fi-pied"><span>${esc(t(parcours.ctl === 'prec' ? 'ficheNp' : 'ficheCtl', parcours.i + 1, n))}</span><button type="button" class="wrs-btn" data-wrs="suivant" title="${esc(tip)}">${esc(t('ficheSuivant'))} ›</button></div>`;
        } else if (avisFin) {
            avisFin = false;
            pied = `<p class="wrs-fi-boucle" role="status">${esc(t('avisFin'))}</p>`;
        }
        const html = `<div class="wrs-fi-titre"><span class="wrs-fi-ico">${icone(14)}</span>${esc(t('ficheTitre'))}<button type="button" class="wrs-fi-x" data-wrs="fermer" aria-label="${esc(t('ficheFermer'))}" title="${esc(t('ficheFermer'))}">×</button></div>${alerte}${corps}${pied}`;
        const cachee = !corps && !alerte;
        // Même contenu : on ne touche à rien (pas de mise en page forcée, et un clic en cours n'est pas perdu).
        // La place, elle, se recalcule : la fenêtre ou le panneau de Studio ont pu bouger sans que la fiche change.
        if (f._wrs === html && f.hidden === cachee) { refocus = false; if (!cachee) placerFiche(f); return; }
        f._wrs = html;
        f.innerHTML = html;
        f.hidden = cachee;
        if (!cachee) placerFiche(f);
        if (refocus) { refocus = false; const b = f.querySelector('[data-wrs="suivant"]') || f.querySelector('[data-wrs="fermer"]'); if (b && !f.hidden) b.focus(); }
        // Le parcours s'annonce (région discrète, hors de la fiche réécrite et hors de la barre latérale).
        if (parcours && !cachee) annoncer(t(parcours.ctl === 'prec' ? 'ficheNp' : 'ficheCtl', parcours.i + 1, parcours.ids.length));
    }

    // =====================================================================
    //  CSV
    // =====================================================================
    // Tabulations : un collage dans Excel, Sheets ou LibreOffice range chaque valeur dans sa colonne. Longueurs en
    // MÈTRES ENTIERS : aucun séparateur décimal ni de milliers, donc aucune lecture fausse selon la langue du tableur.
    function tableau() {
        const st = analyse.stats;
        if (!st || !st.n) return '';
        const cel = v => String(v).replace(/[\t\r\n]+/g, ' ').replace(/^[=+\-@]/, "'$&");
        const l = [['surface_code', 'surface', 'condition_code', 'condition', 'segments', 'm'].join('\t')];
        for (const c of Object.values(st.combi).sort((a, b) => a.surface - b.surface || (a.cond || 0) - (b.cond || 0)))
            l.push([c.surface, nomSurface(c.surface), c.cond || '', c.cond ? nomEtat(c.cond) : '', c.n, Math.round(c.m)].map(cel).join('\t'));
        if (st.nonLus && st.nonLus.n) l.push(['', t('lblNonLus'), '', '', st.nonLus.n, Math.round(st.nonLus.m)].map(cel).join('\t'));
        if (st.nonRoutiers && st.nonRoutiers.n) l.push(['', t('lblNonRoutiers'), '', '', st.nonRoutiers.n, Math.round(st.nonRoutiers.m)].map(cel).join('\t'));
        return l.join('\n');
    }
    async function copierCsv() {
        const txt = tableau();
        const m = document.getElementById('wrs-csv-msg');
        const dire = x => { if (m) { m.textContent = x; setTimeout(() => { m.textContent = ''; }, 3000); } };
        if (!txt) { dire(t('csvVide')); return; }
        let ok = false;
        try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) {
            try {
                const ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;left:-9999px';
                document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove();
            } catch (e2) { ok = false; }
        }
        dire(ok ? t('csvOk') : t('csvKo'));
    }

    // =====================================================================
    //  Nouvelle version publiée — même mécanique que nos autres scripts
    // =====================================================================
    const gmScript = () => (typeof GM_info !== 'undefined' && GM_info.script) || {};
    const URL_MAJ = gmScript().updateURL || '';
    const URL_INSTALLER = gmScript().downloadURL || URL_GH;
    const VER_RE = /^\d+(\.\d+)*$/;
    const MAJ_KEY = 'wrs.maj.v1', MAJ_DELAI = 864e5;
    let majEnLigne = null;
    const majCmp = (a, b) => {
        const pa = String(a).split('.'), pb = String(b).split('.');
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
            const x = Number(pa[i]) || 0, y = Number(pb[i]) || 0;
            if (x !== y) return x < y ? -1 : 1;
        }
        return 0;
    };
    function majRendre() {
        const e = document.getElementById('wrs-sb-maj');
        if (e) { e.hidden = !majEnLigne; if (majEnLigne) e.querySelector('span').textContent = t('majBtn', majEnLigne); }
    }
    function verifierMaj() {
        if (!URL_MAJ || !VER_RE.test(VERSION) || typeof GM_xmlhttpRequest !== 'function') return;
        let memo = null;
        try { memo = JSON.parse(localStorage.getItem(MAJ_KEY) || 'null'); } catch (e) { }
        if (memo && Date.now() - memo.t < MAJ_DELAI) {
            if (memo.v && VER_RE.test(memo.v) && majCmp(VERSION, memo.v) < 0) { majEnLigne = memo.v; majRendre(); }
            return;
        }
        const retenir = v => { try { localStorage.setItem(MAJ_KEY, JSON.stringify({ t: Date.now(), v })); } catch (e) { } };
        GM_xmlhttpRequest({
            method: 'GET', url: URL_MAJ, timeout: 10000, nocache: true,
            onload: r => {
                if (r.status < 200 || r.status >= 300) { retenir(null); return; }
                const m = (r.responseText || '').match(/^\/\/\s*@version\s+(\S+)/m);
                retenir(m && VER_RE.test(m[1]) ? m[1] : null);
                if (!m || !VER_RE.test(m[1]) || majCmp(VERSION, m[1]) >= 0) return;
                majEnLigne = m[1];
                majRendre();
            },
            onerror: () => { }, ontimeout: () => { },
        });
    }

    // =====================================================================
    //  Onglet Scripts
    // =====================================================================
    const MODES = [['rev', 'modeRev', 'tipModeRev'], ['etat', 'modeEtat', 'tipModeEtat'], ['deux', 'modeDeux', 'tipModeDeux'], ['inhab', 'modeInhab', 'tipModeInhab']];
    // 0.04 : le guide du staff (photos de référence) et ses consignes, juste après le mode d'emploi.
    const AIDE = [{ id: 'comment', t: 'hCommentT' }, { id: 'guide', t: 'hGuideT' }, { id: 'consignes', t: 'hConsignesT' }, { id: 'couleurs', t: 'hCouleursT' }, { id: 'controles', t: 'hCtlT' }, { id: 'fiche', t: 'hFicheT' }, { id: 'regles', t: 'hReglesT' }, { id: 'limites', t: 'hLimitesT' }];
    // La légende suit le classement du staff (419937 #7) : le générique en tête de sa famille, puis du meilleur au pire.
    const ORDRE_LEG = [Object.keys(SURFACES).map(Number).filter(s => !nonBitume(s)), Object.keys(SURFACES).map(Number).filter(nonBitume)];
    const RANG = {}; GUIDE.forEach(([s], i) => { RANG[s] = i + 1; });
    // N'écrire dans le DOM que ce qui a changé : l'onglet est rendu à chaque déplacement de carte, et reconstruire des
    // tableaux identiques coûtait un recalcul de mise en page à chaque fois (et faisait perdre le survol en cours).
    const poser = (el, html) => { if (el && el._wrs !== html) { el._wrs = html; el.innerHTML = html; } };
    let panneau = null;

    const construireOnglet = () => `
<div id="wrs-sidebar" dir="${_lang === 'he' ? 'rtl' : 'ltr'}">
    <h2><span class="wrs-sb-ico">${icone(18)}</span>${SCRIPT_NAME} <span class="wrs-sb-ver">v${esc(VERSION)}</span></h2>
    <p class="wrs-sb-maj" id="wrs-sb-maj" hidden><span></span> <a href="#" id="wrs-maj">${t('majInstall')}</a></p>
    <p class="wrs-sb-hint">${t('sbHint')}</p>
    <p class="wrs-sb-sommeil" id="wrs-sommeil" role="status" hidden></p>
    <div class="wrs-sb-sec" role="heading" aria-level="3"><span aria-hidden="true">&#x1F3A8;</span> ${t('secCalque')}</div>
    <div class="wrs-toggle-row" title="${esc(t('tipCalque'))}">
        <label class="wrs-toggle-lbl" for="wrs-opt-calque">${t('lblCalque')}</label>
        <label class="wrs-toggle"><input type="checkbox" id="wrs-opt-calque" ${opts.calque ? 'checked' : ''}><span class="wrs-toggle-slider"></span></label>
    </div>
    <div class="wrs-modes" role="radiogroup" aria-label="${esc(t('secCalque'))}">
        ${MODES.map(([m, k, tip]) => `<button type="button" class="wrs-mode${opts.mode === m ? ' on' : ''}" data-mode="${m}" role="radio" aria-checked="${opts.mode === m}" tabindex="${opts.mode === m ? 0 : -1}" title="${esc(t(tip))}">${t(k)}</button>`).join('')}
    </div>
    <p class="wrs-sb-hint wrs-sb-petit">${tH('modeHint')}</p>
    <p class="wrs-sb-hint wrs-sb-masq" id="wrs-masq" hidden><span></span> &#xB7; <button type="button" class="wrs-lien" data-legtout="1">${t('legToutAfficher')}</button></p>
    <div class="wrs-toggle-row" title="${esc(t('tipFiche'))}">
        <label class="wrs-toggle-lbl" for="wrs-opt-fiche">${t('lblFiche')}</label>
        <label class="wrs-toggle"><input type="checkbox" id="wrs-opt-fiche" ${opts.fiche ? 'checked' : ''}><span class="wrs-toggle-slider"></span></label>
    </div>
    <div class="wrs-sb-sec" role="heading" aria-level="3"><span aria-hidden="true">&#x1F4C8;</span> ${t('secPrec')}</div>
    <div id="wrs-prec"></div>
    <div class="wrs-sb-action"><button type="button" class="wrs-btn-sec" id="wrs-np">${t('btnNp')}</button></div>
    <div class="wrs-sb-sec" role="heading" aria-level="3"><span aria-hidden="true">&#x1F4CA;</span> ${t('secZone')}</div>
    <div class="wrs-leg-outils"><span class="wrs-sb-hint">${t('legHint')}</span><span><button type="button" class="wrs-lien" data-legtout="1" title="${esc(t('tipTout'))}">${t('legTout')}</button> &#xB7; <button type="button" class="wrs-lien" data-legtout="0" title="${esc(t('tipRien'))}">${t('legRien')}</button></span></div>
    <div id="wrs-zone"></div>
    <div class="wrs-sb-action"><button type="button" class="wrs-btn-sec" id="wrs-csv" title="${esc(t('tipCsv'))}">${t('btnCsv')}</button><span class="wrs-sb-etat" id="wrs-csv-msg" role="status"></span></div>
    <div class="wrs-sb-sec" role="heading" aria-level="3"><span aria-hidden="true">&#x1F50E;</span> ${t('secCtl')}</div>
    <div id="wrs-ctl"></div>
    <div class="wrs-sb-action"><button type="button" class="wrs-btn" id="wrs-suivant">${t('btnSuivant')}</button><span class="wrs-sb-etat" id="wrs-suiv-msg" role="status"></span></div>
    <div class="wrs-sb-sec" role="heading" aria-level="3"><span aria-hidden="true">&#x2699;&#xFE0F;</span> ${t('secReglages')}</div>
    <div class="wrs-toggle-row" title="${esc(t('tipUnite'))}">
        <span class="wrs-toggle-lbl" id="wrs-unite-lbl">${t('lblUnite')}</span>
        <span class="wrs-modes wrs-modes-2" role="radiogroup" aria-labelledby="wrs-unite-lbl">${[['km', 'uniteLong'], ['seg', 'uniteSeg']].map(([u, k]) => `<button type="button" class="wrs-mode${opts.unite === u ? ' on' : ''}" data-unite="${u}" role="radio" aria-checked="${opts.unite === u}" tabindex="${opts.unite === u ? 0 : -1}">${t(k)}</button>`).join('')}</span>
    </div>
    <div class="wrs-toggle-row" title="${esc(t('tipMotifs'))}">
        <label class="wrs-toggle-lbl" for="wrs-opt-motifs">${t('lblMotifs')}</label>
        <label class="wrs-toggle"><input type="checkbox" id="wrs-opt-motifs" ${opts.motifs ? 'checked' : ''}><span class="wrs-toggle-slider"></span></label>
    </div>
    <div class="wrs-sb-sec" role="heading" aria-level="3"><span aria-hidden="true">&#x2753;</span> ${t('secAide')}</div>
    ${AIDE.map((s, i) => `
    <div class="wrs-help-section">
        <button type="button" class="wrs-help-hdr${i ? '' : ' on'}" data-aide="${s.id}" aria-expanded="${!i}">${t(s.t)} <span aria-hidden="true">${i ? '&#x25B6;' : '&#x25BC;'}</span></button>
        <div class="wrs-help-body" data-corps="${s.id}"${i ? ' hidden' : ''}></div>
    </div>`).join('')}
    <div class="wrs-sb-links"><span aria-hidden="true">&#x1F4AC;</span> <a href="${URL_DISCUSS}" target="_blank" rel="noopener">${t('lnkDiscuss')}</a> &nbsp;&#xB7;&nbsp; <span aria-hidden="true">&#x1F517;</span> <a href="${URL_GF}" target="_blank" rel="noopener">GreasyFork</a> &nbsp;&#xB7;&nbsp; <a href="${URL_GH}" target="_blank" rel="noopener">GitHub</a></div>
    <p class="wrs-sb-foot">&#x1F512; ${t('foot')}</p>
</div>`;

    // Sous 1 km, en mètres : « 0,0 km » laissait croire à un revêtement absent.
    const PIEDS = 3.28084, MILLE = 1609.344;
    const formateurs = new Map();
    const fmtNb = (v, dec) => {
        const k = _lang + '|' + dec;
        let f = formateurs.get(k);
        if (!f) { try { f = new Intl.NumberFormat(_lang, { minimumFractionDigits: dec, maximumFractionDigits: dec }); } catch (e) { f = new Intl.NumberFormat('en', { minimumFractionDigits: dec, maximumFractionDigits: dec }); } formateurs.set(k, f); }
        return f.format(v);
    };
    // Nombre et unité ne se séparent pas en fin de ligne ; l'hébreu écrit ses unités (מ׳, ק״מ).
    const UNITES_HE = { m: 'מ׳', km: 'ק״מ' };
    const avecUnite = (n, u) => n + '\u00A0' + (_lang === 'he' && UNITES_HE[u] || u);
    const fmtPct = v => {
        const k = _lang + '|%';
        let f = formateurs.get(k);
        if (!f) { try { f = new Intl.NumberFormat(_lang, { style: 'percent', maximumFractionDigits: 0 }); } catch (e) { f = new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 0 }); } formateurs.set(k, f); }
        return f.format(v / 100);
    };
    const fmtKm = m => {
        if (imperial()) return m * PIEDS < 1000 ? avecUnite(fmtNb(Math.round(m * PIEDS), 0), 'ft') : avecUnite(fmtNb(m / MILLE, 1), 'mi');
        return m < 1000 ? avecUnite(fmtNb(Math.round(m), 0), 'm') : avecUnite(fmtNb(m / 1000, 1), 'km');
    };

    function rendreOnglet() {
        if (!panneau) return;
        const t0 = pw.performance.now();
        rendreOngletSansMesure();
        mesurer('wrs-onglet', t0);
    }
    // Des valeurs masquées (retenues d'une session à l'autre) se voient aussi hors de la légende.
    function temoinMasques() {
        const n = opts.masques.length, p = panneau && panneau.querySelector('#wrs-masq');
        if (p) { p.hidden = !n; if (n) p.firstElementChild.textContent = t('legMasquees', n); }
        const b = document.getElementById('wrs-fab-btn');
        if (b) { const tip = SCRIPT_NAME + ' — ' + t('tipCalque') + (n ? ' (' + t('legMasquees', n) + ')' : ''); if (b.title !== tip) { b.title = tip; b.setAttribute('aria-label', tip); } }
    }
    function rendreOngletSansMesure() {
        temoinMasques();
        const som = panneau.querySelector('#wrs-sommeil');
        const etat = analyse.etat;
        const avis = etat === 'ok' ? [adaptateur.partiel ? t('avisPartiel') : '', zRepli ? t('avisZ') : ''].filter(Boolean).join(' ') : '';
        som.hidden = (etat === 'ok' || etat === 'inconnu') && !avis;
        const txtSom = etat === 'absent' ? t('sommeilAbsent') : etat === 'illisible' ? t(adaptateur.sansW ? 'sommeilSansW' : 'sommeilIllisible') : etat === 'attente' ? t('sommeilAttente') : avis;
        if (som.textContent !== txtSom) som.textContent = txtSom;
        const zone = panneau.querySelector('#wrs-zone'), ctl = panneau.querySelector('#wrs-ctl');
        const st = analyse.stats;
        if (etat !== 'ok' || !st || !(st.n || (st.nonRoutiers && st.nonRoutiers.n))) {
            // Rien de chargé (ouverture dézoomée) : le conseil de zoomer, pas un « — » qui fait croire à une panne.
            poser(zone, `<p class="wrs-sb-hint">${esc(etat === 'inconnu' && !dejaAnalyse ? t('zoneLecture') : etat === 'ok' || etat === 'inconnu' ? t('zoneVide') : '—')}</p>`);
        } else {
            // Chaque ligne dessinée sur la carte porte son œil : clic = masquer, double-clic = isoler.
            // Un œil sans effet dans le mode choisi (revêtements en mode État, « Mauvais » en mode Revêtement) le dit,
            // au lieu de basculer sans rien changer sur la carte (audit du 15/12/2026).
            const oeil = (cle, nom) => {
                const cache = opts.masques.includes(cle), nul = !effetLeg(cle);
                return `<button type="button" class="wrs-oeil${cache ? ' off' : ''}${nul ? ' nul' : ''}" data-leg="${cle}" aria-pressed="${!cache}"${nul ? ' aria-disabled="true"' : ''} aria-label="${nom}" title="${esc(nul ? t('legNul') : t('tipLeg'))}">${cache ? '&#x2298;' : '&#x1F441;'}</button>`;
            };
            const ligne = (puce, nom, v, cle) => `<tr class="${v.n ? '' : 'wrs-zero'}${cle && opts.masques.includes(cle) ? ' wrs-masque' : ''}${cle && effetLeg(cle) ? ' wrs-clic' : ''}"${cle ? ` data-legligne="${cle}"` : ''}><td class="wrs-o">${cle ? oeil(cle, nom.replace(/<[^>]*>/g, '')) : ''}</td><td>${puce}<bdi>${nom}</bdi></td><td class="wrs-n">${fmtNb(v.n, 0)}</td><td class="wrs-km">${v.n ? fmtKm(v.m) : '—'}</td></tr>`;
            const fam = txt => `<tr class="wrs-fam"><td colspan="4">${esc(txt)}</td></tr>`;
            const puce = s => `<span class="wrs-puce" style="background:${fondPuce(s)}"></span>`;
            const nomLeg = s => esc(nomSurface(s)) + (s === 1 || s === 8 ? ` <i class="wrs-gen">(${esc(t('generique'))})</i>` : '');
            let h = '<table class="wrs-leg">';
            [t('famPaved'), t('famUnpaved')].forEach((f, i) => { h += fam(f); for (const s of ORDRE_LEG[i]) h += ligne(puce(s), nomLeg(s), st.surf[s], String(s)); });
            h += fam(t('famEtat')) + ligne('<span class="wrs-puce wrs-puce-bon"></span>', esc(nomEtat(1)), st.cond[1]) + ligne('<span class="wrs-puce wrs-puce-mauvais"></span>', esc(nomEtat(2)), st.cond[2], 'p');
            // Ce que le script n'a pas pu classer : dit, pour que les sommes restent justes à l'œil.
            if (st.sansEtat.n) h += ligne('<span class="wrs-puce"></span>', esc(t('lblSansEtat')), st.sansEtat);
            if (st.nonRoutiers && st.nonRoutiers.n) h += fam('') + ligne('<span class="wrs-puce"></span>', esc(t('lblNonRoutiers')), st.nonRoutiers);
            if (st.nonLus && st.nonLus.n) h += fam('') + ligne('<span class="wrs-puce"></span>', esc(t('lblNonLus')), st.nonLus);
            poser(zone, h + '</table>');
        }
        rendrePrecision();
        const r0 = regles();
        if (etat !== 'ok') { poser(ctl, ''); }
        else {
            const r = regles();
            poser(ctl, '<div class="wrs-ctl">' + CONTROLES.map(k => {
                const on = actif(k), n = on ? (analyse.alertes[k] || []).length : 0;
                // aria-disabled et non disabled : un bouton désactivé n'affiche pas son infobulle, qui explique le contrôle.
                const tip = t(TIP_CTL[k], seuil(r.court)) + (!actifPays(k) ? ' — ' + t('ctlPays') : n ? ' — ' + t('ctlTip') : '');
                const nom = esc(t(NOM_CTL[k], seuil(r.court)));
                // La case à cocher est À CÔTÉ du bouton (jamais dedans : deux commandes imbriquées).
                return `<div class="wrs-ctl-r${on ? '' : ' wrs-off'}"><label class="wrs-ctl-c" title="${esc(t(actifPays(k) ? 'tipCtlBasc' : 'ctlPays'))}"><input type="checkbox" data-on="${k}" aria-label="${nom}" ${actif(k) ? 'checked' : ''}${actifPays(k) ? '' : ' disabled'}></label>` +
                    `<button type="button" class="wrs-ctl-l ${!on ? 'wrs-eteint' : n ? 'wrs-alerte' : 'wrs-ok'}" data-ctl="${k}" data-n="${n}" aria-disabled="${!n}" title="${esc(tip)}"><span>${nom}</span><b>${on ? n : esc(t('ctlOff'))}</b></button></div>`;
            }).join('') + '</div>');
        }
        const tot = etat === 'ok' ? idsDe(null).length : 0;
        const b = panneau.querySelector('#wrs-suivant');
        // aria-disabled et non disabled : un bouton désactivé n'affiche pas son infobulle, qui dit POURQUOI.
        b.setAttribute('aria-disabled', String(!tot));
        // Un seul bouton plein, et seulement quand il mène quelque part (décision de l'auteur, 15/12/2026).
        b.classList.toggle('wrs-btn', !!tot); b.classList.toggle('wrs-btn-sec', !tot);
        b.title = tot ? t('tipSuivant') : etat === 'ok' ? t('ctlAucun') : som.textContent || t('zoneVide');
        const csvB = panneau.querySelector('#wrs-csv');
        if (csvB) csvB.disabled = !(etat === 'ok' && st && st.n);
        const corpsRegles = panneau.querySelector('[data-corps="regles"]');
        if (corpsRegles) {
            const noms = l => l.map(nomType).join(', ') || '—';
            const source = reglesPropres() ? t('reglesPropres') : reglesEtat === 'futur' ? t('reglesFutur') : reglesEtat === 'echec' ? t('reglesInjoignable') : t('reglesDefaut');
            poser(corpsRegles, t('hReglesB', esc(paysCourant ? paysCourant.name : '—')) + '<p>' + esc(source) + '</p><p>' +
                esc(t('reglesValeurs', noms(r0.rapide), noms(r0.mauvaisRapide), noms(r0.terre), seuil(r0.court))) + '</p>');
        }
        const corpsCtl = panneau.querySelector('[data-corps="controles"]');
        // Le nom au-dessus de son explication : en deux colonnes, les noms longs (allemand) écrasaient l'explication (vu le 13/12/2026).
        if (corpsCtl) poser(corpsCtl, CONTROLES.map(k => `<div class="wrs-help-ctl"><b>${esc(t(NOM_CTL[k], seuil(r0.court)))}</b><p>${esc(t(TIP_CTL[k], seuil(r0.court)))}</p></div>`).join(''));
        // Les consignes du staff, et la définition locale de Bon / Mauvais si le pays en a écrit une (regles.json).
        const corpsCons = panneau.querySelector('[data-corps="consignes"]');
        if (corpsCons) {
            const d = r0.etat ? r0.etat[_lang] || r0.etat[_lang.slice(0, 2)] || r0.etat.en : '';
            poser(corpsCons, tH('hConsignesB') + (d ? `<p class="wrs-cons-pays"><b>${esc(t('consPays', paysCourant ? paysCourant.name : '—'))}</b> ${esc(d)}</p>` : ''));
        }
    }

    // Précision de la zone : la part des voies routières dont le revêtement est précisé (en longueur ou en segments).
    function rendrePrecision() {
        const el = panneau.querySelector('#wrs-prec'), b = panneau.querySelector('#wrs-np');
        const st = analyse.stats, p = analyse.etat === 'ok' && st ? st.prec : null;
        const u = opts.unite === 'seg' ? 'n' : 'm';
        const tot = p ? p.gen[u] + p.pb[u] + p.pnb[u] : 0;
        const nNp = analyse.etat === 'ok' ? (analyse.nonPrecis || []).length : 0;
        b.setAttribute('aria-disabled', String(!nNp));
        const e = analyse.etat;
        const repos = e === 'inconnu' ? t(dejaAnalyse ? 'zoneVide' : 'zoneLecture') : e === 'absent' ? t('sommeilAbsent') : e === 'illisible' ? t('sommeilIllisible') : e === 'attente' ? t('sommeilAttente') : p ? t('precVide') : t('zoneVide');
        b.title = nNp ? t('tipNp') : tot ? t('precAucun') : repos;
        if (!tot) { poser(el, `<p class="wrs-sb-hint">${esc(p ? t('precVide') : e === 'inconnu' && !dejaAnalyse ? t('zoneLecture') : e === 'ok' || e === 'inconnu' ? t('zoneVide') : '—')}</p>`); return; }
        const pc = x => x / tot * 100;
        // 99,6 % ne s'arrondit pas à 100 % tant qu'un segment reste à préciser.
        const pct = Math.min(Math.round(pc(p.pb[u] + p.pnb[u])), p.gen[u] > 0 ? 99 : 100);
        // … ni à 0 % dès qu'un revêtement est précisé : l'effort des premiers éditeurs doit se voir.
        const pctTxt = pct === 0 && p.pb[u] + p.pnb[u] > 0 ? '<\u00A0' + fmtPct(1) : fmtPct(pct);
        const val = v => opts.unite === 'seg' ? fmtNb(v.n, 0) : fmtKm(v.m);
        const barre = [['pb', BARRE.pb], ['pnb', BARRE.pnb], ['gen', BARRE.gen]].map(([k, c]) => `<span style="width:${pc(p[k][u]).toFixed(2)}%;background:${c}"></span>`).join('');
        const lg = (k, c, cle) => `<li><span class="wrs-pastille" style="background:${c}"></span>${esc(t(cle))}<b>${val(p[k])}</b></li>`;
        poser(el, `<div class="wrs-prec"><div class="wrs-prec-tete"><b>${esc(pctTxt)}</b><span>${esc(t(opts.unite === 'seg' ? 'precLibSeg' : 'precLibKm'))}</span></div>` +
            `<div class="wrs-prec-barre" role="img" aria-label="${esc(pctTxt)}">${barre}</div><ul class="wrs-prec-lg">${lg('pb', BARRE.pb, 'precPb')}${lg('pnb', BARRE.pnb, 'precPnb')}${lg('gen', BARRE.gen, 'precGen')}</ul>` +
            `<p class="wrs-sb-hint">${esc(t('precHint'))}</p></div>`);
    }

    // Le guide du staff : les 9 photos de référence, construites à la PREMIÈRE ouverture de la section (aucune image
    // demandée au serveur de Waze tant qu'on ne regarde pas).
    function rendreGuide(corps) {
        if (corps._wrs) return;
        poser(corps, tH('hGuideB') + '<div class="wrs-guide">' + GUIDE.map(([s, cle, chemin], i) =>
            `<figure class="wrs-carte"><img src="${PHOTOS + chemin}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"><figcaption><span class="wrs-puce" style="background:${fondPuce(s)}"></span><b><bdi>${esc(nomSurface(s))}</bdi></b><span class="wrs-rang">${i + 1}/${GUIDE.length}</span><p>${esc(t(cle))}</p></figcaption></figure>`).join('') +
            `</div><p class="wrs-sb-hint">${esc(t('guideSource'))}</p>`);
    }

    // Le calque redessiné une seule fois pour une rafale de clics dans la légende (le double-clic en fait trois, sur
    // 150 à 400 ms) : 320 ms d'attente ; la légende, elle, répond tout de suite.
    let minuterieDessin = 0;
    const redessinerBientot = () => { clearTimeout(minuterieDessin); minuterieDessin = setTimeout(() => dessinerCalque().catch(e => log('calque : ' + e.message)), 320); };
    // Un œil agit-il dans le mode choisi ? Revêtements : pas en mode État ; « Mauvais » : pas en mode Revêtement.
    const effetLeg = cle => cle === 'p' ? opts.mode !== 'rev' : opts.mode !== 'etat';
    function masquer(cle, seul) {
        if (!effetLeg(cle)) return;
        const revs = MASQUABLES.filter(k => k !== 'p');
        // Isoler un revêtement ne touche pas aux tirets « Mauvais » ; isoler « Mauvais » retire tous les revêtements.
        if (seul) opts.masques = cle === 'p' ? revs : revs.filter(k => k !== cle).concat(opts.masques.includes('p') ? ['p'] : []);
        else opts.masques = opts.masques.includes(cle) ? opts.masques.filter(k => k !== cle) : opts.masques.concat(cle);
        ecrireOpts(); rendreOnglet(); redessinerBientot();
        const nv = panneau && panneau.querySelector('[data-leg="' + cle + '"]');
        if (nv) nv.focus();
    }

    async function poserOnglet() {
        try {
            const res = await sdk.Sidebar.registerScriptTab();
            res.tabLabel.innerHTML = '<span style="display:inline-flex;vertical-align:middle">' + icone(20) + '</span>';
            res.tabLabel.title = SCRIPT_NAME;
            res.tabLabel.setAttribute('aria-label', SCRIPT_NAME);
            res.tabPane.innerHTML = construireOnglet();
            panneau = res.tabPane;
            annoncer('');   // région live présente AVANT la première annonce (sinon la première se perd)
            panneau.querySelector('[data-corps="comment"]').innerHTML = tH('hCommentB');
            panneau.querySelector('[data-corps="fiche"]').innerHTML = tH('hFicheB') + tH('hTronconB');
            panneau.querySelector('[data-corps="limites"]').innerHTML = tH('hLimitesB');
            // Les couleurs : la phrase, puis chaque revêtement avec sa couleur et le nom que WME lui donne.
            panneau.querySelector('[data-corps="couleurs"]').innerHTML = '<p>' + tH('hCouleursB') + '</p><p>' + tH('hMotifsB') + '</p><table class="wrs-help-table">' +
                Object.keys(SURFACES).map(k => `<tr><td><span class="wrs-puce" style="background:${fondPuce(k)}"></span></td><td><bdi>${esc(nomSurface(+k))}</bdi></td></tr>`).join('') +
                `<tr><td><span class="wrs-puce wrs-puce-mauvais"></span></td><td><bdi>${esc(nomEtat(2))}</bdi></td></tr></table>`;
            majRendre();
            rendreOnglet();
            panneau.querySelector('#wrs-opt-calque').addEventListener('change', ev => basculerCalque(ev.target.checked));
            panneau.addEventListener('change', ev => {
                const c = ev.target.closest('[data-on]');
                if (!c) return;
                const k = c.getAttribute('data-on');
                opts.off = c.checked ? opts.off.filter(x => x !== k) : opts.off.concat(k);
                ecrireOpts();
                parcours = null;
                rendreOnglet();
                rendreFiche();
                // Le rendu remplace la liste : la case basculée au clavier garde le focus.
                const nv = panneau.querySelector('[data-on="' + k + '"]');
                if (nv) nv.focus();
            });
            panneau.querySelector('#wrs-opt-fiche').addEventListener('change', ev => { opts.fiche = ev.target.checked; ecrireOpts(); ficheFermee = false; rendreFiche(); });
            panneau.querySelector('#wrs-opt-motifs').addEventListener('change', ev => { opts.motifs = ev.target.checked; ecrireOpts(); redessinerBientot(); });
            // Double-clic sur un œil : n'afficher que cette valeur (les deux clics qui le précèdent se sont annulés).
            panneau.addEventListener('dblclick', ev => { const o = ev.target.closest('[data-leg], [data-legligne]'); if (o) { ev.preventDefault(); masquer(o.getAttribute('data-leg') || o.getAttribute('data-legligne'), true); } });
            // Groupe de radios : les flèches passent d'un mode à l'autre (et le choisissent), à l'envers en RTL.
            panneau.addEventListener('keydown', ev => {
                const mo = ev.target.closest('[data-mode], [data-unite]');
                if (!mo || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(ev.key)) return;
                ev.preventDefault();
                const sel = mo.hasAttribute('data-mode') ? '[data-mode]' : '[data-unite]';
                const tous = [...panneau.querySelectorAll(sel)], i = tous.indexOf(mo);
                const rtl = getComputedStyle(mo).direction === 'rtl';
                const pas = ev.key === 'ArrowUp' ? -1 : ev.key === 'ArrowDown' ? 1 : ev.key === 'ArrowLeft' ? (rtl ? 1 : -1) : ev.key === 'ArrowRight' ? (rtl ? -1 : 1) : 0;
                const j = ev.key === 'Home' ? 0 : ev.key === 'End' ? tous.length - 1 : (i + pas + tous.length) % tous.length;
                tous[j].focus();
                tous[j].click();
            });
            panneau.addEventListener('click', ev => {
                if (ev.target.closest('#wrs-maj')) { ev.preventDefault(); window.open(URL_INSTALLER, '_blank', 'noopener'); return; }
                const mo = ev.target.closest('[data-mode]');
                if (mo) {
                    opts.mode = mo.getAttribute('data-mode'); ecrireOpts();
                    for (const b of panneau.querySelectorAll('[data-mode]')) { const on = b === mo; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; }
                    rendreOnglet();
                    dessinerCalque().catch(e => log('calque : ' + e.message));
                    return;
                }
                if (ev.target.closest('#wrs-csv')) { copierCsv(); return; }
                const oe = ev.target.closest('[data-leg], [data-legligne]');
                if (oe) { masquer(oe.getAttribute('data-leg') || oe.getAttribute('data-legligne'), ev.shiftKey); return; }
                const lt = ev.target.closest('[data-legtout]');
                if (lt) {
                    opts.masques = lt.getAttribute('data-legtout') === '1' ? [] : MASQUABLES.slice(); ecrireOpts(); rendreOnglet(); redessinerBientot();
                    if (lt.closest('#wrs-masq')) { const tout = panneau.querySelector('.wrs-leg-outils [data-legtout="1"]'); if (tout) tout.focus(); }
                    return;
                }
                const un = ev.target.closest('[data-unite]');
                if (un) {
                    opts.unite = un.getAttribute('data-unite'); ecrireOpts();
                    for (const x of panneau.querySelectorAll('[data-unite]')) { const on = x === un; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; }
                    rendrePrecision();
                    return;
                }
                const np = ev.target.closest('#wrs-np');
                if (np) { if (np.getAttribute('aria-disabled') !== 'true') { ficheFermee = false; parcours = null; demanderFocus(ev.detail === 0); suivant('prec'); } return; }
                const sv = ev.target.closest('#wrs-suivant');
                if (sv) { if (sv.getAttribute('aria-disabled') !== 'true') { ficheFermee = false; demanderFocus(ev.detail === 0); suivant(null); } return; }
                const c = ev.target.closest('[data-ctl]');
                if (c && c.getAttribute('data-n') !== '0') { ficheFermee = false; parcours = null; demanderFocus(ev.detail === 0); suivant(c.getAttribute('data-ctl')); return; }
                const h = ev.target.closest('[data-aide]');
                if (h) {
                    const corps = panneau.querySelector('[data-corps="' + h.getAttribute('data-aide') + '"]');
                    const ouvrir = corps.hidden;
                    if (ouvrir && corps.getAttribute('data-corps') === 'guide') rendreGuide(corps);
                    corps.hidden = !ouvrir;
                    h.classList.toggle('on', ouvrir);
                    h.setAttribute('aria-expanded', String(ouvrir));
                    h.querySelector('span').innerHTML = ouvrir ? '&#x25BC;' : '&#x25B6;';
                }
            });
        } catch (e) { log('onglet : ' + e.message); }
    }

    // =====================================================================
    //  Apparence — jetons et gabarits de la famille (WCT, WJN, WMW)
    // =====================================================================
    // ⚠️ Pas d'accent grave dans ce bloc : il vit dans un template literal.
    const CSS = `
:root {
    --wrs-blue: #2196f3; --wrs-blue-btn: #1976d2; --wrs-blue-dk: #1565c0; --wrs-grey: #9e9e9e;
    --wrs-surface: #ffffff; --wrs-bg: #f5f7f9; --wrs-border: #dde3ea;
    --wrs-text: #2d3748; --wrs-text2: #566372;
    --wrs-radius: 8px; --wrs-shadow: 0 4px 16px rgba(0,0,0,.18), 0 1px 4px rgba(0,0,0,.12);
}
[hidden][id^="wrs-"], #wrs-sidebar [hidden] { display: none !important; }
#wrs-sidebar { padding: 10px 12px; font-family: 'Rubik','Open Sans',sans-serif; font-size: 12px; color: var(--wrs-text); }
#wrs-fab-wrap { width: 40px; height: 40px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.3);
    display: flex; align-items: center; justify-content: center; cursor: pointer; user-select: none; transition: box-shadow .15s; }
#wrs-fab-wrap:hover { box-shadow: 0 3px 10px rgba(0,0,0,.4); }
#wrs-fab-btn { background: none; border: none; padding: 0; margin: 0; cursor: inherit; display: flex; align-items: center;
    justify-content: center; width: 100%; height: 100%; border-radius: 50%; }
#wrs-fab-btn.actif { background: #e3f2fd; box-shadow: inset 0 0 0 2px var(--wrs-blue-dk); }
#wrs-fab-btn:focus-visible { outline: 2px solid var(--wrs-blue); outline-offset: 2px; }
#wrs-sidebar h2 { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; color: var(--wrs-blue-btn); margin: 0 0 8px; }
#wrs-sidebar h2 .wrs-sb-ico { display: inline-flex; }
#wrs-sidebar h2 .wrs-sb-ver { font-size: 11px; font-weight: 400; color: var(--wrs-text2); }
.wrs-sb-hint { font-size: 11px; color: var(--wrs-text2); line-height: 1.6; margin: 0; }
.wrs-sb-petit { margin-top: 4px; }
.wrs-vh { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.wrs-sb-sec { font-size: 11px; font-weight: 700; color: var(--wrs-blue-btn); text-transform: uppercase; letter-spacing: .05em; margin: 14px 0 6px; }
.wrs-sb-sommeil { margin: 8px 0 0; padding: 6px 8px; border-radius: 8px; background: #fff8e1; color: #6d4c00; font-size: 11px; line-height: 1.5; }
.wrs-toggle-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 8px 0 6px; }
.wrs-toggle-lbl { font-size: 12px; font-weight: 600; cursor: pointer; }
.wrs-toggle { position: relative; width: 36px; height: 20px; flex-shrink: 0; }
.wrs-toggle input { opacity: 0; width: 0; height: 0; }
.wrs-toggle-slider { position: absolute; cursor: pointer; inset: 0; background: #8a94a0; border-radius: 50px; transition: background .2s; }
.wrs-toggle-slider:before { content: ''; position: absolute; width: 14px; height: 14px; inset-inline-start: 3px; bottom: 3px; background: #fff; border-radius: 50%; transition: transform .2s; }
.wrs-toggle input:checked + .wrs-toggle-slider { background: var(--wrs-blue); }
.wrs-toggle input:focus-visible + .wrs-toggle-slider { outline: 2px solid var(--wrs-blue-dk); outline-offset: 2px; }
.wrs-toggle input:checked + .wrs-toggle-slider:before { transform: translateX(16px); }
#wrs-sidebar[dir="rtl"] .wrs-toggle input:checked + .wrs-toggle-slider:before { transform: translateX(-16px); }
.wrs-modes { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
.wrs-mode { height: auto; min-height: 0; margin: 0; padding: 3px 8px; border: 1px solid var(--wrs-border); border-radius: 50px; background: var(--wrs-surface); color: var(--wrs-text); font: 600 11px 'Rubik','Open Sans',sans-serif; cursor: pointer; }
.wrs-mode:hover { background: #eef4fb; }
/* Pilule choisie : fond bleu pâle, texte et bord bleus (charte commune : un seul bouton plein par écran). */
.wrs-mode.on { background: #e3f2fd; border-color: #1565c0; color: #1565c0; }
.wrs-leg { width: 100%; border-collapse: collapse; font-size: 11px; }
.wrs-leg td { padding: 2px 3px; border-bottom: 1px solid #eef1f4; }
.wrs-leg td.wrs-n { text-align: end; font-variant-numeric: tabular-nums; color: var(--wrs-text2); width: 44px; }
.wrs-leg td.wrs-km { text-align: end; font-variant-numeric: tabular-nums; color: var(--wrs-text2); width: 56px; white-space: nowrap; }
.wrs-leg tr.wrs-fam td { font-weight: 700; color: var(--wrs-text2); font-size: 10px; text-transform: uppercase; letter-spacing: .04em; padding-top: 6px; }
.wrs-leg tr.wrs-zero td { color: #6b7580; }
.wrs-puce { display: inline-block; width: 18px; height: 5px; border-radius: 3px; vertical-align: middle; margin-inline-end: 6px; }
/* Liseré blanc comme sur la carte : sans lui, Asphalte et Pavé (couleurs très foncées) disparaissaient en thème sombre (vu sous Studio, 13/12/2026). */
/* Le liseré blanc passe par une variable que le thème sombre ne convertit pas (nom hors de ses rôles) :
   écrit en dur, il devenait gris foncé et Asphalte, Pavé, Terre disparaissaient sur le fond sombre. */
.wrs-puce:not(.wrs-puce-bon):not(.wrs-puce-mauvais) { --wrs-halo: #ffffff; box-shadow: 0 0 0 1.5px var(--wrs-halo); }
.wrs-puce-bon { background: #c8e6c9; box-shadow: inset 0 0 0 1px #81c784; }
.wrs-puce-mauvais { height: 4px; background: repeating-linear-gradient(90deg, #d50000 0 4px, transparent 4px 7px); }
.wrs-ctl { border: 1px solid var(--wrs-border); border-radius: var(--wrs-radius); overflow: hidden; }
.wrs-ctl-l { display: flex; justify-content: space-between; align-items: center; gap: 6px; width: 100%; height: auto; min-height: 0; margin: 0; padding: 4px 8px; border: 0; border-bottom: 1px solid #eef1f4; background: var(--wrs-surface); color: var(--wrs-text); font: 400 11px 'Rubik','Open Sans',sans-serif; text-align: start; cursor: pointer; }
.wrs-ctl-r { display: flex; align-items: stretch; border-bottom: 1px solid #eef1f4; background: var(--wrs-surface); }
.wrs-ctl-r:last-child { border-bottom: 0; }
.wrs-ctl-r .wrs-ctl-l { flex: 1; width: auto; border-bottom: 0; padding-inline-start: 4px; }
.wrs-ctl-c { display: flex; align-items: center; margin: 0; padding-inline-start: 8px; cursor: pointer; }
.wrs-ctl-c input { margin: 0; cursor: pointer; }
.wrs-ctl-c input:disabled { cursor: help; }
.wrs-ctl-r.wrs-off .wrs-ctl-l span { color: var(--wrs-text2); }
.wrs-ctl-l:hover:not([aria-disabled="true"]) { background: #eef4fb; }
.wrs-ctl-l[aria-disabled="true"] { cursor: help; }
.wrs-help-table { width: 100%; border-collapse: collapse; }
.wrs-help-table td { padding: 3px 5px; vertical-align: top; border-bottom: 1px solid var(--wrs-border); }
.wrs-help-table td:first-child { white-space: nowrap; }
.wrs-help-ctl { padding: 5px 0; border-bottom: 1px solid var(--wrs-border); }
.wrs-help-ctl p { margin: 2px 0 0; }
.wrs-ctl-l b { font-variant-numeric: tabular-nums; }
.wrs-ctl-l.wrs-alerte b { color: #c62828; }
.wrs-ctl-l.wrs-ok b { color: #2e7d32; }
.wrs-ctl-l.wrs-eteint b { color: var(--wrs-text2); font-weight: 400; }
.wrs-sb-action { display: flex; align-items: center; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
.wrs-sb-etat { font-size: 11px; color: var(--wrs-text2); }
.wrs-btn, .wrs-btn-sec { height: auto; min-height: 0; margin: 0; border: 0; border-radius: 50px; padding: 3px 10px; font: 600 11px 'Rubik','Open Sans',sans-serif; cursor: pointer; }
.wrs-btn { background: var(--wrs-blue-btn); color: #fff; }
.wrs-btn:hover { background: var(--wrs-blue-dk); }
.wrs-btn[disabled] { opacity: .45; cursor: not-allowed; }
.wrs-btn-sec { background: #dde3ea; color: var(--wrs-text); }
.wrs-btn-sec:hover { background: #cfd8e2; }
.wrs-help-section { border: 1px solid var(--wrs-border); border-radius: var(--wrs-radius); margin-bottom: 4px; overflow: hidden; }
.wrs-help-hdr { display: flex; align-items: center; justify-content: space-between; width: 100%; height: auto; min-height: 0; margin: 0; border: none; font-family: inherit; text-align: start; padding: 5px 9px; font-size: 11px; font-weight: 700; cursor: pointer; background: var(--wrs-bg); color: var(--wrs-text); user-select: none; }
.wrs-help-hdr.on { color: var(--wrs-blue-dk); background: #e3f2fd; }
.wrs-help-hdr:hover { background: #eef4fb; }
.wrs-help-hdr span:dir(rtl) { transform: scaleX(-1); }
.wrs-help-body { padding: 7px 9px; font-size: 11px; line-height: 1.5; color: var(--wrs-text); }
.wrs-help-body p { margin: 0 0 5px; }
.wrs-sb-links { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--wrs-border); font-size: 11px; color: var(--wrs-text2); text-align: center; }
.wrs-sb-links a, .wrs-sb-foot a { color: var(--wrs-blue-dk); }
.wrs-sb-maj { margin: 0 0 8px; padding: 5px 8px; border-radius: 8px; background: #ffebee; color: #c62828; font-size: 11px; font-weight: 600; }
.wrs-sb-maj a { color: #c62828; }
.wrs-sb-foot { margin-top: 8px; font-size: 11px; color: var(--wrs-text2); line-height: 1.6; text-align: center; }
#wrs-sidebar :focus-visible, #${FICHE_ID} :focus-visible { outline: 2px solid var(--wrs-blue); outline-offset: 1px; }
/* Dans un cadre à overflow:hidden (aide, contrôles), l'anneau extérieur était rogné : il passe à l'intérieur. */
#wrs-sidebar :is(.wrs-help-hdr, .wrs-ctl-l):focus-visible { outline: 2px solid var(--wrs-blue-dk); outline-offset: -2px; }
.wrs-ctl-l { min-height: 24px !important; }
#wrs-suivant[aria-disabled="true"] { opacity: .5; cursor: help; }
/* La fiche sur la carte : dans la couche du script (.edit-area-main), sous le panneau « Calques » de WME. */
#${FICHE_ID} { position: absolute; left: 12px; bottom: 72px; width: 250px; pointer-events: auto; background: var(--wrs-surface); color: var(--wrs-text); border: 1px solid var(--wrs-border); border-radius: var(--wrs-radius); box-shadow: var(--wrs-shadow); font: 12px 'Rubik','Open Sans',sans-serif; overflow: hidden; }
#${FICHE_ID}[dir="rtl"] { left: auto; right: 12px; }
.wrs-fi-titre { display: flex; align-items: center; gap: 6px; padding: 5px 6px 5px 10px; font-size: 11px; font-weight: 700; color: var(--wrs-blue-dk); text-transform: uppercase; letter-spacing: .05em; border-bottom: 1px solid var(--wrs-border); }
.wrs-fi-ico { display: inline-flex; }
.wrs-fi-x { margin-inline-start: auto; width: 22px; height: 22px; min-height: 0; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--wrs-text2); font-size: 16px; line-height: 1; cursor: pointer; }
.wrs-fi-x:hover { background: var(--wrs-bg); }
.wrs-fi-dl { margin: 0; padding: 6px 10px; display: grid; grid-template-columns: auto 1fr; gap: 3px 10px; }
.wrs-fi-dl dt { color: var(--wrs-text2); }
.wrs-fi-dl dd { margin: 0; font-weight: 600; }
.wrs-fi-effet { margin: 0; padding: 5px 10px 8px; font-size: 11px; color: var(--wrs-text2); border-top: 1px solid #eef1f4; line-height: 1.45; }
.wrs-fi-multi { margin: 0; padding: 6px 10px 2px; font-weight: 600; }
.wrs-fi-boucle { margin: 0; padding: 4px 10px; font-size: 12px; color: var(--wrs-text2); font-style: italic; }
.wrs-btn-sec:disabled { opacity: .55; cursor: default; }
.wrs-fi-rep { list-style: none; margin: 0; padding: 2px 10px 8px; }
.wrs-fi-rep li { display: flex; justify-content: space-between; gap: 8px; font-size: 11px; }
.wrs-fi-alerte { margin: 6px 8px 0; padding: 5px 8px; border-inline-start: 4px solid #c62828; border-radius: 4px; background: #ffebee; color: #8e0000; font-size: 11px; line-height: 1.45; }
.wrs-fi-tr { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 4px 8px; padding: 4px 10px 6px; border-top: 1px solid #eef1f4; }
.wrs-fi-tr p { margin: 0; font-size: 11px; line-height: 1.4; flex: 1 1 100%; }
.wrs-fi-tr .wrs-btn-sec { flex-shrink: 0; }
.wrs-prec { border: 1px solid var(--wrs-border); border-radius: var(--wrs-radius); padding: 7px 9px; background: var(--wrs-surface); }
.wrs-prec-tete { display: flex; align-items: baseline; gap: 8px; }
.wrs-prec-tete b { font-size: 20px; color: var(--wrs-blue-btn); white-space: nowrap; font-variant-numeric: tabular-nums; }
.wrs-prec-tete span { font-size: 11px; color: var(--wrs-text2); line-height: 1.35; }
.wrs-prec-barre { --wrs-piste: #eef1f4; display: flex; height: 8px; margin: 6px 0; border-radius: 4px; overflow: hidden; background: var(--wrs-piste); }
.wrs-prec-barre span { display: block; height: 100%; }
.wrs-prec-lg { list-style: none; margin: 0 0 5px; padding: 0; }
.wrs-prec-lg li { display: flex; align-items: center; gap: 6px; font-size: 11px; padding: 1px 0; }
.wrs-prec-lg li b { margin-inline-start: auto; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.wrs-pastille { --wrs-halo: #ffffff; width: 10px; height: 10px; border-radius: 2px; flex-shrink: 0; box-shadow: 0 0 0 1px var(--wrs-halo); }
.wrs-leg-outils { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; margin-bottom: 3px; }
.wrs-lien { height: auto; min-height: 0; margin: 0; padding: 0; border: 0; background: none; color: var(--wrs-blue-dk); font: 600 11px 'Rubik','Open Sans',sans-serif; cursor: pointer; }
.wrs-lien:hover { text-decoration: underline; }
.wrs-leg td.wrs-o { width: 20px; padding: 0; }
.wrs-oeil { width: 20px; height: 20px; min-height: 0; margin: 0; padding: 0; border: 0; border-radius: 4px; background: none; font-size: 12px; line-height: 1; cursor: pointer; }
.wrs-oeil:hover { background: #eef4fb; }
.wrs-oeil.off { color: var(--wrs-text2); }
/* Une ligne masquée reste LISIBLE (ses comptes sont des données) : seule la puce s'estompe, le nom est barré. */
.wrs-leg tr.wrs-masque .wrs-puce { opacity: .35; }
.wrs-leg tr.wrs-masque bdi { text-decoration: line-through; }
.wrs-leg tr.wrs-clic { cursor: pointer; }
.wrs-oeil.nul { opacity: .45; cursor: default; }
.wrs-sb-masq { margin-top: 2px; }
.wrs-gen { color: var(--wrs-text2); font-weight: 400; }
.wrs-modes-2 { display: inline-grid; grid-template-columns: auto auto; gap: 4px; }
.wrs-guide { display: grid; grid-template-columns: 1fr; gap: 8px; margin: 6px 0; }
.wrs-carte { margin: 0; border: 1px solid var(--wrs-border); border-radius: var(--wrs-radius); overflow: hidden; background: var(--wrs-surface); }
.wrs-carte img { display: block; width: 100%; height: 120px; object-fit: cover; background: #eef1f4; }
.wrs-carte figcaption { padding: 5px 8px 6px; display: flex; flex-wrap: wrap; align-items: center; gap: 0 4px; }
.wrs-carte figcaption p { flex-basis: 100%; margin: 3px 0 0; font-size: 11px; color: var(--wrs-text2); line-height: 1.4; }
.wrs-rang { margin-inline-start: auto; font-size: 10px; color: var(--wrs-text2); font-variant-numeric: tabular-nums; }
.wrs-help-body ol { margin: 0 0 6px; padding-inline-start: 18px; }
.wrs-help-body li { margin-bottom: 3px; }
.wrs-cons-pays { padding: 5px 7px; border-radius: 6px; background: #e3f2fd; }
#wrs-np[aria-disabled="true"] { opacity: .5; cursor: help; }
.wrs-fi-pied { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; border-top: 1px solid var(--wrs-border); font-size: 11px; color: var(--wrs-text2); }
`;

    // =====================================================================
    //  INIT
    // =====================================================================

    // ─── VERSION MINIMALE ET INTÉGRITÉ ───────────────────────────────────────────────────────────
    // Au démarrage, le script lit version-min.json dans son dépôt GitHub et ne démarre pas si sa version est
    // retirée (plus ancienne que `min`) ou si son code ne correspond pas à la version publiée.
    // Fichier injoignable (dépôt pas encore publié, GitHub en panne) : le script démarre.
    const _VM_URL = 'https://raw.githubusercontent.com/DrSlump34/WME-Road-Surface/master/version-min.json';
    const _VM_MAJ = URL_GF;
    const _vmCmp = (a, b) => {
        const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
        for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d < 0 ? -1 : 1; }
        return 0;
    };
    const _vmJson = () => new Promise(res => {
        setTimeout(() => res(null), 7000);
        try {
            GM_xmlhttpRequest({ method: 'GET', url: _VM_URL + '?t=' + Date.now(), timeout: 6000,
                onload: r => { try { res(r.status === 200 ? JSON.parse(r.responseText) : null); } catch (e) { res(null); } },
                onerror: () => res(null), ontimeout: () => res(null) });
        } catch (e) { res(null); }
    });
    const _vmHx = t => { let x = 0x811c9dc5; for (let i = 0; i < t.length; i++) { x ^= t.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x >>> 0; };
    // WME peut s'ouvrir DÉCONNECTÉ (écran de connexion, fréquent en bêta) : le pseudo n'arrive qu'après la
    // connexion. On l'attend (500 ms pendant 10 s, puis 3 s), puis session Discuss en dernier recours.
    // Leçon de WME MagicWand 3.0.3 (13/12/2026) : abandonner au bout de 10 s posait le bandeau à tort.
    const _vmAuteur = async () => {
        const estAuteur = n => !!n && _vmHx(String(n).toLowerCase()) === 0xc0bef069;
        try {
            const r = await pw.fetch('/discuss/session/current.json', { credentials: 'same-origin' });
            const j = r.ok ? await r.json() : null;
            if (j && j.current_user && j.current_user.username) return estAuteur(j.current_user.username);
        } catch (e) { }
        try {
            const sdkVm = pw.getWmeSdk({ scriptId: 'wme-road-surface-vm', scriptName: String(SCRIPT_NAME) + ' (version)', mode: 'async' });
            for (let i = 0; ; i++) {
                let u = null;
                try { u = await sdkVm.State.getUserInfo(); } catch (e) { u = null; }
                if (u && u.userName) return estAuteur(u.userName);
                await new Promise(r => setTimeout(r, i < 20 ? 500 : 3000));
            }
        } catch (e) { return false; }
    };
    const _vmEmpreinte = async src => {
        const t = String(src).replace(/\r\n/g, '\n').split('\n').filter(l => !/^\/\/ @(downloadURL|updateURL)\b/.test(l)).join('\n');
        const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
        return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
    };
    const _vmVerdict = async () => {
        const src = (() => { try { return _wmeIntegre.toString(); } catch (e) { return ''; } })();
        let h = '';
        if (typeof src === 'string' && src.length) {
            try { h = await _vmEmpreinte(src); console.info('[' + String(SCRIPT_NAME) + ' v' + String(VERSION) + '] empreinte ' + h); } catch (e) { h = ''; }
        }
        try { document.documentElement.setAttribute('data-vm-' + _vmHx(_VM_URL).toString(36), h || 'sans-source'); } catch (e) { }
        const j = await _vmJson();
        if (!j || typeof j !== 'object') return null;
        const v = String(VERSION), num = /^\d+(\.\d+)*$/;
        if (num.test(v) && typeof j.min === 'string' && num.test(j.min) && _vmCmp(v, j.min) < 0) return { motif: 'retiree', min: j.min };
        if (!j.empreintes || typeof j.empreintes !== 'object') return null;
        const attendue = j.empreintes[v];
        if (!attendue) return (await _vmAuteur()) ? null : { motif: 'inconnue' };
        if (typeof src !== 'string' || !src.length) return null;
        if (!h) return null;
        return h === String(attendue).toLowerCase() ? null : { motif: 'modifiee' };
    };
    const _vmBandeau = j => {
        const ident = 'vm-' + _vmHx(_VM_URL).toString(36);
        if (document.getElementById(ident)) return;
        // Le bandeau peut paraître avant que la langue de WME soit lue : langue de l'adresse, sinon du navigateur.
        const mm = location.pathname.match(/^\/([a-z]{2})(-[A-Za-z]{2})?\//) || [];
        const base = (mm[1] || (navigator.language || 'en').slice(0, 2)).toLowerCase();
        const l = base === 'pt' ? ((mm[2] || '').toUpperCase() === '-PT' ? 'pt-PT' : 'pt-BR') : base;
        const n = String(SCRIPT_NAME), v = String(VERSION), m = j.min;
        const T = {
            en: { retiree: `${n} v${v} has been withdrawn: a fixed version is published (v${m} or later). The script will not start until it is updated (Tampermonkey ▸ Check for updates).`,
                  modifiee: `${n} v${v} does not match the published code (modified or damaged copy). The script will not start: reinstall it from its official page.`,
                  inconnue: `${n} v${v} is not a published version. The script will not start: install it from its official page.`,
                  maj: 'Update', page: 'Official page', fermer: 'Close' },
            fr: { retiree: `${n} v${v} est retirée\u00a0: une version corrigée est publiée (v${m} ou plus récente). Le script ne démarre pas tant qu’il n’est pas mis à jour (Tampermonkey ▸ Rechercher des mises à jour).`,
                  modifiee: `${n} v${v} ne correspond pas au code publié (copie modifiée ou abîmée). Le script ne démarre pas\u00a0: réinstallez-le depuis sa page officielle.`,
                  inconnue: `${n} v${v} n’est pas une version publiée. Le script ne démarre pas\u00a0: installez-le depuis sa page officielle.`,
                  maj: 'Mettre à jour', page: 'Page officielle', fermer: 'Fermer' },
            de: { retiree: `${n} v${v} wurde zurückgezogen: eine korrigierte Version ist veröffentlicht (v${m} oder neuer). Das Skript startet erst nach dem Update (Tampermonkey ▸ Nach Updates suchen).`,
                  modifiee: `${n} v${v} entspricht nicht dem veröffentlichten Code (veränderte oder beschädigte Kopie). Das Skript startet nicht: von der offiziellen Seite neu installieren.`,
                  inconnue: `${n} v${v} ist keine veröffentlichte Version. Das Skript startet nicht: von der offiziellen Seite installieren.`,
                  maj: 'Aktualisieren', page: 'Offizielle Seite', fermer: 'Schließen' },
            es: { retiree: `${n} v${v} ha sido retirada: hay una versión corregida publicada (v${m} o posterior). El script no se inicia hasta que se actualice (Tampermonkey ▸ Buscar actualizaciones).`,
                  modifiee: `${n} v${v} no coincide con el código publicado (copia modificada o dañada). El script no se inicia: reinstálelo desde su página oficial.`,
                  inconnue: `${n} v${v} no es una versión publicada. El script no se inicia: instálelo desde su página oficial.`,
                  maj: 'Actualizar', page: 'Página oficial', fermer: 'Cerrar' },
            it: { retiree: `${n} v${v} è stata ritirata: è pubblicata una versione corretta (v${m} o successiva). Lo script non si avvia finché non viene aggiornato (Tampermonkey ▸ Cerca aggiornamenti).`,
                  modifiee: `${n} v${v} non corrisponde al codice pubblicato (copia modificata o danneggiata). Lo script non si avvia: reinstallalo dalla sua pagina ufficiale.`,
                  inconnue: `${n} v${v} non è una versione pubblicata. Lo script non si avvia: installalo dalla sua pagina ufficiale.`,
                  maj: 'Aggiorna', page: 'Pagina ufficiale', fermer: 'Chiudi' },
            'pt-BR': { retiree: `${n} v${v} foi retirada: há uma versão corrigida publicada (v${m} ou mais recente). O script não inicia até ser atualizado (Tampermonkey ▸ Verificar atualizações).`,
                  modifiee: `${n} v${v} não corresponde ao código publicado (cópia modificada ou danificada). O script não inicia: reinstale-o pela página oficial.`,
                  inconnue: `${n} v${v} não é uma versão publicada. O script não inicia: instale-o pela página oficial.`,
                  maj: 'Atualizar', page: 'Página oficial', fermer: 'Fechar' },
            'pt-PT': { retiree: `${n} v${v} foi retirada: há uma versão corrigida publicada (v${m} ou mais recente). O script não arranca enquanto não for atualizado (Tampermonkey ▸ Procurar atualizações).`,
                  modifiee: `${n} v${v} não corresponde ao código publicado (cópia modificada ou danificada). O script não arranca: reinstale-o a partir da página oficial.`,
                  inconnue: `${n} v${v} não é uma versão publicada. O script não arranca: instale-o a partir da página oficial.`,
                  maj: 'Atualizar', page: 'Página oficial', fermer: 'Fechar' },
            he: { retiree: `${n} v${v} הוסרה: פורסמה גרסה מתוקנת (v${m} ומעלה). הסקריפט לא יופעל עד שיעודכן (Tampermonkey ▸ חיפוש עדכונים).`,
                  modifiee: `${n} v${v} אינו תואם לקוד שפורסם (עותק ששונה או נפגם). הסקריפט לא יופעל: התקינו אותו מחדש מהדף הרשמי.`,
                  inconnue: `${n} v${v} אינה גרסה שפורסמה. הסקריפט לא יופעל: התקינו אותו מהדף הרשמי.`,
                  maj: 'עדכון', page: 'הדף הרשמי', fermer: 'סגירה' },
        };
        const L = T[l] || T.en;
        const d = document.createElement('div');
        d.id = ident;
        d.dir = l === 'he' ? 'rtl' : 'ltr';
        d.lang = T[l] ? l : 'en';
        d.setAttribute('role', 'alert');
        d.style.cssText = 'position:fixed;top:56px;left:50%;transform:translateX(-50%);z-index:100000;max-width:560px;padding:10px 14px;' +
            'background:#ffebee;color:#b71c1c;border:1px solid #c62828;border-radius:8px;font:600 12px/1.5 Rubik,Arial,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.25)';
        const p = document.createElement('div'); p.textContent = L[j.motif] || L.inconnue; d.appendChild(p);
        const a = document.createElement('a'); a.href = _VM_MAJ; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = (j.motif === 'retiree' ? L.maj : L.page) + ' ↗';
        a.style.cssText = 'display:inline-block;margin-top:6px;padding:3px 10px;border-radius:50px;background:#c62828;color:#fff;text-decoration:none';
        const x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', L.fermer || 'Close');
        x.style.cssText = 'position:absolute;top:2px;inset-inline-end:6px;border:0;background:none;color:#b71c1c;font-size:16px;cursor:pointer';
        x.onclick = () => d.remove();
        d.appendChild(a); d.appendChild(x);
        (document.body || document.documentElement).appendChild(d);
    };

    // ==WRS-SOMBRE== — thème sombre, méthode de WME BAN Coverage 0.31.06 (remarque de kpouer, 09/12/2026).
    // Quand sombre ? Quand WME l'est : WME Dark Mode (wz-theme="dark" sur <html>) ou WME Studio sombre ou noir
    // (data-wme-studio-theme). Décision de l'auteur, 12/12/2026 : PAS le système — Windows sombre avec un WME clair (Studio
    // désactivé) laissait panneaux et bulles sombres dans une page blanche. Suivi en direct (activer/désactiver Studio).
    // Les conteneurs logés DANS un panneau de WME (aucun ici) gardent leur classe à part (« -wme ») : même règle aujourd'hui.
    // Comment ? Pas de seconde feuille écrite à la main : au démarrage, on relit NOTRE feuille et on en tire la version sombre
    // de chaque couleur, sur nos seuls éléments (id « wrs-… » ou à l'intérieur) : fond clair ⇒ sombre, texte foncé ⇒ clair,
    // même teinte ; les couleurs soutenues restent. Tout en !important : WME Dark Mode impose sa couleur à tous les boutons
    // et titres (!important), et nos règles d'état (survol, interrupteur allumé…) gardent entre elles leur ordre et leur poids.
    const SOMBRE_CLASSE = 'wrs-sombre';
    const SOMBRE_WME = [];   // conteneurs logés dans un panneau de WME : ils suivent le thème de WME
    const themeWmeSombre = () => {
        const h = document.documentElement, st = h.getAttribute('data-wme-studio-theme');
        return h.getAttribute('wz-theme') === 'dark' || st === 'dark' || st === 'black';
    };
    const themeSombre = themeWmeSombre;
    const cssSombre = (sheet) => {
        const P = 'wrs', C = SOMBRE_CLASSE;
        const DANS = SOMBRE_WME.map(i => `#${i}, #${i} *`).join(', ');
        // Deux portées : nos éléments hors panneaux de WME (classe système), nos éléments dans un panneau de WME (classe « -wme »).
        const PORTEES = [[C, `:is([id^="${P}-"],[id^="${P}-"] *)` + (DANS ? `:not(${DANS})` : '')]];
        if (DANS) PORTEES.push([`${C}-wme`, `:is(${DANS})`]);
        const hex = (h) => {
            h = h.slice(1);
            if (h.length <= 4) h = [...h].map(c => c + c).join('');
            return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
        };
        const tsl = ([r, g, b]) => {
            r /= 255; g /= 255; b /= 255;
            const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
            let h = 0, s = 0;
            if (mx !== mn) {
                const d = mx - mn;
                s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
                h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6;
            }
            return [h * 360, s * 100, l * 100];
        };
        const ecrit = (h, s, l, a) => a < 1 ? `hsla(${h.toFixed(0)},${s.toFixed(0)}%,${l.toFixed(0)}%,${+a.toFixed(3)})`
            : `hsl(${h.toFixed(0)},${s.toFixed(0)}%,${l.toFixed(0)}%)`;
        // Rôles : un fond pâle devient sombre (écart entre deux fonds gardé × 0,75, plafond 34 %, saturation tirée de la
        // chroma réelle), un trait pâle un peu moins, un texte foncé devient clair (coloré : 74 %) ; le reste ne bouge pas.
        const chroma = (s, l) => s * (1 - Math.abs(2 * l / 100 - 1));
        const satPour = (Ch, l2, plafond) => Math.min(plafond, Ch / Math.max(1 - Math.abs(2 * l2 / 100 - 1), .01));
        const ROLE = {
            fond: (h, s, l) => {
                if (!(l > 50 && (s < 45 || l > 80))) return [h, s, l];
                const l2 = Math.min(13 + (100 - l) * .75, 34);
                return [h, satPour(1.3 * chroma(s, l), l2, s * .55), l2];
            },
            trait: (h, s, l) => {
                if (!(l > 50 && (s < 45 || l > 70))) return [h, s, l];
                const l2 = 24 + (100 - l) * .35;
                return [h, satPour(1.6 * chroma(s, l), l2, s * .5), l2];
            },
            texte: (h, s, l) => l >= 62 ? [h, s, l] : s >= 40 ? [h, Math.min(s, 80), 74] : [h, Math.min(s, 90), Math.max(100 - l * .55, 66)],
        };
        // Jetons sombres écrits à la main, sur la palette de WME (Material de Google) : ils l'emportent sur le calcul.
        // Bleu : clair (#8ab4f8) pour un texte ou un trait, posé (#3976c2, blanc dessus 4,6:1) pour un fond plein.
        const JETONS = {
            [`--${P}-surface`]: '#202124', [`--${P}-bg`]: '#292a2d', [`--${P}-border`]: '#3c4043',
            [`--${P}-text`]: '#e8eaed', [`--${P}-text2`]: '#bdc1c6', [`--${P}-grey`]: '#9aa0a6',
            [`--${P}-blue`]: '#8ab4f8', [`--${P}-blue-dk`]: '#8ab4f8', [`--${P}-blue-btn`]: '#3976c2',
        };
        const COUL = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(white|black)\b/g;
        const VARS = {};   // variables de NOTRE :root (pas celles posées en ligne)
        for (const r of sheet.cssRules)
            if (r.selectorText === ':root' && r.style)
                for (let i = 0; i < r.style.length; i++)
                    if (r.style[i].startsWith('--')) VARS[r.style[i]] = r.style.getPropertyValue(r.style[i]).trim();
        // Un bleu de remplissage écrit comme texte prend le bleu clair, un bleu de texte posé en fond le bleu soutenu.
        const BLEU = { texte: [[`--${P}-blue-btn`, `--${P}-blue-dk`]], fond: [[`--${P}-blue`, `--${P}-blue-btn`], [`--${P}-blue-dk`, `--${P}-blue-btn`]] };
        const conv = (val, role) => (BLEU[role] || []).reduce((v, [de, vers]) => v.split(`var(${de})`).join(`var(${vers})`), val)
            .replace(/var\((--[\w-]+)(?:,[^()]*)?\)/g, (m, n) => n in JETONS ? m : VARS[n] && /^(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\))$/.test(VARS[n]) ? VARS[n] : m)
            .replace(COUL, (m) => {
                let c;
                if (m[0] === '#') c = hex(m);
                else if (m === 'white') c = [255, 255, 255, 1];
                else if (m === 'black') c = [0, 0, 0, 1];
                else { const p = m.match(/[\d.]+/g).map(Number); c = [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
                if (c[3] === 0) return m;
                const t = tsl(c), [h, s, l] = ROLE[role](...t);
                // Blancs et gris pâles neutres : sous Studio sombre ils prennent SES gris (variables posées plus bas),
                // sinon la valeur calculée. Sans ça, une fenêtre écrite en dur resterait #212121 dans un Studio gris-vert.
                const neutre = c[3] === 1 && t[1] < 12;
                const st = neutre && role === 'fond' ? (t[2] >= 97 ? 0 : t[2] >= 88 ? 1 : -1)
                    : neutre && role === 'trait' && t[2] >= 80 ? 2 : -1;
                return st < 0 ? ecrit(h, s, l, c[3]) : `var(--${P}-st${st}, ${ecrit(h, s, l, c[3])})`;
            });
        const ROLES = {
            color: 'texte', fill: 'texte', 'caret-color': 'texte', 'text-decoration-color': 'texte',
            'background-color': 'fond', 'background-image': 'fond',
            stroke: 'trait', 'outline-color': 'trait', 'box-shadow': 'trait',
            'border-top-color': 'trait', 'border-right-color': 'trait', 'border-bottom-color': 'trait', 'border-left-color': 'trait',
        };
        const roleVar = (n) => /text|txt|ink|fg|lbl|label/i.test(n) ? 'texte' : /border|line|trait|sep/i.test(n) ? 'trait'
            : /surface|bg|fond|back|paper/i.test(n) ? 'fond' : null;
        const coupe = (s) => {   // virgules du premier niveau seulement (pas celles de :is(…) ni des [attr])
            const out = []; let d = 0, cur = '';
            for (const ch of s) {
                if (ch === '(' || ch === '[') d++; else if (ch === ')' || ch === ']') d--;
                if (ch === ',' && d === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
            }
            if (cur.trim()) out.push(cur.trim());
            return out;
        };
        const pose = (s, portee) => {    // la portée va sur l'élément visé, avant un éventuel pseudo-élément
            const i = s.search(/::|:(before|after|placeholder|marker|selection)\b/);
            return i < 0 ? s + portee : s.slice(0, i) + portee + s.slice(i);
        };
        // « regle(sel, decl) » écrit la règle pour chaque portée (système, puis panneaux de WME).
        const regle = (sels, decl) => PORTEES.map(([cl, po]) => `${sels.map(s => `html.${cl} ${pose(s, po)}`).join(', ')} { ${decl} }`).join('\n');
        const jetons = `{ ${Object.entries(JETONS).map(([k, v]) => `${k}: ${v}`).join('; ')} }`;
        const STUDIO_SOMBRE = '[data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]';
        const jetonsStudio = `{ --${P}-surface: var(--wme-studio-surface, #202124); --${P}-bg: var(--wme-studio-surface-3, #292a2d); --${P}-border: var(--wme-studio-border, #3c4043); --${P}-text: var(--wme-studio-text, #e8eaed); --${P}-text2: var(--wme-studio-text-secondary, #bdc1c6); --${P}-grey: var(--wme-studio-text-muted, #9aa0a6); --${P}-st0: var(--wme-studio-surface, #202124); --${P}-st1: var(--wme-studio-surface-3, #292a2d); --${P}-st2: var(--wme-studio-border, #3c4043) }`;
        const racineDecl = [];   // variables du :root converties : reprises sur les conteneurs logés dans WME
        const lignes = [
            `html.${C} [id^="${P}-"]:not([id^="${P}-"] *)${DANS ? `:not(${DANS})` : ''} { color-scheme: dark; color: #e8eaed; }`,
            ...SOMBRE_WME.map(i => `html.${C}-wme #${i} { color-scheme: dark; color: #e8eaed; }`),
            `html.${C} :is(#${P}-sidebar, #${P}-pane) { background: var(--${P}-surface, #202124); border-radius: 8px; }`,   // panneau de l'onglet (« -pane » chez Route Preview)
            regle(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'legend', '.label-text'], 'color: inherit !important'),
            // Bouton sans fond à nous : en sombre, le navigateur lui donne son gris (#6b6b6b) et WME son texte #3d3d3d (2:1).
            // Sans !important : toute règle du script (réécrite, elle, en !important) et tout style en ligne l'emportent.
            regle(['button'], 'color: inherit; background-color: #3c4043'),
        ];
        const parcourt = (regles, media) => {
            for (const r of regles) {
                if (r.cssRules && r.media) { parcourt(r.cssRules, r.media.mediaText); continue; }
                if (!r.selectorText || !r.style) continue;
                const decl = [], vus = new Set();
                for (let i = 0; i < r.style.length; i++) {
                    const p = r.style[i], v = r.style.getPropertyValue(p);
                    if (p.startsWith('--')) {
                        const ro = roleVar(p);
                        if (ro && conv(v, ro) !== v) decl.push(`${p}: ${conv(v, ro)}`);
                        continue;
                    }
                    const ro = ROLES[p];
                    if (!ro) continue;
                    if (!v) {   // raccourci écrit avec var() : ses propriétés détaillées sont vides, on reprend le raccourci
                        const rac = p.startsWith('background') ? ['background'] : p.startsWith('border') ? ['border-color', 'border', 'border-top', 'border-right', 'border-bottom', 'border-left']
                            : p.startsWith('outline') ? ['outline'] : [];
                        for (const sh of rac) {
                            const vs = r.style.getPropertyValue(sh);
                            if (vs && !vus.has(sh)) { vus.add(sh); decl.push(`${sh}: ${conv(vs, ro)} !important`); }
                        }
                        continue;
                    }
                    if (p === 'background-image' && v === 'none') continue;
                    decl.push(`${p}: ${conv(v, ro)} !important`);
                }
                if (!decl.length) continue;
                const sels = coupe(r.selectorText);
                const racine = sels.some(s => /^(:root|html)$/.test(s));
                const autres = sels.filter(s => !/^(:root|html)\b/.test(s));   // les règles « WME Studio » (html:is…) restent à part
                let l = '';
                if (racine) racineDecl.push(...decl.map(d => d.replace(' !important', '')));
                if (racine) l += PORTEES.map(([cl]) => `html.${cl} { ${decl.map(d => d.replace(' !important', '')).join('; ')} }`).join('\n');
                if (autres.length) l += (l ? '\n' : '') + regle(autres, decl.join('; '));
                if (l) lignes.push(media ? `@media ${media} { ${l} }` : l);
            }
        };
        try { parcourt(sheet.cssRules, ''); } catch (e) { log('thème sombre : ' + e.message); }
        // Écrits APRÈS le calcul (même poids, donc ils l'emportent) : jetons, interrupteurs.
        lignes.push(
            ...PORTEES.map(([cl]) => `html.${cl} ${jetons}`),
            // Les variables héritent : posées sur <html>, les jetons sombres gagneraient aussi les conteneurs logés dans WME
            // quand seul le système est sombre. On leur rend les valeurs claires, puis les sombres quand WME est sombre.
            ...SOMBRE_WME.flatMap(i => [
                `html.${C} #${i} { ${Object.entries(VARS).map(([k, v]) => `${k}: ${v}`).join('; ')} }`,
                `html.${C}-wme #${i} { ${[...racineDecl, ...Object.entries(JETONS).map(([k, v]) => `${k}: ${v}`)].join('; ')} }`,
            ]),
            // WME Studio sombre : nos jetons prennent SES couleurs (sinon panneau gris-bleu Google dans un Studio gris-vert).
            // Plus spécifique que les jetons ci-dessus et que la remise à zéro des conteneurs logés dans WME.
            ...PORTEES.map(([cl]) => `html.${cl}:is(${STUDIO_SOMBRE}) ${jetonsStudio}`),
            ...SOMBRE_WME.map(i => `html.${C}-wme:is(${STUDIO_SOMBRE}) #${i} ${jetonsStudio}`),
            // Boutons de la colonne de la carte sous Studio : on copie les boutons natifs, qui changent selon la disposition.
            // Flottant (Studio pose data-wme-studio-compact="on" ; data-wme-studio-layout, vu d'abord, n'apparaît qu'après un changement de disposition et disparaît au rechargement) : transparents sur le rail, sans ombre. Standard (attribut absent) :
            // fond plein de Studio, coins de Studio, ombre gardée — transparents, ils disparaîtraient sur la carte.
            // :not(#…) ×2 : plus spécifique que les règles sombres générées (#id:is(#id, #id *) sous html.classe).
            `html[data-wme-studio][data-wme-studio-compact="on"] :is(#${P}-fab-wrap, #${P}-fab-wrap > button, #${P}-fab-btn):not(#${P}-s1):not(#${P}-s2) { background: transparent !important; border-color: transparent !important; box-shadow: none !important; border-radius: var(--wme-studio-button-radius, 10px) !important }`,
            `html[data-wme-studio]:not([data-wme-studio-compact="on"]) :is(#${P}-fab-wrap, #${P}-fab-wrap > button, #${P}-fab-btn):not(#${P}-s1):not(#${P}-s2) { background: var(--wme-studio-surface, #fff) !important; border-color: transparent !important; border-radius: var(--wme-studio-button-radius, 10px) !important }`,
            `html[data-wme-studio] :is(#${P}-fab-wrap:hover, #${P}-fab-wrap:hover > button, #${P}-fab-btn:hover):not(#${P}-s1):not(#${P}-s2) { background: var(--wme-studio-hover, rgba(128,128,128,.18)) !important }`,
            // Bouton « fenêtre ouverte » (.actif) : les trois règles ci-dessus effaçaient son fond (relecture indépendante, 12/12/2026).
            `html[data-wme-studio] #${P}-fab-wrap:has(.actif):not(#${P}-s1):not(#${P}-s2):not(#${P}-s3) { background: #e3f2fd !important }`,
            `html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]) #${P}-fab-wrap:has(.actif):not(#${P}-s1):not(#${P}-s2):not(#${P}-s3) { background: rgba(138,180,248,.24) !important }`,
            // Interrupteur : rail et rond sont des traits de contrôle, pas des fonds (rail éteint bordé #9aa0a6 : 6,1:1).
            regle([`.${P}-toggle-slider`], 'background: #5f6368 !important; box-shadow: inset 0 0 0 1px #9aa0a6 !important'),
            regle([`.${P}-toggle-slider::before`], 'background: #e8eaed !important'),
            regle([`.${P}-toggle input:checked + .${P}-toggle-slider`], `background: var(--${P}-blue-btn) !important; box-shadow: none !important`),
            regle([`.${P}-toggle input:checked + .${P}-toggle-slider::before`], 'background: #fff !important'),
        );
        // Couleurs écrites EN LIGNE dans le code (style="color:#1976d2…") : la feuille ne les voit pas. Relevées à la pose
        // du bloc, converties ici selon leur rôle ; trois écritures possibles de la propriété dans l'attribut.
        const EN_LIGNE = [];
        for (const [p, v] of EN_LIGNE) {
            const ro = p === 'color' ? 'texte' : p.startsWith('border') ? 'trait' : 'fond';
            const sels = [`[style^="${p}:${v}"]`, `[style*=";${p}:${v}"]`, `[style*="; ${p}:${v}"]`, `[style*=" ${p}: ${v}"]`, `[style^="${p}: ${v}"]`];
            lignes.push(regle(sels, `${p === 'background' ? 'background-color' : p}: ${conv(v, ro)} !important`));
        }
        return lignes.join('\n');
    };
    const suivreThemeSombre = (st) => {
        const sp = document.createElement('style');
        sp.id = 'wrs-style-sombre';
        sp.textContent = cssSombre(st.sheet);
        document.head.appendChild(sp);
        const maj = () => {
            document.documentElement.classList.toggle(SOMBRE_CLASSE, themeSombre());
            document.documentElement.classList.toggle(SOMBRE_CLASSE + '-wme', themeWmeSombre());
        };
        maj();
        new MutationObserver(maj).observe(document.documentElement, { attributes: true, attributeFilter: ['wz-theme', 'data-wme-studio-theme', 'data-wme-studio'] });
    };
    // ==/WRS-SOMBRE==

    const _vmBloque = async () => { const j = await _vmVerdict(); if (j) { _vmBandeau(j); return true; } return false; };
    // >>> DSX-DOCK 1.0.10 — rangement partagé des boutons de carte des scripts de DrSlump34.
    // Copie IDENTIQUE dans chaque script (source : Projets/DSX-Dock/dsx-dock.js ; contrôle :
    // node Projets/DSX-Dock/verifier-copies.js). Ne pas modifier ici : modifier la source, puis recopier.
    //
    // Chaque script pose son bouton dans la colonne de droite de WME, et à sept ils débordaient sur la
    // règle, Street View et le zoom (constaté le 31/10/2026). Ce module garde visibles les boutons qui
    // tiennent, et range les autres derrière un bouton « ⋯ » qui les montre dans un panneau.
    //  - Il ne parle que par le DOM : les scripts tournent chacun dans leur bac à sable.
    //  - Un bouton se déclare par ses attributs : data-dsx-dock (identifiant), data-dsx-nom (libellé),
    //    data-dsx-actif="1" quand son script est en cours d'usage (jamais rangé alors).
    //  - Le module de la version la plus récente range ; les autres se taisent (attributs sur <html>).
    //  - Le VRAI élément est déplacé, jamais recréé : ses écouteurs suivent.
    //  - Priorité pour rester visible : actif, puis épinglé (📌 dans le panneau), puis ordre fixe (identifiant).
    const dsxDock = (() => {
        const V = '1.0.10';
        const cmp = (a, b) => {
            const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
            for (let i = 0; i < 3; i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d < 0 ? -1 : 1; }
            return 0;
        };
        const moi = Math.random().toString(36).slice(2);
        const proprio = () => document.documentElement.getAttribute('data-dsx-dock-proprio') === moi;
        const CLE_EPINGLES = 'dsx.dock.epingles';
        const lireEpingles = () => { try { const a = JSON.parse(localStorage.getItem(CLE_EPINGLES) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
        const ecrireEpingles = a => { try { localStorage.setItem(CLE_EPINGLES, JSON.stringify(a)); } catch (e) { } };
        const langue = () => { const l = String(document.documentElement.lang || navigator.language || 'en').toLowerCase(); return l.startsWith('pt') ? (l.includes('br') ? 'pt-BR' : 'pt') : (l.startsWith('iw') ? 'he' : l.slice(0, 2)); };
        const TXT = {
            en: { plus: n => n + ' more script button' + (n > 1 ? 's' : ''), titre: 'Other script buttons', epingler: 'Keep in the column', desepingler: 'Stop keeping in the column', aide: 'Right-click a button in the column to pin or unpin it.' },
            fr: { plus: n => n + ' autre' + (n > 1 ? 's' : '') + ' bouton' + (n > 1 ? 's' : '') + ' de script', titre: 'Autres boutons de scripts', epingler: 'Garder dans la colonne', desepingler: 'Ne plus garder dans la colonne', aide: 'Clic droit sur un bouton de la colonne pour l\'épingler ou le désépingler.' },
            de: { plus: n => n + ' weitere Skript-Schaltfläche' + (n > 1 ? 'n' : ''), titre: 'Weitere Skript-Schaltflächen', epingler: 'In der Leiste behalten', desepingler: 'Nicht mehr in der Leiste behalten', aide: 'Rechtsklick auf eine Schaltfläche der Leiste, um sie anzuheften oder zu lösen.' },
            es: { plus: n => n + ' botón' + (n > 1 ? 'es' : '') + ' de script más', titre: 'Otros botones de scripts', epingler: 'Mantener en la columna', desepingler: 'Dejar de mantener en la columna', aide: 'Clic derecho en un botón de la columna para anclarlo o desanclarlo.' },
            it: { plus: n => n > 1 ? 'Altri ' + n + ' pulsanti di script' : 'Un altro pulsante di script', titre: 'Altri pulsanti di script', epingler: 'Tieni nella colonna', desepingler: 'Non tenere più nella colonna', aide: 'Clic destro su un pulsante della colonna per agganciarlo o sganciarlo.' },
            'pt-BR': { plus: n => 'Mais ' + n + ' botão' + (n > 1 ? 'ões' : '') + ' de script', titre: 'Outros botões de scripts', epingler: 'Manter na coluna', desepingler: 'Deixar de manter na coluna', aide: 'Clique com o botão direito num botão da coluna para fixá-lo ou desafixá-lo.' },
            pt: { plus: n => 'Mais ' + n + ' botão' + (n > 1 ? 'ões' : '') + ' de script', titre: 'Outros botões de scripts', epingler: 'Manter na coluna', desepingler: 'Deixar de manter na coluna', aide: 'Clique com o botão direito num botão da coluna para o fixar ou desafixar.' },
            he: { plus: n => n > 1 ? 'עוד ' + n + ' כפתורי סקריפטים' : 'עוד כפתור סקריפט אחד', titre: 'כפתורי סקריפטים נוספים', epingler: 'להשאיר בעמודה', desepingler: 'להפסיק להשאיר בעמודה', aide: 'לחיצה ימנית על כפתור בעמודה מצמידה אותו או מבטלת את ההצמדה.' },
        };
        const tx = () => TXT[langue()] || TXT.en;

        const STYLE = `
/* Certains scripts imposent un order CSS a leur bouton (PEU 100, WNA 99) : inscrits, c'est le dock qui
   decide de leur rang, et « ⋯ » reste le dernier de la colonne. Dans le panneau aussi : chaque ligne est
   une rangee flexible, et le bouton de PEU s'y affichait APRES son nom (signale par l'auteur, 31/10). */
.overlay-buttons-container [data-dsx-dock], #dsx-panneau [data-dsx-dock] { order: 0 !important; }
.overlay-buttons-container #dsx-plus { order: 1000 !important; }
.overlay-buttons-container [data-dsx-epingle="1"] { position: relative; }
.overlay-buttons-container [data-dsx-epingle="1"]::after { content: '\\1F4CC'; position: absolute; top: -5px; left: -5px; font-size: 13px; line-height: 1; pointer-events: none; }
#dsx-plus { position: relative; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; min-height: 0; margin: 0; padding: 0; border: none; border-radius: 50%; background: #fff; color: #37474f; font: 700 20px/1 Rubik, 'Open Sans', sans-serif; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,.3); }
#dsx-plus:hover, #dsx-plus[aria-expanded="true"] { box-shadow: 0 3px 10px rgba(0,0,0,.4); background: #e3f2fd; }
#dsx-plus:focus-visible { outline: 2px solid #1976d2; outline-offset: 2px; }
#dsx-plus[hidden] { display: none !important; }
#dsx-plus .dsx-compte { position: absolute; top: -4px; right: -4px; min-width: 18px; height: 18px; box-sizing: border-box; padding: 0 4px; border: 2px solid #fff; border-radius: 50px; background: #1976d2; color: #fff; font: 700 10px/14px Rubik, sans-serif; }
#dsx-panneau { position: fixed; z-index: 10040; min-width: 220px; max-height: calc(100vh - 16px); overflow: auto; box-sizing: border-box; padding: 8px; background: #fff; border: 1px solid #dde3ea; border-radius: 12px; box-shadow: 0 8px 32px rgba(0,0,0,.22), 0 2px 8px rgba(0,0,0,.12); font: 12px Rubik, 'Open Sans', sans-serif; color: #2d3748; }
#dsx-panneau[hidden] { display: none !important; }
#dsx-panneau .dsx-titre { margin: 0 4px 6px; font-size: 11px; font-weight: 700; color: #1976d2; text-transform: uppercase; letter-spacing: .05em; }
#dsx-panneau .dsx-ligne { display: flex; align-items: center; gap: 8px; padding: 4px; border-radius: 8px; }
#dsx-panneau .dsx-ligne:hover { background: #f5f7f9; }
#dsx-panneau .dsx-ligne > :first-child { flex-shrink: 0; margin: 0 !important; }
#dsx-panneau .dsx-nom { flex: 1; min-width: 0; padding: 0; border: none; background: none; text-align: start; font: 600 12px Rubik, 'Open Sans', sans-serif; color: inherit; cursor: pointer; }
#dsx-panneau .dsx-epingle { width: 26px; height: 26px; min-height: 0; padding: 0; border: none; border-radius: 50%; background: none; cursor: pointer; opacity: .45; font-size: 13px; }
#dsx-panneau .dsx-epingle[aria-pressed="true"], #dsx-panneau .dsx-epingle:hover { opacity: 1; background: #e3f2fd; }
#dsx-panneau :focus-visible { outline: 2px solid #1976d2; outline-offset: 1px; }
#dsx-panneau .dsx-aide { margin: 6px 4px 0; font-size: 11px; color: #566372; }
html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]) #dsx-panneau { background: var(--wme-studio-surface, #2b2f33); color: var(--wme-studio-text, #e8eaed); border-color: var(--wme-studio-border, #4a5056); }
html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]) #dsx-panneau .dsx-ligne:hover { background: var(--wme-studio-hover, #454b52); }
html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]) #dsx-panneau .dsx-aide { color: var(--wme-studio-text-secondary, #b6c0ca); }
/* Anneau de focus lisible sur fond sombre (#1976d2 n'y faisait que 2,93:1). */
html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]) :is(#dsx-panneau :focus-visible, #dsx-plus:focus-visible) { outline-color: #64b5f6; }
html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]) #dsx-panneau .dsx-titre { color: #64b5f6; }
html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]) #dsx-panneau .dsx-epingle:is([aria-pressed="true"], :hover) { background: var(--wme-studio-hover, #454b52); }
/* 1.0.5 — « ⋯ » imite les boutons natifs de la colonne, comme les boutons de nos scripts.
   WME Studio, disposition flottante (Studio pose data-wme-studio-compact="on" ; data-wme-studio-layout, vu d'abord, n'apparaît qu'après un changement de disposition et disparaît au rechargement) : transparent sur le rail, sans ombre.
   WME Studio, disposition Standard (attribut absent) : fond plein, ombre et coins de Studio.
   :not(#dsx-s1) et !important : Studio réécrit les feuilles des scripts et impose ses propres coins aux boutons. */
html[data-wme-studio][data-wme-studio-compact="on"] #dsx-plus:not(#dsx-s1) { background: transparent !important; box-shadow: none !important; color: var(--wme-studio-text, #37474f); border-radius: var(--wme-studio-button-radius, 10px) !important; }
html[data-wme-studio]:not([data-wme-studio-compact="on"]) #dsx-plus:not(#dsx-s1) { background: var(--wme-studio-surface, #fff) !important; box-shadow: var(--wme-studio-shadow, 0 2px 6px rgba(0,0,0,.3)) !important; color: var(--wme-studio-text, #37474f); border-radius: var(--wme-studio-button-radius, 10px) !important; }
html[data-wme-studio] #dsx-plus:not(#dsx-s1):is(:hover, [aria-expanded="true"]) { background: var(--wme-studio-hover, #e3f2fd) !important; }
html[data-wme-studio] #dsx-plus .dsx-compte { border-color: var(--wme-studio-surface, #fff); }
/* WME Dark Mode (wz-theme="dark") sans Studio : mêmes gris que les boutons de carte de nos scripts. */
html[wz-theme="dark"]:not([data-wme-studio]) #dsx-plus { background: #212121; color: #e8eaed; }
html[wz-theme="dark"]:not([data-wme-studio]) #dsx-plus:is(:hover, [aria-expanded="true"]) { background: #3c4043; }
html[wz-theme="dark"]:not([data-wme-studio]) #dsx-plus .dsx-compte { border-color: #212121; }
html[wz-theme="dark"]:not([data-wme-studio]) #dsx-panneau { background: #202124; color: #e8eaed; border-color: #3c4043; }
html[wz-theme="dark"]:not([data-wme-studio]) #dsx-panneau .dsx-ligne:hover, html[wz-theme="dark"]:not([data-wme-studio]) #dsx-panneau .dsx-epingle:is([aria-pressed="true"], :hover) { background: #3c4043; }
html[wz-theme="dark"]:not([data-wme-studio]) #dsx-panneau .dsx-titre { color: #8ab4f8; }
html[wz-theme="dark"]:not([data-wme-studio]) #dsx-panneau .dsx-aide { color: #bdc1c6; }
html[wz-theme="dark"]:not([data-wme-studio]) :is(#dsx-panneau :focus-visible, #dsx-plus:focus-visible) { outline-color: #8ab4f8; }
/* 1.0.6 — TOUS les boutons inscrits ont le rendu des boutons natifs, quel que soit le script (Magic Wand et Data
   Layers restaient des carrés blancs sous Studio, le rond de WBC restait cerclé ; signalé par l'auteur, 12/12/2026).
   « data-dsx-boite » marque ce qui se voit : le conteneur s'il fait la taille d'un bouton, sinon son bouton (PEU, WNA :
   conteneur de 0 px, bouton débordant). Le reste du bouton inscrit devient transparent.
   :not(#dsx-s1):not(#dsx-s2) : passer devant les règles sombres des scripts (#id:is(#id, …)). */
html[data-wme-studio] .overlay-buttons-container [data-dsx-dock]:not(#dsx-s1):not(#dsx-s2),
html[data-wme-studio] .overlay-buttons-container [data-dsx-dock]:not(#dsx-s1):not(#dsx-s2) > button { background: transparent !important; border-color: transparent !important; box-shadow: none !important; border-radius: var(--wme-studio-button-radius, 10px) !important; }
html[data-wme-studio]:not([data-wme-studio-compact="on"]) .overlay-buttons-container [data-dsx-boite]:not(#dsx-s1):not(#dsx-s2) { background: var(--wme-studio-surface, #fff) !important; box-shadow: var(--wme-studio-shadow, 0 2px 6px rgba(0,0,0,.3)) !important; }
html[data-wme-studio] .overlay-buttons-container [data-dsx-boite]:not(#dsx-s1):not(#dsx-s2):hover { background: var(--wme-studio-hover, rgba(128,128,128,.18)) !important; }
html[wz-theme="dark"]:not([data-wme-studio]) .overlay-buttons-container [data-dsx-dock]:not([data-dsx-boite]):not(#dsx-s1):not(#dsx-s2),
html[wz-theme="dark"]:not([data-wme-studio]) .overlay-buttons-container [data-dsx-dock]:not(#dsx-s1):not(#dsx-s2) > button:not([data-dsx-boite]) { background: transparent !important; box-shadow: none !important; }
html[wz-theme="dark"]:not([data-wme-studio]) .overlay-buttons-container [data-dsx-boite]:not(#dsx-s1):not(#dsx-s2) { background: #212121 !important; }
html[wz-theme="dark"]:not([data-wme-studio]) .overlay-buttons-container [data-dsx-boite]:not(#dsx-s1):not(#dsx-s2):hover { background: #3c4043 !important; }
/* 1.0.9 — Bouton « en cours d'usage » (fenêtre ouverte, outil actif) : les règles ci-dessus effaçaient son fond teinté
   (classe .actif de WRP, WBC, WZM ; .on de Magic Wand et Data Layers ; data-dsx-actif) — relecture indépendante, 12/12/2026.
   Un :not(#dsx-s3) de plus pour passer devant elles, survol compris. */
html[data-wme-studio] .overlay-buttons-container [data-dsx-boite]:is([data-dsx-actif="1"], .actif, .on, :has(.actif, .on)):not(#dsx-s1):not(#dsx-s2):not(#dsx-s3),
html[data-wme-studio] .overlay-buttons-container :is([data-dsx-actif="1"], .actif, .on) > [data-dsx-boite]:not(#dsx-s1):not(#dsx-s2):not(#dsx-s3) { background: #e3f2fd !important; }
html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]) .overlay-buttons-container [data-dsx-boite]:is([data-dsx-actif="1"], .actif, .on, :has(.actif, .on)):not(#dsx-s1):not(#dsx-s2):not(#dsx-s3),
html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]) .overlay-buttons-container :is([data-dsx-actif="1"], .actif, .on) > [data-dsx-boite]:not(#dsx-s1):not(#dsx-s2):not(#dsx-s3) { background: rgba(138,180,248,.24) !important; }
html[wz-theme="dark"]:not([data-wme-studio]) .overlay-buttons-container [data-dsx-boite]:is([data-dsx-actif="1"], .actif, .on, :has(.actif, .on)):not(#dsx-s1):not(#dsx-s2):not(#dsx-s3),
html[wz-theme="dark"]:not([data-wme-studio]) .overlay-buttons-container :is([data-dsx-actif="1"], .actif, .on) > [data-dsx-boite]:not(#dsx-s1):not(#dsx-s2):not(#dsx-s3) { background: #394457 !important; }
/* 1.0.10 — Bouton « en cours d'usage » : un ANNEAU en plus du fond teinté. Le fond seul ne se distinguait presque pas
   (#e3f2fd sur blanc : 1,14:1) ; charte commune des scripts, décision de l'auteur du 15/12/2026. Couleur par thème. */
html[data-wme-studio], html[wz-theme="dark"] { --dsx-anneau: #1565c0; }
html:is([data-wme-studio-theme="dark"],[data-wme-studio-theme="black"]), html[wz-theme="dark"]:not([data-wme-studio]) { --dsx-anneau: #8ab4f8; }
html:is([data-wme-studio], [wz-theme="dark"]) .overlay-buttons-container [data-dsx-boite]:is([data-dsx-actif="1"], .actif, .on, :has(.actif, .on)):not(#dsx-s1):not(#dsx-s2):not(#dsx-s3),
html:is([data-wme-studio], [wz-theme="dark"]) .overlay-buttons-container :is([data-dsx-actif="1"], .actif, .on) > [data-dsx-boite]:not(#dsx-s1):not(#dsx-s2):not(#dsx-s3) { box-shadow: inset 0 0 0 2px var(--dsx-anneau) !important; }
html[data-wme-studio]:not([data-wme-studio-compact="on"]) .overlay-buttons-container [data-dsx-boite]:is([data-dsx-actif="1"], .actif, .on, :has(.actif, .on)):not(#dsx-s1):not(#dsx-s2):not(#dsx-s3),
html[data-wme-studio]:not([data-wme-studio-compact="on"]) .overlay-buttons-container :is([data-dsx-actif="1"], .actif, .on) > [data-dsx-boite]:not(#dsx-s1):not(#dsx-s2):not(#dsx-s3) { box-shadow: inset 0 0 0 2px var(--dsx-anneau), var(--wme-studio-shadow, 0 2px 6px rgba(0,0,0,.3)) !important; }
/* 1.0.7 — Dans le panneau « ⋯ », les icônes sont posées à plat, sans fond ni ombre, quel que soit le script :
   Magic Wand et Data Layers y gardaient leur carré blanc (vu le 12/12/2026). */
#dsx-panneau [data-dsx-dock]:not(#dsx-s1):not(#dsx-s2), #dsx-panneau [data-dsx-dock]:not(#dsx-s1):not(#dsx-s2) > button { background: transparent !important; box-shadow: none !important; border-color: transparent !important; }
`;

        let enCours = false;

        function plus(haut) {
            let b = document.getElementById('dsx-plus');
            if (!b) {
                b = document.createElement('button');
                b.id = 'dsx-plus';
                b.type = 'button';
                b.setAttribute('aria-haspopup', 'true');
                b.setAttribute('aria-expanded', 'false');
                b.setAttribute('aria-controls', 'dsx-panneau');
                b.innerHTML = '&#x22EF;<span class="dsx-compte"></span>';
                b.addEventListener('click', ev => { ev.stopPropagation(); basculerPanneau(); });
            }
            if (b.parentElement !== haut) haut.appendChild(b);
            return b;
        }

        function panneau() {
            let p = document.getElementById('dsx-panneau');
            if (!p) {
                p = document.createElement('div');
                p.id = 'dsx-panneau';
                p.setAttribute('role', 'dialog');
                p.hidden = true;
                p.innerHTML = '<p class="dsx-titre"></p><div class="dsx-liste"></div><p class="dsx-aide"></p>';
                p.addEventListener('click', ev => {
                    const ep = ev.target.closest('.dsx-epingle');
                    const ligne = ev.target.closest('.dsx-ligne');
                    if (!ligne) return;
                    const el = ligne.firstElementChild;
                    if (ep) {
                        const id = el.getAttribute('data-dsx-dock');
                        const a = lireEpingles();
                        ecrireEpingles(a.includes(id) ? a.filter(x => x !== id) : a.concat([id]));
                        planifier();
                        return;
                    }
                    if (ev.target.closest('.dsx-nom')) {
                        // Le libellé déclenche le vrai bouton du script, puis le panneau se ferme.
                        const cible = el.matches('button') ? el : (el.querySelector('button') || el);
                        fermerPanneau();
                        cible.click();
                    }
                });
                document.body.appendChild(p);
                // Un bouton rangé qui devient actif doit revenir dans la colonne.
                new MutationObserver(() => { if (!enCours) planifier(); }).observe(p, { attributes: true, attributeFilter: ['data-dsx-actif'], subtree: true });
            }
            if (p.getAttribute('data-dsx-v') !== V && proprio()) mettreANiveau(p);
            return p;
        }

        // Le panneau est partagé : il a pu être créé par la copie PLUS ANCIENNE d'un autre script, chargé
        // avant (mesuré le 31/10 : un panneau de la 1.0.3 sous un rangement 1.0.4). On lui ajoute ce que la
        // version apporte, sans rien doubler de ce qu'il a déjà (son écouteur de clic reste le sien).
        function mettreANiveau(p) {
            p.setAttribute('data-dsx-v', V);
            const titre = p.querySelector('.dsx-titre');
            if (titre) { titre.id = 'dsx-titre'; p.setAttribute('aria-labelledby', 'dsx-titre'); }
            // Le bouton rangé lui-même : le panneau se ferme AVANT son action, en phase de capture — le
            // script peut arrêter la propagation de son clic, et le panneau restait alors ouvert.
            p.addEventListener('click', ev => {
                const ligne = ev.target.closest('.dsx-ligne');
                if (ligne && ligne.firstElementChild && ligne.firstElementChild.contains(ev.target)) fermerPanneau();
            }, true);
        }

        function placerPanneau() {
            const p = document.getElementById('dsx-panneau'), b = document.getElementById('dsx-plus');
            if (!p || p.hidden || !b) return;
            const r = b.getBoundingClientRect();
            const rtl = getComputedStyle(document.body).direction === 'rtl';
            const w = p.offsetWidth, h = p.offsetHeight;
            const x = rtl ? r.right + 8 : r.left - 8 - w;
            const y = Math.max(8, Math.min(r.top, window.innerHeight - h - 8));
            p.style.left = Math.max(8, x) + 'px';
            p.style.top = y + 'px';
        }

        function basculerPanneau() { const p = panneau(); if (p.hidden) ouvrirPanneau(); else fermerPanneau(); }
        function ouvrirPanneau() {
            const p = panneau();
            p.hidden = false;
            const b = document.getElementById('dsx-plus');
            if (b) b.setAttribute('aria-expanded', 'true');
            placerPanneau();
            const premier = p.querySelector('.dsx-nom');
            if (premier) premier.focus();
        }
        function fermerPanneau() {
            const p = document.getElementById('dsx-panneau');
            if (!p || p.hidden) return;
            // Le focus était dans le panneau : il revient à « ⋯ », pas au <body>.
            const avaitFocus = p.contains(document.activeElement);
            p.hidden = true;
            const b = document.getElementById('dsx-plus');
            if (b) { b.setAttribute('aria-expanded', 'false'); if (avaitFocus && !b.hidden) b.focus(); }
        }

        // Le calcul : la place entre le haut de la colonne et la colonne du bas (règle, zoom), moins
        // ce qu'occupent les boutons qui ne sont pas les nôtres ; le pas d'un bouton vient de la mesure.
        function ranger() {
            if (!proprio() || enCours) return;
            const haut = document.querySelector('.overlay-buttons-container.top') || document.querySelector('.overlay-buttons-container');
            if (!haut) return;
            enCours = true;
            try {
                // La feuille est celle du module qui range : un script plus ancien chargé avant avait posé
                // la sienne, et la 1.0.4 rangeait avec la feuille de la 1.0.3 (épingle invisible, mesuré le 31/10).
                let st = document.getElementById('dsx-style');
                if (!st) { st = document.createElement('style'); st.id = 'dsx-style'; document.head.appendChild(st); }
                if (st.getAttribute('data-dsx-v') !== V) { st.textContent = STYLE; st.setAttribute('data-dsx-v', V); }
                const p = panneau(), liste = p.querySelector('.dsx-liste');
                const t = tx();
                p.querySelector('.dsx-titre').textContent = t.titre;
                p.querySelector('.dsx-aide').textContent = t.aide;
                // Un script qui a repris (ou reconstruit) son bouton laisse une ligne vide : on la retire.
                for (const l of [...liste.children]) if (!l.firstElementChild || !l.firstElementChild.hasAttribute('data-dsx-dock')) l.remove();
                const items = [...document.querySelectorAll('[data-dsx-dock]')].filter(el => el.id !== 'dsx-plus');
                // 1.0.6 : ordre FIXE, par identifiant. L'ordre d'arrivée suivait l'ordre de chargement des scripts,
                // qui change d'un chargement à l'autre (signalé par l'auteur, 12/12/2026).
                const cle = el => String(el.getAttribute('data-dsx-dock') || '');
                const rang = (a, b) => cle(a).localeCompare(cle(b));
                items.sort(rang);
                const epingles = lireEpingles();
                const prio = el => el.getAttribute('data-dsx-actif') === '1' ? 0 : (epingles.includes(el.getAttribute('data-dsx-dock')) ? 1 : 2);
                // L'épingle se voit sur le bouton, dans la colonne comme dans le panneau.
                for (const el of items) {
                    const v = epingles.includes(el.getAttribute('data-dsx-dock')) ? '1' : '0';
                    if (el.getAttribute('data-dsx-epingle') !== v) el.setAttribute('data-dsx-epingle', v);
                }

                const cs = getComputedStyle(haut);
                const ecart = parseFloat(cs.rowGap) || parseFloat(cs.gap) || 12;
                const rh = haut.getBoundingClientRect();
                const bas = document.querySelector('.overlay-buttons-container.bottom');
                const rb = bas && bas.getBoundingClientRect();
                let limite = (rb && rb.height && rb.top > rh.top + 40 ? rb.top : window.innerHeight) - 8;
                // 1.0.6 : WME Studio en disposition flottante empile la colonne du bas JUSTE SOUS la nôtre, dans un
                // même rail. Son haut dépend alors de ce qu'on vient d'afficher : le calcul se mordait la queue
                // (tout visible après un rechargement, cinq rangés après un changement de disposition). On mesure
                // le rail entier : sa hauteur permise, moins ce qu'occupe la colonne du bas.
                const rail = haut.parentElement;
                if (bas && rb && rb.height && bas.parentElement === rail && getComputedStyle(bas).position === 'static') {
                    const rr = rail.getBoundingClientRect(), mh = parseFloat(getComputedStyle(rail).maxHeight);
                    const fond = Math.min(window.innerHeight - 8, Number.isFinite(mh) ? rr.top + mh : Infinity);
                    // 1.0.9 : moins l'écart entre nos deux colonnes, qui suit la nôtre (relecture indépendante, 12/12/2026).
                    const jeu = Math.max(0, rb.top - haut.getBoundingClientRect().bottom);
                    limite = fond - (rr.bottom - rb.top) - (jeu < 40 ? jeu : 0);
                }
                let occupe = 0;
                for (const c of haut.children) {
                    if (c.id === 'dsx-plus' || c.hasAttribute('data-dsx-dock')) continue;
                    const r = c.getBoundingClientRect();
                    if (r.height) occupe += r.height + ecart;
                }
                const pas = 40 + ecart;
                const place = Math.max(0, Math.floor((limite - rh.top - occupe + ecart) / pas));
                let visibles;
                if (items.length <= place) visibles = new Set(items);
                else {
                    const n = Math.max(0, place - 1);      // une place pour « ⋯ »
                    const choix = items.slice().sort((a, b) => prio(a) - prio(b) || rang(a, b));
                    visibles = new Set(choix.filter((el, i) => i < n || prio(el) === 0));
                }
                // Appliquer en ne déplaçant que ce qui doit bouger (les déplacements réveillent les
                // observateurs des scripts).
                const b = plus(haut);
                for (const el of items) {
                    if (visibles.has(el)) {
                        const ligne = el.parentElement && el.parentElement.classList.contains('dsx-ligne') ? el.parentElement : null;
                        if (el.parentElement !== haut) haut.insertBefore(el, b);
                        if (ligne) ligne.remove();
                    } else if (!(el.parentElement && el.parentElement.classList.contains('dsx-ligne'))) {
                        const ligne = document.createElement('div');
                        ligne.className = 'dsx-ligne';
                        ligne.appendChild(el);
                        ligne.insertAdjacentHTML('beforeend', '<button type="button" class="dsx-nom"></button><button type="button" class="dsx-epingle">&#x1F4CC;</button>');
                        liste.appendChild(ligne);
                    }
                }
                // 1.0.6 : la colonne suit le même ordre fixe (un bouton déjà en place n'était jamais déplacé).
                // On ne bouge rien si l'ordre est déjà bon : un déplacement réveille les observateurs des scripts.
                // 1.0.6 : la partie visible de chaque bouton inscrit (voir la feuille, « data-dsx-boite »).
                for (const el of items) {
                    if (!visibles.has(el)) continue;
                    const btn = el.matches('button') ? el : el.querySelector(':scope > button');
                    const boite = el.getBoundingClientRect().width >= 30 || !btn ? el : btn;
                    for (const x of [el, btn]) if (x && x !== boite && x.hasAttribute('data-dsx-boite')) x.removeAttribute('data-dsx-boite');
                    if (!boite.hasAttribute('data-dsx-boite')) boite.setAttribute('data-dsx-boite', '');
                }
                const dansCol = [...haut.children].filter(c => visibles.has(c));
                const voulu = items.filter(x => visibles.has(x));
                if (dansCol.some((c, i) => c !== voulu[i])) for (const el of voulu) haut.insertBefore(el, b);
                // Lignes dans l'ordre fixe, libellés et état des épingles à jour.
                for (const el of items.filter(x => !visibles.has(x))) {
                    const ligne = el.parentElement;
                    liste.appendChild(ligne);
                    ligne.querySelector('.dsx-nom').textContent = el.getAttribute('data-dsx-nom') || el.getAttribute('data-dsx-dock');
                    const ep = ligne.querySelector('.dsx-epingle');
                    const on = epingles.includes(el.getAttribute('data-dsx-dock'));
                    ep.setAttribute('aria-pressed', String(on));
                    ep.title = on ? t.desepingler : t.epingler;
                    ep.setAttribute('aria-label', ep.title);
                }
                const caches = items.length - visibles.size;
                b.hidden = caches === 0;
                if (b.nextElementSibling) haut.appendChild(b);
                b.querySelector('.dsx-compte').textContent = String(caches);
                b.title = t.plus(caches);
                b.setAttribute('aria-label', b.title);
                if (!caches) fermerPanneau(); else placerPanneau();
            } finally {
                // Les mutations faites ici reviennent par l'observateur : on les laisse passer.
                setTimeout(() => { enCours = false; }, 0);
            }
        }

        let prevu = false;
        function planifier() {
            if (prevu) return;
            prevu = true;
            setTimeout(() => { prevu = false; ranger(); }, 60);
        }

        let observe = null;
        function brancher() {
            const haut = document.querySelector('.overlay-buttons-container.top') || document.querySelector('.overlay-buttons-container');
            if (!haut || observe === haut) return;
            observe = haut;
            new MutationObserver(() => { if (!enCours) planifier(); }).observe(haut, { childList: true, attributes: true, attributeFilter: ['data-dsx-actif', 'data-dsx-dock'], subtree: true });
        }

        // La mise en route attend la PREMIÈRE inscription d'un bouton : charger le script ne touche à rien
        // (ni écouteur, ni minuterie, ni attribut sur <html>) tant qu'il ne pose pas de bouton. Le banc de
        // démarrage de WCT évalue le script sans DOM complet, et il avait raison de le refuser.
        let demarre = false;
        function demarrer() {
            if (demarre) return;
            demarre = true;
            const html = document.documentElement;
            if (!html.getAttribute('data-dsx-dock-v') || cmp(V, html.getAttribute('data-dsx-dock-v')) > 0) {
                html.setAttribute('data-dsx-dock-v', V);
                html.setAttribute('data-dsx-dock-proprio', moi);
            }
            window.addEventListener('resize', planifier);
            // En capture : les copies plus anciennes ferment aussi sur Échap, sans rendre le focus ; la nôtre passe avant.
            window.addEventListener('keydown', ev => { if (ev.key === 'Escape') fermerPanneau(); }, true);
            document.addEventListener('click', ev => {
                const p = document.getElementById('dsx-panneau');
                if (p && !p.hidden && !p.contains(ev.target) && ev.target.id !== 'dsx-plus') fermerPanneau();
            }, true);
            // Clic droit sur un bouton de la colonne : on l'épingle, ou on le désépingle. Il n'agissait que
            // sur un bouton DÉJÀ épinglé : ailleurs, le menu du navigateur s'ouvrait (signalé par l'auteur,
            // 31/10/2026).
            document.addEventListener('contextmenu', ev => {
                const el = ev.target.closest && ev.target.closest('.overlay-buttons-container [data-dsx-dock]');
                if (!el || !proprio()) return;
                ev.preventDefault();
                const id = el.getAttribute('data-dsx-dock');
                const a = lireEpingles();
                ecrireEpingles(a.includes(id) ? a.filter(x => x !== id) : a.concat([id]));
                planifier();
            });
            // WME reconstruit parfois sa colonne : on se rebranche, et on range.
            setInterval(() => { brancher(); if (proprio()) planifier(); }, 2000);
        }

        return {
            // À appeler après avoir posé (ou reposé) son bouton dans la colonne.
            inscrire: (el, id, nom) => {
                demarrer();
                el.setAttribute('data-dsx-dock', id);
                el.setAttribute('data-dsx-nom', nom);
                brancher();
                planifier();
            },
            // Un script en cours d'usage garde son bouton visible.
            actif: (el, oui) => {
                if (!el) return;
                demarrer();
                const v = oui ? '1' : '0';
                // Rien si l'état ne change pas : un script peut le redire deux fois par seconde (WCT).
                if (el.getAttribute('data-dsx-actif') === v) return;
                el.setAttribute('data-dsx-actif', v);
                planifier();
            },
        };
    })();
    // <<< DSX-DOCK

    // Bouton de carte : affiche ou masque le calque, comme la case du panneau et celle du menu « Calques ».
    // WME reconstruit parfois sa colonne de boutons : on vérifie que le bouton y est toujours.
    function poserFab() {
        const cont = document.querySelector('.overlay-buttons-container.top') || document.querySelector('.overlay-buttons-container');
        if (!cont) return false;
        // ⚠️ Rangé par DSX-Dock dans « ⋯ », le bouton est à sa place : ne pas le recréer.
        const deja = document.getElementById('wrs-fab-wrap');
        if (deja && (deja.parentElement === cont || deja.closest('#dsx-panneau'))) return true;
        if (deja) deja.remove();
        const wrap = document.createElement('div');
        wrap.id = 'wrs-fab-wrap';
        const tip = esc(SCRIPT_NAME + ' — ' + t('tipCalque'));
        wrap.innerHTML = '<button type="button" id="wrs-fab-btn" title="' + tip + '" aria-label="' + tip + '">' + icone(26) + '</button>';
        wrap.querySelector('button').addEventListener('click', ev => { ev.stopPropagation(); basculerCalque(!opts.calque); });
        const wct = cont.querySelector('#wct-fab-wrap');
        if (wct) cont.insertBefore(wrap, wct); else cont.appendChild(wrap);
        dsxDock.inscrire(wrap, SCRIPT_ID, SCRIPT_NAME);
        majFab();
        temoinMasques();
        return true;
    }
    function majFab() {
        const b = document.getElementById('wrs-fab-btn');
        if (!b) return;
        b.classList.toggle('actif', !!opts.calque);
        b.setAttribute('aria-pressed', opts.calque ? 'true' : 'false');
        dsxDock.actif(document.getElementById('wrs-fab-wrap'), !!opts.calque);
    }

    const init = async () => {
        if (await _vmBloque()) return;
        if (pw.__WRS_LOADED) return;
        pw.__WRS_LOADED = true;

        sdk = pw.getWmeSdk({ scriptId: SCRIPT_ID, scriptName: SCRIPT_NAME, mode: 'async' });
        _lang = await detectLang();
        opts = lireOpts();

        const st = document.createElement('style');
        st.textContent = CSS;
        document.head.appendChild(st);
        try { suivreThemeSombre(st); } catch (e) { log('thème sombre : ' + e.message); }

        try { await poserCalque(); } catch (e) { log('calque : ' + e.message); }
        await poserOnglet();
        try { poserFab(); setInterval(() => { try { poserFab(); } catch (e) { } }, 2000); } catch (e) { log('bouton de carte : ' + e.message); }
        lireReglesPays();
        verifierMaj();

        const ev = (nom, f) => { try { sdk.Events.on({ eventName: nom, eventHandler: f }); } catch (e) { log('événement ' + nom + ' : ' + e.message); } };
        // Un déplacement est presque toujours suivi d'un chargement de données : la fin du déplacement attend un peu,
        // pour que les deux ne fassent qu'UNE analyse (mesuré le 15/12/2026 en bêta : deux analyses par déplacement).
        ev('wme-map-data-loaded', () => planifier(150, 'donnees'));
        ev('wme-map-move-end', () => planifier(500, 'deplacement'));
        ev('wme-selection-changed', () => {
            // Une sélection faite à la main (hors du segment parcouru) arrête le parcours des contrôles.
            sdk.Editing.getSelection().then(sel => {
                // Une sélection VIDE (Échap, clic dans le vide, retour à l'onglet) ne l'arrête pas.
                // Ni le tronçon choisi depuis la fiche : il fait partie du parcours (audit du 15/12/2026).
                const tr = selTroncon && sel && sel.ids && sel.ids.length === selTroncon.size && sel.ids.every(id => selTroncon.has(id));
                if (!tr) selTroncon = null;
                if (parcours && sel && sel.ids && sel.ids.length && !tr && !(sel.ids.length === 1 && sel.ids[0] === parcours.ids[parcours.i])) parcours = null;
                ficheFermee = false;
                return rendreFiche();
            }).catch(() => { });
        });
        try {
            sdk.Events.trackDataModelEvents({ dataModelName: 'segments' });
            // Seuls les segments comptent (les rues, nœuds, lieux… chargés en même temps ne changent rien au calque).
            const modele = raison => e => { if (e && e.dataModelName && e.dataModelName !== 'segments') return; versionModele++; planifier(400, raison); };
            ev('wme-data-model-objects-changed', modele('modifies'));
            ev('wme-data-model-objects-added', modele('ajoutes'));
            ev('wme-data-model-objects-removed', modele('retires'));
        } catch (e) { log('suivi des segments : ' + e.message); }

        planifier(0);
        log('v' + VERSION + ' prêt — langue ' + _lang);
    };

    const lancer = () => { init().catch(e => log('démarrage : ' + e.message)); };
    (() => {
        let lance = false;
        const go = () => { if (lance) return; lance = true; clearInterval(minuterie); Promise.resolve(pw.SDK_INITIALIZED).then(lancer); };
        const pret = () => !!(pw.SDK_INITIALIZED || adaptateur.sdkPret());
        const minuterie = setInterval(() => { if (pret()) go(); }, 300);
        if (pret()) go();
        document.addEventListener('wme-initialized', go, { once: true });
        document.addEventListener('wme-ready', go, { once: true });
    })();

})();
