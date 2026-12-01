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
