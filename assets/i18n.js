/* English / French switch for the PlanktoScope mini tools.
 *
 * How it works
 * - English is the default. The choice is saved in the browser
 *   (localStorage) so it stays when you change page.
 * - ?lang=fr or ?lang=en in the address forces a language.
 * - Static text: put data-i18n="key" on the element (text),
 *   data-i18n-html (HTML), data-i18n-placeholder, data-i18n-title
 *   or data-i18n-alt (attributes).
 * - Text built by a page script: call I18N.t('key', {var: value}) and
 *   listen to the "langchange" event on document to redraw it.
 * - To add a language, add a block next to "en" and "fr" below and a
 *   button in LANGS.
 */
(function(){
  'use strict';

  const STORAGE_KEY = 'pstools-lang';
  const LANGS = [ { code: 'en', label: 'EN', name: 'English' },
                  { code: 'fr', label: 'FR', name: 'Français' },
                  { code: 'es', label: 'ES', name: 'Español' } ];
  const LOCALES = { en: 'en-US', fr: 'fr-FR', es: 'es-ES' };

  const DICT = {
    en: {
      // ---- shared ----
      'switch.label': 'Language',

      // ---- shared footer (site.js) ----
      'site.madeBy': 'made by',
      'site.docs': 'PlanktoScope documentation',
      'site.source': 'Source code',

      // ---- Home page (index.html) ----
      'home.pageTitle': 'PlanktoScope mini tools',
      'home.title': 'PlanktoScope mini tools',
      'home.subtitle': 'Small free tools for PlanktoScope users. They run in your browser, and nothing is uploaded.',
      'home.open': 'Open',
      'home.fc.desc': 'Compare photos of one sample at several focus depths, and zoom in to micrometer scale.',
      'home.fv.desc': 'Calculate the volume of water filtered by a plankton net, and the concentration factor of your sample.',
      'home.m.desc': 'Measure real distances on a PlanktoScope photo, calibrated for your objective.',
      'home.et.desc': 'Correct the metadata of an EcoTaxa export ZIP before you import it, and check the sample position on a map.',
      'home.tag.images': 'Images',
      'home.tag.sampling': 'Sampling',
      'home.tag.data': 'Data',

      // ---- Focus Comparator (index.html) ----
      'fc.title': 'PlanktoScope · Focus Comparator',
      'fc.subtitle': 'Compare different focus levels of your sample. Slide to scan through the depth of field, zoom in on a detail to examine it at micrometer scale.',
      'fc.series': 'Series',
      'fc.loading': 'Loading series…',
      'fc.imgAlt': 'Focus photo',
      'fc.zoom': 'Zoom',
      'fc.zoomIn': 'Zoom in',
      'fc.zoomOut': 'Zoom out',
      'fc.zoomReset': 'Reset view',
      'fc.hint': 'scroll or pinch = zoom · drag = pan',
      'fc.prev': 'Previous photo',
      'fc.next': 'Next photo',
      'fc.imageCount': 'image {i} / {n}',
      'fc.mag.high': 'High Mag. ({v} µm/px)',
      'fc.mag.med': 'Med Mag. ({v} µm/px)',
      'fc.mag.low': 'Low Mag. ({v} µm/px)',
      'fc.noSeries': 'No series found.<br>Add your images to <code>series/&lt;name&gt;__medmag/</code> (or highmag / lowmag) then run <code>generate_manifest.py</code>.',
      'fc.noManifest': 'Could not load <code>manifest.json</code>.<br>Did you run <code>generate_manifest.py</code>? If you are testing locally, serve the folder with a small HTTP server (see README) instead of opening the file directly.',
      'fc.footer': 'PlanktoScope · focus depth comparator',

      // ---- Measure Tool (measure.html) ----
      'm.pageTitle': 'PlanktoScope · Measure Tool',
      'm.title': 'PlanktoScope · Measure Tool',
      'm.subtitle': 'Load a photo and draw segments to measure real distances on your sample, calibrated for the objective you used.',
      'm.load': 'Load a photo',
      'm.noFile': 'No photo loaded',
      'm.objective': 'Objective',
      'm.high': 'High Mag ({v} µm/px)',
      'm.med': 'Med Mag ({v} µm/px)',
      'm.low': 'Low Mag ({v} µm/px)',
      'm.undo': 'Undo',
      'm.delete': 'Delete selection',
      'm.clear': 'Clear all',
      'm.export': 'Export image',
      'm.hint': '<b>Click</b> select or new segment &nbsp;·&nbsp; <b>Drag</b> move or stretch<br><b>Enter</b> confirm &nbsp;·&nbsp; <b>Right click</b> or <b>two fingers</b> pan and zoom',
      'm.empty': 'Load a photo to start measuring.',
      'm.confirmClear': 'Delete all segments?',
      'm.exportName': 'measurements',
      'm.exportCsv': 'Export CSV',
      'm.csvEmpty': 'Draw at least one segment before exporting.',

      // ---- Filtered Volume (filtered-volume.html) ----
      'fv.pageTitle': 'PlanktoScope · Filtered Water Volume',
      'fv.title': 'Filtered Water Volume',
      'fv.subtitle': 'Calculate the volume of water sampled by a plankton net tow, modeled as the cylinder described by the net opening over the tow length.',
      'fv.mode.speed': 'Speed & Time',
      'fv.mode.gps': 'Two GPS Points',
      'fv.mode.vertical': 'Vertical Net',
      'fv.mode.flow': 'Flowmeter',
      'fv.flowStart': 'Flowmeter count at start',
      'fv.flowEnd': 'Flowmeter count at end',
      'fv.flowCalib': 'Calibration',
      'fv.unit.counts': 'counts',
      'fv.unit.mPerCount': 'm per count',
      'fv.flowCalibHelp': 'Distance traveled by the net for one count. It comes from your flowmeter\'s calibration sheet.',
      'fv.err.counts': 'Enter both flowmeter counts.',
      'fv.err.countOrder': 'The end count must be greater than the start count.',
      'fv.err.calib': 'Enter a valid calibration (> 0 m per count).',
      'fv.res.flow': 'distance from the flowmeter: {l} m ({n} counts × {c} m)',
      'fv.copy': 'Copy result',
      'fv.copied': 'Copied',
      'fv.copyFailed': 'Copy blocked. Select the text by hand.',
      'fv.copyMode': 'Mode',
      'fv.err.latMax': 'Latitude goes from 0 to 90°.',
      'fv.err.lonMax': 'Longitude goes from 0 to 180°.',
      'fv.err.minSec': 'Minutes and seconds must be below 60.',
      'fv.map.title': 'Tow track',
      'fv.map.empty': 'Fill in both points to see the tow on the map.',
      'fv.map.start': 'Start',
      'fv.map.end': 'End',
      'fv.map.distance': 'straight-line distance {d} m',
      'fv.map.fit': 'Fit the track',
      'fv.diameter': 'Net opening diameter',
      'fv.speed': 'Towing speed',
      'fv.unit.knots': 'knots (kt)',
      'fv.duration': 'Tow duration',
      'fv.unit.minutes': 'minutes',
      'fv.unit.meters': 'meters',
      'fv.collected': 'Collected sample volume',
      'fv.eg': 'e.g. {v}',
      'fv.egOptional': 'e.g. 50 (optional)',
      'fv.calculate': 'Calculate Volume',
      'fv.coordFormat': 'Coordinate format',
      'fv.fmt.dd': 'Decimal degrees (DD)',
      'fv.fmt.ddm': 'Degrees decimal minutes (DDM)',
      'fv.fmt.dms': 'Degrees minutes seconds (DMS)',
      'fv.start': 'Start Point',
      'fv.end': 'End Point',
      'fv.lat': 'Latitude',
      'fv.lon': 'Longitude',
      'fv.deg': 'deg',
      'fv.min': 'min',
      'fv.sec': 'sec',
      'fv.dir.N': 'N', 'fv.dir.S': 'S', 'fv.dir.E': 'E', 'fv.dir.W': 'W',
      'fv.depthMin': 'Minimum depth',
      'fv.depthMax': 'Maximum depth',
      'fv.footer': 'V = π · (D/2)² · L · cylinder equivalent to the net tow',
      'fv.plankton': 'plankton',
      'fv.err.diameter': 'Enter a valid net diameter (> 0 cm).',
      'fv.err.speed': 'Enter a valid towing speed (> 0 knot).',
      'fv.err.duration': 'Enter a valid tow duration (> 0 minute).',
      'fv.err.coords': 'Fill in the 4 GPS coordinates for both points.',
      'fv.err.range': 'Coordinates out of range (latitude ±90°, longitude ±180°).',
      'fv.err.same': 'Both points are identical, so the distance is zero.',
      'fv.err.depths': 'Enter both minimum and maximum depths.',
      'fv.err.positive': 'Depths must be positive (0 = surface).',
      'fv.err.order': 'Maximum depth must be greater than minimum depth.',
      'fv.res.volume': 'Filtered Water Volume',
      'fv.res.ie': 'i.e. {v} m³',
      'fv.res.factor': 'Concentration Factor',
      'fv.res.factorDetail': '1 mL of sample represents {f} mL of filtered water ({filtered} mL filtered ÷ {collected} mL collected)',
      'fv.res.towLength': 'tow length: {l} m ({s} m/s × {t} s)',
      'fv.res.area': 'opening area: {a} m²',
      'fv.res.distance': 'distance traveled (Haversine): {l} m',
      'fv.res.column': 'sampled water column: {l} m (from {a} m to {b} m depth)',

      // ---- EcoTaxa Editor (ecotaxa-editor.html) ----
      'et.pageTitle': 'PlanktoScope · EcoTaxa Metadata Editor',
      'et.title': 'PlanktoScope · EcoTaxa Metadata Editor',
      'et.subtitle': 'Load a segmentation export (images + EcoTaxa TSV), review and correct the shared sample and acquisition metadata, browse every detected object, and export a corrected ZIP. Everything runs in your browser. Nothing is uploaded.',
      'et.drop': 'Drop an EcoTaxa export ZIP here, or click to browse',
      'et.dropSub': 'Images + one .tsv metadata file, exactly as exported by the PlanktoScope segmentation pipeline',
      'et.reload': 'Load another ZIP',
      'et.export': 'Export corrected ZIP',
      'et.building': 'Building ZIP…',
      'et.gallery': 'Object gallery',
      'et.gallerySub': 'Click any object to view its full metadata and a calibrated scale bar',
      'et.search': 'Search by object id…',
      'et.loadMore': 'Load more objects',
      'et.close': 'Close',
      'et.objectAlt': 'Object',
      'et.sampleAcq': 'Sample & acquisition',
      'et.sharedEditable': 'shared · editable',
      'et.measurements': 'Object measurements',
      'et.readOnly': 'read-only',
      'et.identifiers': 'Identifiers',
      'et.reading': 'Reading {name}…',
      'et.noTsv': 'No .tsv file found in this ZIP.',
      'et.noImages': 'No image files found in this ZIP.',
      'et.parsing': 'Parsing metadata ({n} images found)…',
      'et.decoding': 'Decoding images…',
      'et.cantRead': 'Could not read this ZIP: {msg}',
      'et.summary': '{n} objects · {c} metadata columns · {file}',
      'et.objectiveLabel': 'Objective (sets pixel calibration)',
      'et.chooseOverride': 'Choose to override',
      'et.high': 'High Mag ({v} µm/px)',
      'et.med': 'Med Mag ({v} µm/px)',
      'et.low': 'Low Mag ({v} µm/px)',
      'et.count.one': '{n} object',
      'et.count.many': '{n} objects',
      'et.exportFailed': 'Export failed: {msg}',
      'et.multiSample': 'This ZIP holds {n} different sample_id values. Editing this field gives them all the new value.',
      'et.mapTitle': 'Sample position',
      'et.mapInvalid': 'Enter a valid latitude (−90 to 90) and longitude (−180 to 180) to see the position.',
      'et.mapCenter': 'Center the map on the sample'
    },

    fr: {
      'switch.label': 'Langue',

      'site.madeBy': 'fait par',
      'site.docs': 'Documentation PlanktoScope',
      'site.source': 'Code source',

      'home.pageTitle': 'PlanktoScope mini tools',
      'home.title': 'PlanktoScope mini tools',
      'home.subtitle': 'Des petits outils gratuits pour les utilisateurs du PlanktoScope. Ils fonctionnent dans votre navigateur, et rien n\'est envoyé.',
      'home.open': 'Ouvrir',
      'home.fc.desc': 'Comparez les photos d\'un même échantillon à plusieurs profondeurs de mise au point, et zoomez jusqu\'au micromètre.',
      'home.fv.desc': 'Calculez le volume d\'eau filtré par un filet à plancton, et le facteur de concentration de votre échantillon.',
      'home.m.desc': 'Mesurez des distances réelles sur une photo du PlanktoScope, calibrées pour votre objectif.',
      'home.et.desc': 'Corrigez les métadonnées d\'un ZIP exporté pour EcoTaxa avant de l\'importer, et vérifiez la position de l\'échantillon sur une carte.',
      'home.tag.images': 'Images',
      'home.tag.sampling': 'Prélèvement',
      'home.tag.data': 'Données',

      'fc.title': 'PlanktoScope · Comparateur de mise au point',
      'fc.subtitle': 'Comparez plusieurs niveaux de mise au point de votre échantillon. Faites glisser le curseur pour parcourir la profondeur de champ, et zoomez sur un détail pour l\'examiner à l\'échelle du micromètre.',
      'fc.series': 'Série',
      'fc.loading': 'Chargement des séries…',
      'fc.imgAlt': 'Photo de mise au point',
      'fc.zoom': 'Zoom',
      'fc.zoomIn': 'Zoomer',
      'fc.zoomOut': 'Dézoomer',
      'fc.zoomReset': 'Revenir à la vue entière',
      'fc.hint': 'molette ou pincer = zoom · glisser = déplacer',
      'fc.prev': 'Photo précédente',
      'fc.next': 'Photo suivante',
      'fc.imageCount': 'image {i} / {n}',
      'fc.mag.high': 'High Mag. ({v} µm/px)',
      'fc.mag.med': 'Med Mag. ({v} µm/px)',
      'fc.mag.low': 'Low Mag. ({v} µm/px)',
      'fc.noSeries': 'Aucune série trouvée.<br>Ajoutez vos images dans <code>series/&lt;nom&gt;__medmag/</code> (ou highmag / lowmag), puis lancez <code>generate_manifest.py</code>.',
      'fc.noManifest': 'Impossible de charger <code>manifest.json</code>.<br>Avez-vous lancé <code>generate_manifest.py</code> ? Pour tester sur votre ordinateur, servez le dossier avec un petit serveur HTTP (voir le README) au lieu d\'ouvrir le fichier directement.',
      'fc.footer': 'PlanktoScope · comparateur de mise au point',

      'm.pageTitle': 'PlanktoScope · Outil de mesure',
      'm.title': 'PlanktoScope · Outil de mesure',
      'm.subtitle': 'Chargez une photo et tracez des segments pour mesurer des distances réelles sur votre échantillon, calibrées selon l\'objectif utilisé.',
      'm.load': 'Charger une photo',
      'm.noFile': 'Aucune photo chargée',
      'm.objective': 'Objectif',
      'm.high': 'High Mag ({v} µm/px)',
      'm.med': 'Med Mag ({v} µm/px)',
      'm.low': 'Low Mag ({v} µm/px)',
      'm.undo': 'Annuler',
      'm.delete': 'Supprimer la sélection',
      'm.clear': 'Tout effacer',
      'm.export': 'Exporter l\'image',
      'm.hint': '<b>Clic</b> sélectionner ou nouveau segment &nbsp;·&nbsp; <b>Glisser</b> déplacer ou étirer<br><b>Entrée</b> valider &nbsp;·&nbsp; <b>Clic droit</b> ou <b>deux doigts</b> déplacer et zoomer',
      'm.empty': 'Chargez une photo pour commencer à mesurer.',
      'm.confirmClear': 'Effacer tous les segments ?',
      'm.exportName': 'mesures',
      'm.exportCsv': 'Exporter en CSV',
      'm.csvEmpty': 'Tracez au moins un segment avant d\'exporter.',

      'fv.pageTitle': 'PlanktoScope · Volume d\'eau filtré',
      'fv.title': 'Volume d\'eau filtré',
      'fv.subtitle': 'Calculez le volume d\'eau échantillonné par un trait de filet à plancton. Il est modélisé comme le cylindre décrit par l\'ouverture du filet sur la longueur du trait.',
      'fv.mode.speed': 'Vitesse et durée',
      'fv.mode.gps': 'Deux points GPS',
      'fv.mode.vertical': 'Filet vertical',
      'fv.mode.flow': 'Débitmètre',
      'fv.flowStart': 'Compteur du débitmètre au départ',
      'fv.flowEnd': 'Compteur du débitmètre à l\'arrivée',
      'fv.flowCalib': 'Étalonnage',
      'fv.unit.counts': 'tours',
      'fv.unit.mPerCount': 'm par tour',
      'fv.flowCalibHelp': 'Distance parcourue par le filet pour un tour de compteur. Elle figure sur la fiche d\'étalonnage de votre débitmètre.',
      'fv.err.counts': 'Entrez les deux valeurs du compteur.',
      'fv.err.countOrder': 'Le compteur d\'arrivée doit être plus grand que celui du départ.',
      'fv.err.calib': 'Entrez un étalonnage valide (> 0 m par tour).',
      'fv.res.flow': 'distance mesurée par le débitmètre {l} m ({n} tours × {c} m)',
      'fv.copy': 'Copier le résultat',
      'fv.copied': 'Copié',
      'fv.copyFailed': 'Copie bloquée. Sélectionnez le texte à la main.',
      'fv.copyMode': 'Mode',
      'fv.err.latMax': 'La latitude va de 0 à 90°.',
      'fv.err.lonMax': 'La longitude va de 0 à 180°.',
      'fv.err.minSec': 'Les minutes et les secondes doivent être inférieures à 60.',
      'fv.map.title': 'Trajet du trait',
      'fv.map.empty': 'Remplissez les deux points pour voir le trait sur la carte.',
      'fv.map.start': 'Départ',
      'fv.map.end': 'Arrivée',
      'fv.map.distance': 'distance en ligne droite {d} m',
      'fv.map.fit': 'Recadrer sur le trait',
      'fv.diameter': 'Diamètre d\'ouverture du filet',
      'fv.speed': 'Vitesse de traîne',
      'fv.unit.knots': 'nœuds (kt)',
      'fv.duration': 'Durée du trait',
      'fv.unit.minutes': 'minutes',
      'fv.unit.meters': 'mètres',
      'fv.collected': 'Volume d\'échantillon collecté',
      'fv.eg': 'ex. {v}',
      'fv.egOptional': 'ex. 50 (facultatif)',
      'fv.calculate': 'Calculer le volume',
      'fv.coordFormat': 'Format des coordonnées',
      'fv.fmt.dd': 'Degrés décimaux (DD)',
      'fv.fmt.ddm': 'Degrés et minutes décimales (DDM)',
      'fv.fmt.dms': 'Degrés, minutes, secondes (DMS)',
      'fv.start': 'Point de départ',
      'fv.end': 'Point d\'arrivée',
      'fv.lat': 'Latitude',
      'fv.lon': 'Longitude',
      'fv.deg': 'deg',
      'fv.min': 'min',
      'fv.sec': 'sec',
      'fv.dir.N': 'N', 'fv.dir.S': 'S', 'fv.dir.E': 'E', 'fv.dir.W': 'O',
      'fv.depthMin': 'Profondeur minimale',
      'fv.depthMax': 'Profondeur maximale',
      'fv.footer': 'V = π · (D/2)² · L · cylindre équivalent au trait de filet',
      'fv.plankton': 'plancton',
      'fv.err.diameter': 'Entrez un diamètre de filet valide (> 0 cm).',
      'fv.err.speed': 'Entrez une vitesse de traîne valide (> 0 nœud).',
      'fv.err.duration': 'Entrez une durée de trait valide (> 0 minute).',
      'fv.err.coords': 'Remplissez les 4 coordonnées GPS des deux points.',
      'fv.err.range': 'Coordonnées hors limites (latitude ±90°, longitude ±180°).',
      'fv.err.same': 'Les deux points sont identiques, la distance est donc nulle.',
      'fv.err.depths': 'Entrez la profondeur minimale et la profondeur maximale.',
      'fv.err.positive': 'Les profondeurs doivent être positives (0 = surface).',
      'fv.err.order': 'La profondeur maximale doit être plus grande que la profondeur minimale.',
      'fv.res.volume': 'Volume d\'eau filtré',
      'fv.res.ie': 'soit {v} m³',
      'fv.res.factor': 'Facteur de concentration',
      'fv.res.factorDetail': '1 mL d\'échantillon représente {f} mL d\'eau filtrée ({filtered} mL filtrés ÷ {collected} mL collectés)',
      'fv.res.towLength': 'longueur du trait {l} m ({s} m/s × {t} s)',
      'fv.res.area': 'surface d\'ouverture {a} m²',
      'fv.res.distance': 'distance parcourue (formule de Haversine) {l} m',
      'fv.res.column': 'colonne d\'eau échantillonnée {l} m (de {a} m à {b} m de profondeur)',

      'et.pageTitle': 'PlanktoScope · Éditeur de métadonnées EcoTaxa',
      'et.title': 'PlanktoScope · Éditeur de métadonnées EcoTaxa',
      'et.subtitle': 'Chargez un export de segmentation (images + TSV EcoTaxa), vérifiez et corrigez les métadonnées communes d\'échantillon et d\'acquisition, parcourez chaque objet détecté, puis exportez un ZIP corrigé. Tout se passe dans votre navigateur. Rien n\'est envoyé.',
      'et.drop': 'Déposez ici un ZIP exporté pour EcoTaxa, ou cliquez pour le choisir',
      'et.dropSub': 'Les images et un fichier .tsv de métadonnées, tels qu\'exportés par la segmentation du PlanktoScope',
      'et.reload': 'Charger un autre ZIP',
      'et.export': 'Exporter le ZIP corrigé',
      'et.building': 'Création du ZIP…',
      'et.gallery': 'Galerie des objets',
      'et.gallerySub': 'Cliquez sur un objet pour voir toutes ses métadonnées et une barre d\'échelle calibrée',
      'et.search': 'Rechercher un identifiant d\'objet…',
      'et.loadMore': 'Afficher plus d\'objets',
      'et.close': 'Fermer',
      'et.objectAlt': 'Objet',
      'et.sampleAcq': 'Échantillon et acquisition',
      'et.sharedEditable': 'commun · modifiable',
      'et.measurements': 'Mesures de l\'objet',
      'et.readOnly': 'lecture seule',
      'et.identifiers': 'Identifiants',
      'et.reading': 'Lecture de {name}…',
      'et.noTsv': 'Aucun fichier .tsv dans ce ZIP.',
      'et.noImages': 'Aucune image dans ce ZIP.',
      'et.parsing': 'Lecture des métadonnées ({n} images trouvées)…',
      'et.decoding': 'Décodage des images…',
      'et.cantRead': 'Impossible de lire ce ZIP. {msg}',
      'et.summary': '{n} objets · {c} colonnes de métadonnées · {file}',
      'et.objectiveLabel': 'Objectif (règle la calibration des pixels)',
      'et.chooseOverride': 'Choisir pour remplacer',
      'et.high': 'High Mag ({v} µm/px)',
      'et.med': 'Med Mag ({v} µm/px)',
      'et.low': 'Low Mag ({v} µm/px)',
      'et.count.one': '{n} objet',
      'et.count.many': '{n} objets',
      'et.exportFailed': 'L\'export a échoué. {msg}',
      'et.multiSample': 'Ce ZIP contient {n} valeurs différentes de sample_id. Modifier ce champ leur donne à toutes la nouvelle valeur.',
      'et.mapTitle': 'Position de l\'échantillon',
      'et.mapInvalid': 'Entrez une latitude (−90 à 90) et une longitude (−180 à 180) valides pour voir la position.',
      'et.mapCenter': 'Recentrer la carte sur l\'échantillon'
    },

    es: {
      'switch.label': 'Idioma',

      'site.madeBy': 'hecho por',
      'site.docs': 'Documentación del PlanktoScope',
      'site.source': 'Código fuente',

      'home.pageTitle': 'PlanktoScope mini tools',
      'home.title': 'PlanktoScope mini tools',
      'home.subtitle': 'Pequeñas herramientas gratuitas para usuarios del PlanktoScope. Funcionan en su navegador y no se envía nada.',
      'home.open': 'Abrir',
      'home.fc.desc': 'Compare fotos de una misma muestra a varias profundidades de enfoque y amplíe hasta la escala del micrómetro.',
      'home.fv.desc': 'Calcule el volumen de agua filtrado por una red de plancton y el factor de concentración de su muestra.',
      'home.m.desc': 'Mida distancias reales en una foto del PlanktoScope, calibradas para su objetivo.',
      'home.et.desc': 'Corrija los metadatos de un ZIP exportado para EcoTaxa antes de importarlo y verifique la posición de la muestra en un mapa.',
      'home.tag.images': 'Imágenes',
      'home.tag.sampling': 'Muestreo',
      'home.tag.data': 'Datos',

      'fc.title': 'PlanktoScope · Comparador de enfoque',
      'fc.subtitle': 'Compare varios niveles de enfoque de su muestra. Deslice el cursor para recorrer la profundidad de campo y amplíe un detalle para examinarlo a escala del micrómetro.',
      'fc.series': 'Serie',
      'fc.loading': 'Cargando series…',
      'fc.imgAlt': 'Foto de enfoque',
      'fc.zoom': 'Zoom',
      'fc.zoomIn': 'Acercar',
      'fc.zoomOut': 'Alejar',
      'fc.zoomReset': 'Volver a la vista completa',
      'fc.hint': 'rueda o pellizco = zoom · arrastrar = mover',
      'fc.prev': 'Foto anterior',
      'fc.next': 'Foto siguiente',
      'fc.imageCount': 'imagen {i} / {n}',
      'fc.mag.high': 'High Mag. ({v} µm/px)',
      'fc.mag.med': 'Med Mag. ({v} µm/px)',
      'fc.mag.low': 'Low Mag. ({v} µm/px)',
      'fc.noSeries': 'No se encontró ninguna serie.<br>Añada sus imágenes en <code>series/&lt;nombre&gt;__medmag/</code> (o highmag / lowmag) y luego ejecute <code>generate_manifest.py</code>.',
      'fc.noManifest': 'No se pudo cargar <code>manifest.json</code>.<br>¿Ejecutó <code>generate_manifest.py</code>? Para probar en su ordenador, sirva la carpeta con un pequeño servidor HTTP (ver el README) en lugar de abrir el archivo directamente.',
      'fc.footer': 'PlanktoScope · comparador de enfoque',

      'm.pageTitle': 'PlanktoScope · Herramienta de medición',
      'm.title': 'PlanktoScope · Herramienta de medición',
      'm.subtitle': 'Cargue una foto y trace segmentos para medir distancias reales en su muestra, calibradas según el objetivo utilizado.',
      'm.load': 'Cargar una foto',
      'm.noFile': 'Ninguna foto cargada',
      'm.objective': 'Objetivo',
      'm.high': 'High Mag ({v} µm/px)',
      'm.med': 'Med Mag ({v} µm/px)',
      'm.low': 'Low Mag ({v} µm/px)',
      'm.undo': 'Deshacer',
      'm.delete': 'Borrar la selección',
      'm.clear': 'Borrar todo',
      'm.export': 'Exportar la imagen',
      'm.hint': '<b>Clic</b> seleccionar o nuevo segmento &nbsp;·&nbsp; <b>Arrastrar</b> mover o estirar<br><b>Intro</b> validar &nbsp;·&nbsp; <b>Clic derecho</b> o <b>dos dedos</b> mover y ampliar',
      'm.empty': 'Cargue una foto para empezar a medir.',
      'm.confirmClear': '¿Borrar todos los segmentos?',
      'm.exportName': 'mediciones',
      'm.exportCsv': 'Exportar en CSV',
      'm.csvEmpty': 'Trace al menos un segmento antes de exportar.',

      'fv.pageTitle': 'PlanktoScope · Volumen de agua filtrado',
      'fv.title': 'Volumen de agua filtrado',
      'fv.subtitle': 'Calcule el volumen de agua muestreado por un arrastre de red de plancton. Se modela como el cilindro que describe la boca de la red a lo largo del arrastre.',
      'fv.mode.speed': 'Velocidad y tiempo',
      'fv.mode.gps': 'Dos puntos GPS',
      'fv.mode.vertical': 'Red vertical',
      'fv.mode.flow': 'Flujómetro',
      'fv.flowStart': 'Lectura del flujómetro al inicio',
      'fv.flowEnd': 'Lectura del flujómetro al final',
      'fv.flowCalib': 'Calibración',
      'fv.unit.counts': 'cuentas',
      'fv.unit.mPerCount': 'm por cuenta',
      'fv.flowCalibHelp': 'Distancia recorrida por la red por cada cuenta. Figura en la hoja de calibración de su flujómetro.',
      'fv.err.counts': 'Introduzca las dos lecturas del flujómetro.',
      'fv.err.countOrder': 'La lectura final debe ser mayor que la inicial.',
      'fv.err.calib': 'Introduzca una calibración válida (> 0 m por cuenta).',
      'fv.res.flow': 'distancia medida por el flujómetro {l} m ({n} cuentas × {c} m)',
      'fv.copy': 'Copiar el resultado',
      'fv.copied': 'Copiado',
      'fv.copyFailed': 'Copia bloqueada. Seleccione el texto a mano.',
      'fv.copyMode': 'Modo',
      'fv.err.latMax': 'La latitud va de 0 a 90°.',
      'fv.err.lonMax': 'La longitud va de 0 a 180°.',
      'fv.err.minSec': 'Los minutos y los segundos deben ser menores que 60.',
      'fv.map.title': 'Trayecto del arrastre',
      'fv.map.empty': 'Complete los dos puntos para ver el arrastre en el mapa.',
      'fv.map.start': 'Inicio',
      'fv.map.end': 'Final',
      'fv.map.distance': 'distancia en línea recta {d} m',
      'fv.map.fit': 'Encuadrar el trayecto',
      'fv.diameter': 'Diámetro de la boca de la red',
      'fv.speed': 'Velocidad de arrastre',
      'fv.unit.knots': 'nudos (kt)',
      'fv.duration': 'Duración del arrastre',
      'fv.unit.minutes': 'minutos',
      'fv.unit.meters': 'metros',
      'fv.collected': 'Volumen de muestra recogido',
      'fv.eg': 'ej. {v}',
      'fv.egOptional': 'ej. 50 (opcional)',
      'fv.calculate': 'Calcular el volumen',
      'fv.coordFormat': 'Formato de coordenadas',
      'fv.fmt.dd': 'Grados decimales (DD)',
      'fv.fmt.ddm': 'Grados y minutos decimales (DDM)',
      'fv.fmt.dms': 'Grados, minutos, segundos (DMS)',
      'fv.start': 'Punto de inicio',
      'fv.end': 'Punto final',
      'fv.lat': 'Latitud',
      'fv.lon': 'Longitud',
      'fv.deg': 'grad',
      'fv.min': 'min',
      'fv.sec': 'seg',
      'fv.dir.N': 'N', 'fv.dir.S': 'S', 'fv.dir.E': 'E', 'fv.dir.W': 'O',
      'fv.depthMin': 'Profundidad mínima',
      'fv.depthMax': 'Profundidad máxima',
      'fv.footer': 'V = π · (D/2)² · L · cilindro equivalente al arrastre de la red',
      'fv.plankton': 'plancton',
      'fv.err.diameter': 'Introduzca un diámetro de red válido (> 0 cm).',
      'fv.err.speed': 'Introduzca una velocidad de arrastre válida (> 0 nudo).',
      'fv.err.duration': 'Introduzca una duración de arrastre válida (> 0 minuto).',
      'fv.err.coords': 'Complete las 4 coordenadas GPS de los dos puntos.',
      'fv.err.range': 'Coordenadas fuera de rango (latitud ±90°, longitud ±180°).',
      'fv.err.same': 'Los dos puntos son idénticos, así que la distancia es cero.',
      'fv.err.depths': 'Introduzca la profundidad mínima y la máxima.',
      'fv.err.positive': 'Las profundidades deben ser positivas (0 = superficie).',
      'fv.err.order': 'La profundidad máxima debe ser mayor que la mínima.',
      'fv.res.volume': 'Volumen de agua filtrado',
      'fv.res.ie': 'es decir {v} m³',
      'fv.res.factor': 'Factor de concentración',
      'fv.res.factorDetail': '1 mL de muestra representa {f} mL de agua filtrada ({filtered} mL filtrados ÷ {collected} mL recogidos)',
      'fv.res.towLength': 'longitud del arrastre {l} m ({s} m/s × {t} s)',
      'fv.res.area': 'superficie de la boca {a} m²',
      'fv.res.distance': 'distancia recorrida (fórmula de Haversine) {l} m',
      'fv.res.column': 'columna de agua muestreada {l} m (de {a} m a {b} m de profundidad)',

      'et.pageTitle': 'PlanktoScope · Editor de metadatos EcoTaxa',
      'et.title': 'PlanktoScope · Editor de metadatos EcoTaxa',
      'et.subtitle': 'Cargue una exportación de segmentación (imágenes + TSV de EcoTaxa), revise y corrija los metadatos comunes de muestra y adquisición, recorra cada objeto detectado y exporte un ZIP corregido. Todo funciona en su navegador. No se envía nada.',
      'et.drop': 'Suelte aquí un ZIP exportado para EcoTaxa, o haga clic para elegirlo',
      'et.dropSub': 'Las imágenes y un archivo .tsv de metadatos, tal como los exporta la segmentación del PlanktoScope',
      'et.reload': 'Cargar otro ZIP',
      'et.export': 'Exportar el ZIP corregido',
      'et.building': 'Creando el ZIP…',
      'et.gallery': 'Galería de objetos',
      'et.gallerySub': 'Haga clic en un objeto para ver todos sus metadatos y una barra de escala calibrada',
      'et.search': 'Buscar un identificador de objeto…',
      'et.loadMore': 'Mostrar más objetos',
      'et.close': 'Cerrar',
      'et.objectAlt': 'Objeto',
      'et.sampleAcq': 'Muestra y adquisición',
      'et.sharedEditable': 'común · editable',
      'et.measurements': 'Medidas del objeto',
      'et.readOnly': 'solo lectura',
      'et.identifiers': 'Identificadores',
      'et.reading': 'Leyendo {name}…',
      'et.noTsv': 'No hay ningún archivo .tsv en este ZIP.',
      'et.noImages': 'No hay ninguna imagen en este ZIP.',
      'et.parsing': 'Leyendo los metadatos ({n} imágenes encontradas)…',
      'et.decoding': 'Decodificando las imágenes…',
      'et.cantRead': 'No se pudo leer este ZIP. {msg}',
      'et.summary': '{n} objetos · {c} columnas de metadatos · {file}',
      'et.objectiveLabel': 'Objetivo (fija la calibración de los píxeles)',
      'et.chooseOverride': 'Elegir para reemplazar',
      'et.high': 'High Mag ({v} µm/px)',
      'et.med': 'Med Mag ({v} µm/px)',
      'et.low': 'Low Mag ({v} µm/px)',
      'et.count.one': '{n} objeto',
      'et.count.many': '{n} objetos',
      'et.exportFailed': 'La exportación falló. {msg}',
      'et.multiSample': 'Este ZIP contiene {n} valores distintos de sample_id. Al modificar este campo, todos reciben el nuevo valor.',
      'et.mapTitle': 'Posición de la muestra',
      'et.mapInvalid': 'Introduzca una latitud (−90 a 90) y una longitud (−180 a 180) válidas para ver la posición.',
      'et.mapCenter': 'Centrar el mapa en la muestra'
    }
  };


  function readStored(){
    try { return localStorage.getItem(STORAGE_KEY); } catch(e){ return null; }
  }
  function store(code){
    try { localStorage.setItem(STORAGE_KEY, code); } catch(e){}
  }
  function isKnown(code){ return LANGS.some(l => l.code === code); }

  function detect(){
    let fromUrl = null;
    try { fromUrl = new URLSearchParams(location.search).get('lang'); } catch(e){}
    if(fromUrl && isKnown(fromUrl)){ store(fromUrl); return fromUrl; }
    const saved = readStored();
    if(saved && isKnown(saved)) return saved;
    return 'en';
  }

  let lang = detect();

  function t(key, vars){
    let s = (DICT[lang] && DICT[lang][key] !== undefined) ? DICT[lang][key]
          : (DICT.en[key] !== undefined ? DICT.en[key] : key);
    if(vars){
      s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    }
    return s;
  }

  function num(n, decimals){
    return Number(n).toLocaleString(LOCALES[lang] || 'en-US',
      { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }

  function apply(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    [['placeholder','data-i18n-placeholder'], ['title','data-i18n-title'],
     ['alt','data-i18n-alt'], ['aria-label','data-i18n-aria']].forEach(([attr, data]) => {
      document.querySelectorAll('[' + data + ']').forEach(el => {
        el.setAttribute(attr, t(el.getAttribute(data)));
      });
    });
    // data-i18n-vars="v=0.53" lets a static element pass values to its text
    document.querySelectorAll('[data-i18n-key][data-i18n-vars]').forEach(el => {
      const vars = {};
      el.getAttribute('data-i18n-vars').split(';').forEach(pair => {
        const i = pair.indexOf('=');
        if(i > 0){
          const k = pair.slice(0, i).trim();
          let v = pair.slice(i + 1).trim();
          if(/^-?\d+(\.\d+)?$/.test(v)) v = num(parseFloat(v), (v.split('.')[1] || '').length);
          vars[k] = v;
        }
      });
      el.textContent = t(el.getAttribute('data-i18n-key'), vars);
    });
    updateSwitch();
  }

  let switchEl = null;
  function updateSwitch(){
    if(!switchEl) return;
    switchEl.setAttribute('aria-label', t('switch.label'));
    switchEl.querySelectorAll('button').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
  }

  function buildSwitch(){
    const header = document.querySelector('header');
    if(!header || header.querySelector('.lang-switch')) return;
    switchEl = document.createElement('div');
    switchEl.className = 'lang-switch';
    switchEl.setAttribute('role', 'group');
    LANGS.forEach(l => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.lang = l.code;
      b.textContent = l.label;
      b.title = l.name;
      b.lang = l.code;
      b.addEventListener('click', () => setLang(l.code));
      switchEl.appendChild(b);
    });
    header.appendChild(switchEl);
  }

  function setLang(code){
    if(!isKnown(code) || code === lang) return;
    lang = code;
    store(code);
    apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  window.I18N = {
    t, num, setLang, apply,
    get lang(){ return lang; }
  };

  // Set <html lang> right away, then translate as soon as the page is built.
  document.documentElement.lang = lang;
  function init(){ buildSwitch(); apply(); }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
