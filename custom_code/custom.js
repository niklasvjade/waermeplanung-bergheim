// qgis2web custom JavaScript. Loaded after the generated map scripts.

// Transparenzregler für jeden Layer in der Legende (einklappbar).
// Der Layerswitcher setzt jedem Listenelement eine Referenz auf seinen Layer (li._lyr).
(function () {
    // Layer ist nur dann "an", wenn er selbst und alle Gruppen darüber eingeschaltet sind.
    function isLayerOn(li) {
        if (!li._lyr.getVisible()) return false;
        var parent = li.parentElement;
        while (parent) {
            if (parent.classList && parent.classList.contains('group')) {
                var box = parent.querySelector(':scope > input[type=checkbox]');
                if (box && !box.checked && !box.indeterminate) return false;
            }
            parent = parent.parentElement;
        }
        return true;
    }

    // Überschrift "Legende" oben im Panel (wird beim Neuzeichnen der Liste neu gesetzt)
    function addLegendHeading(panel) {
        if (panel.querySelector('.legend-heading')) return;
        var h = document.createElement('div');
        h.className = 'legend-heading';
        h.textContent = 'Legende';
        panel.insertBefore(h, panel.firstChild);
    }

    function addOpacitySliders() {
        var panel = document.querySelector('.layer-switcher .panel');
        if (!panel) return;
        addLegendHeading(panel);
        panel.querySelectorAll('li.layer').forEach(function (li) {
            if (!li._lyr) return;
            // Basemap: nicht in der Legende, bleibt immer im Hintergrund eingeschaltet
            if (li._lyr === window.lyr_basemapdeWebRasterFarbe_0) {
                li.style.display = 'none';
                return;
            }
            // Verwaltungsgrenze: kein Transparenzregler
            if (li._lyr === window.lyr_VerwaltungsgrenzeStadtBergheim_47) return;
            if (li.querySelector('.layer-opacity')) return;
            if (!isLayerOn(li)) return; // Transparenz nur bei eingeschaltetem Layer
            var lyr = li._lyr;

            var wrap = document.createElement('div');
            wrap.className = 'layer-opacity' + (lyr._opacityOpen ? ' is-open' : '');

            var toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'layer-opacity-toggle';
            toggle.textContent = 'Transparenz ' + (lyr._opacityOpen ? '▾' : '▸');
            toggle.title = 'Transparenz ein- oder ausklappen';
            toggle.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                lyr._opacityOpen = !lyr._opacityOpen;
                wrap.classList.toggle('is-open', lyr._opacityOpen);
                toggle.textContent = 'Transparenz ' + (lyr._opacityOpen ? '▾' : '▸');
            });

            var slider = document.createElement('input');
            slider.type = 'range';
            slider.min = 0;
            slider.max = 100;
            slider.step = 5;
            slider.value = Math.round(lyr.getOpacity() * 100);
            slider.title = 'Transparenz';
            slider.className = 'layer-opacity-slider';
            slider.addEventListener('input', function (e) {
                lyr.setOpacity(e.target.value / 100);
            });
            slider.addEventListener('click', function (e) { e.stopPropagation(); });

            wrap.appendChild(toggle);
            wrap.appendChild(slider);
            li.appendChild(wrap);
        });
    }
    if (typeof layerSwitcher !== 'undefined') {
        // Der Layerswitcher feuert 'rendercomplete' beim Neuzeichnen am Panel-Element
        // (z.B. nach jedem Klick auf eine Checkbox), nicht am Control.
        layerSwitcher.panel.addEventListener('rendercomplete', addOpacitySliders);
        layerSwitcher.on('rendercomplete', addOpacitySliders);
        addOpacitySliders();
    }
})();


// ---- Daten erst laden, wenn der Layer eingeschaltet wird ----
// index.html enthält für diese Layer nur einen leeren Platzhalter (json_NAME).
// Beim Einschalten wird die echte Datei layers/NAME.js nachgeladen und die Features gesetzt.
var LAZY_LAYERS = [
    "AnzahlGebudeEnergietrgerauswertung_28",
    "AnzahlGebude_29",
    "AnzahlObjekteentlangWrmelinie_1",
    "AnzahlStockwerke_12",
    "AnzahlbeheizterGebude_30",
    "ErneuerbareEnergien_22",
    "Fernwrme_23",
    "Gas_26",
    "GebudeStadtteil_6",
    "GebudeanzahlnachStadtteil_14",
    "GebudenachBeheizung_5",
    "Gebudenutzung_4",
    "Gebudesektor_9",
    "Gesamtmodernisierungspotenzial_37",
    "GesamtwrmebedarfinklgewerblProzesswrme_2",
    "Hauptenergietrger_27",
    "Hhem_11",
    "Holz_21",
    "Kohle_20",
    "MitteltiefengeothermieEnergiemengeinGWh_35",
    "MitteltiefengeothermieEnergiemengeinkWh2045_31",
    "MitteltiefengeothermieEnergiemengeinkWh_32",
    "MitteltiefengeothermieLeistunginMW_36",
    "Modernisierungsbedarf_39",
    "NutzbareFlche_17",
    "Nutzflche_7",
    "OberflchennaheGeothermieEnergiemengeinkWh2045_33",
    "OberflchennaheGeothermieEnergiemengeinkWh_34",
    "PVPotenzialinstallierbareLeistungkW_42",
    "PVPotenzialjhrlicherStromertrag_41",
    "PVPotenzialnutzbareDachflchem_40",
    "RealisierungschanceModernisierung_38",
    "SolarthermiepotenzialFlur_18",
    "SpezifischerWrmebedarfObjektebeneRWWW_10",
    "Strom_24",
    "WohngebudeNichtwohngebude_8",
    "Wrmebedarf2025_45",
    "Wrmebedarf2035_44",
    "Wrmebedarf2045_43",
    "WrmebedarfObjektebeneRWWW_13",
    "WrmebedarfStadtteil_16",
    "Wrmeliniendichte_3",
    "geschtzteEinwohnerzahljeGebude_15",
    "l_25",
    "unbekannt_19"
];
(function () {
    function loadLayerData(name) {
        var lyr = window['lyr_' + name];
        if (!lyr || lyr._dataState) return;
        lyr._dataState = 'loading';
        var s = document.createElement('script');
        s.src = 'layers/' + name + '.js';
        s.onload = function () {
            var data = window['json_' + name];
            var feats = new ol.format.GeoJSON().readFeatures(data, {
                dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'
            });
            lyr.getSource().addFeatures(feats);
            lyr._dataState = 'loaded';
        };
        s.onerror = function () {
            lyr._dataState = undefined;
            console.error('Layerdaten konnten nicht geladen werden: ' + name);
        };
        document.body.appendChild(s);
    }
    LAZY_LAYERS.forEach(function (name) {
        var lyr = window['lyr_' + name];
        if (!lyr) return;
        lyr.on('change:visible', function () {
            if (lyr.getVisible()) loadLayerData(name);
        });
        if (lyr.getVisible()) loadLayerData(name);
    });
})();
