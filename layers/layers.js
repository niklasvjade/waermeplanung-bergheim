var wms_layers = [];

var lyr_basemapdeWebRasterFarbe_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://sgx.geodatenzentrum.de/wms_basemapde?Version%3D1.3.0",
                              attributions: ' ',
                              params: {
                                "LAYERS": "de_basemapde_web_raster_farbe",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'basemap.de Web Raster Farbe',
                            popuplayertitle: 'basemap.de Web Raster Farbe',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_basemapdeWebRasterFarbe_0, 0]);
var format_AnzahlObjekteentlangWrmelinie_1 = new ol.format.GeoJSON();
var features_AnzahlObjekteentlangWrmelinie_1 = format_AnzahlObjekteentlangWrmelinie_1.readFeatures(json_AnzahlObjekteentlangWrmelinie_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AnzahlObjekteentlangWrmelinie_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AnzahlObjekteentlangWrmelinie_1.addFeatures(features_AnzahlObjekteentlangWrmelinie_1);
var lyr_AnzahlObjekteentlangWrmelinie_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AnzahlObjekteentlangWrmelinie_1, 
                style: style_AnzahlObjekteentlangWrmelinie_1,
                popuplayertitle: 'Anzahl Objekte entlang Wärmelinie',
                interactive: true,
    title: 'Anzahl Objekte entlang Wärmelinie<br />\
    <img src="styles/legend/AnzahlObjekteentlangWrmelinie_1_0.png" /> 0 - 6 Objekte<br />\
    <img src="styles/legend/AnzahlObjekteentlangWrmelinie_1_1.png" /> 6 - 19 Objekte<br />\
    <img src="styles/legend/AnzahlObjekteentlangWrmelinie_1_2.png" /> 19 - 40 Objekte<br />\
    <img src="styles/legend/AnzahlObjekteentlangWrmelinie_1_3.png" /> 40 - 79 Objekte<br />\
    <img src="styles/legend/AnzahlObjekteentlangWrmelinie_1_4.png" /> 79 - 186 Objekte<br />' });
var format_GesamtwrmebedarfinklgewerblProzesswrme_2 = new ol.format.GeoJSON();
var features_GesamtwrmebedarfinklgewerblProzesswrme_2 = format_GesamtwrmebedarfinklgewerblProzesswrme_2.readFeatures(json_GesamtwrmebedarfinklgewerblProzesswrme_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GesamtwrmebedarfinklgewerblProzesswrme_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GesamtwrmebedarfinklgewerblProzesswrme_2.addFeatures(features_GesamtwrmebedarfinklgewerblProzesswrme_2);
var lyr_GesamtwrmebedarfinklgewerblProzesswrme_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GesamtwrmebedarfinklgewerblProzesswrme_2, 
                style: style_GesamtwrmebedarfinklgewerblProzesswrme_2,
                popuplayertitle: 'Gesamtwärmebedarf (inkl. gewerbl. Prozesswärme)',
                interactive: true,
    title: 'Gesamtwärmebedarf (inkl. gewerbl. Prozesswärme)<br />\
    <img src="styles/legend/GesamtwrmebedarfinklgewerblProzesswrme_2_0.png" /> 0 - 156552 kWh/a<br />\
    <img src="styles/legend/GesamtwrmebedarfinklgewerblProzesswrme_2_1.png" /> 156552 - 520840 kWh/a<br />\
    <img src="styles/legend/GesamtwrmebedarfinklgewerblProzesswrme_2_2.png" /> 520840 - 1415072 kWh/a<br />\
    <img src="styles/legend/GesamtwrmebedarfinklgewerblProzesswrme_2_3.png" /> 1415072 - 3587174 kWh/a<br />\
    <img src="styles/legend/GesamtwrmebedarfinklgewerblProzesswrme_2_4.png" /> 3587174 - 9045773 kWh/a<br />' });
var format_Wrmeliniendichte_3 = new ol.format.GeoJSON();
var features_Wrmeliniendichte_3 = format_Wrmeliniendichte_3.readFeatures(json_Wrmeliniendichte_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wrmeliniendichte_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wrmeliniendichte_3.addFeatures(features_Wrmeliniendichte_3);
var lyr_Wrmeliniendichte_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wrmeliniendichte_3, 
                style: style_Wrmeliniendichte_3,
                popuplayertitle: 'Wärmeliniendichte',
                interactive: true,
    title: 'Wärmeliniendichte<br />\
    <img src="styles/legend/Wrmeliniendichte_3_0.png" /> 0 - 1017 kWh/(m·a)<br />\
    <img src="styles/legend/Wrmeliniendichte_3_1.png" /> 1017 - 3062 kWh/(m·a)<br />\
    <img src="styles/legend/Wrmeliniendichte_3_2.png" /> 3062 - 8262 kWh/(m·a)<br />\
    <img src="styles/legend/Wrmeliniendichte_3_3.png" /> 8262 - 30157 kWh/(m·a)<br />\
    <img src="styles/legend/Wrmeliniendichte_3_4.png" /> 30157 - 94524 kWh/(m·a)<br />' });
var format_Gebudenutzung_4 = new ol.format.GeoJSON();
var features_Gebudenutzung_4 = format_Gebudenutzung_4.readFeatures(json_Gebudenutzung_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gebudenutzung_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gebudenutzung_4.addFeatures(features_Gebudenutzung_4);
var lyr_Gebudenutzung_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gebudenutzung_4, 
                style: style_Gebudenutzung_4,
                popuplayertitle: 'Gebäudenutzung',
                interactive: true,
    title: 'Gebäudenutzung<br />\
    <img src="styles/legend/Gebudenutzung_4_0.png" /> Wohnen<br />\
    <img src="styles/legend/Gebudenutzung_4_1.png" /> Freizeit, Sport und Kultur<br />\
    <img src="styles/legend/Gebudenutzung_4_2.png" /> Gewerbe und Industrie<br />\
    <img src="styles/legend/Gebudenutzung_4_3.png" /> Land- und Forstwirtschaft<br />\
    <img src="styles/legend/Gebudenutzung_4_4.png" /> Nebengebäude<br />\
    <img src="styles/legend/Gebudenutzung_4_5.png" /> Öffentliche und soziale Einrichtungen<br />\
    <img src="styles/legend/Gebudenutzung_4_6.png" /> Sonstige Nutzungen<br />\
    <img src="styles/legend/Gebudenutzung_4_7.png" /> Versorgung und technische Infrastruktur<br />' });
var format_GebudenachBeheizung_5 = new ol.format.GeoJSON();
var features_GebudenachBeheizung_5 = format_GebudenachBeheizung_5.readFeatures(json_GebudenachBeheizung_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GebudenachBeheizung_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GebudenachBeheizung_5.addFeatures(features_GebudenachBeheizung_5);
var lyr_GebudenachBeheizung_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GebudenachBeheizung_5, 
                style: style_GebudenachBeheizung_5,
                popuplayertitle: 'Gebäude nach Beheizung',
                interactive: true,
    title: 'Gebäude nach Beheizung<br />\
    <img src="styles/legend/GebudenachBeheizung_5_0.png" /> beheizt<br />\
    <img src="styles/legend/GebudenachBeheizung_5_1.png" /> nicht beheizt<br />' });
var format_GebudeStadtteil_6 = new ol.format.GeoJSON();
var features_GebudeStadtteil_6 = format_GebudeStadtteil_6.readFeatures(json_GebudeStadtteil_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GebudeStadtteil_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GebudeStadtteil_6.addFeatures(features_GebudeStadtteil_6);
var lyr_GebudeStadtteil_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GebudeStadtteil_6, 
                style: style_GebudeStadtteil_6,
                popuplayertitle: 'Gebäude (Stadtteil)',
                interactive: true,
    title: 'Gebäude (Stadtteil)<br />\
    <img src="styles/legend/GebudeStadtteil_6_0.png" /> Bergheim-Mitte<br />\
    <img src="styles/legend/GebudeStadtteil_6_1.png" /> Glesch<br />\
    <img src="styles/legend/GebudeStadtteil_6_2.png" /> Kenten<br />\
    <img src="styles/legend/GebudeStadtteil_6_3.png" /> Niederaußem + Auenheim<br />\
    <img src="styles/legend/GebudeStadtteil_6_4.png" /> Oberaußem<br />\
    <img src="styles/legend/GebudeStadtteil_6_5.png" /> Paffendorf<br />\
    <img src="styles/legend/GebudeStadtteil_6_6.png" /> Quadrath-Ichendorf + Ahe<br />\
    <img src="styles/legend/GebudeStadtteil_6_7.png" /> Rheidt-Hüchelhoven, Büsdorf, Fliesteden, Glessen<br />\
    <img src="styles/legend/GebudeStadtteil_6_8.png" /> Thorr<br />\
    <img src="styles/legend/GebudeStadtteil_6_9.png" /> Zieverich<br />\
    <img src="styles/legend/GebudeStadtteil_6_10.png" /> <br />' });
var format_Nutzflche_7 = new ol.format.GeoJSON();
var features_Nutzflche_7 = format_Nutzflche_7.readFeatures(json_Nutzflche_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Nutzflche_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nutzflche_7.addFeatures(features_Nutzflche_7);
var lyr_Nutzflche_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nutzflche_7, 
                style: style_Nutzflche_7,
                popuplayertitle: 'Nutzfläche',
                interactive: true,
    title: 'Nutzfläche<br />\
    <img src="styles/legend/Nutzflche_7_0.png" /> 0 - 90 m²<br />\
    <img src="styles/legend/Nutzflche_7_1.png" /> 90 - 532 m²<br />\
    <img src="styles/legend/Nutzflche_7_2.png" /> 532 - 2205 m²<br />\
    <img src="styles/legend/Nutzflche_7_3.png" /> 2205 - 7574 m²<br />\
    <img src="styles/legend/Nutzflche_7_4.png" /> 7574 - 40893 m²<br />' });
var format_WohngebudeNichtwohngebude_8 = new ol.format.GeoJSON();
var features_WohngebudeNichtwohngebude_8 = format_WohngebudeNichtwohngebude_8.readFeatures(json_WohngebudeNichtwohngebude_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WohngebudeNichtwohngebude_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WohngebudeNichtwohngebude_8.addFeatures(features_WohngebudeNichtwohngebude_8);
var lyr_WohngebudeNichtwohngebude_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WohngebudeNichtwohngebude_8, 
                style: style_WohngebudeNichtwohngebude_8,
                popuplayertitle: 'Wohngebäude/Nichtwohngebäude',
                interactive: true,
    title: 'Wohngebäude/Nichtwohngebäude<br />\
    <img src="styles/legend/WohngebudeNichtwohngebude_8_0.png" /> Wohngebäude<br />\
    <img src="styles/legend/WohngebudeNichtwohngebude_8_1.png" /> Nichtwohngebäude<br />' });
var format_Gebudesektor_9 = new ol.format.GeoJSON();
var features_Gebudesektor_9 = format_Gebudesektor_9.readFeatures(json_Gebudesektor_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gebudesektor_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gebudesektor_9.addFeatures(features_Gebudesektor_9);
var lyr_Gebudesektor_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gebudesektor_9, 
                style: style_Gebudesektor_9,
                popuplayertitle: 'Gebäudesektor',
                interactive: true,
    title: 'Gebäudesektor<br />\
    <img src="styles/legend/Gebudesektor_9_0.png" /> Private Haushalte<br />\
    <img src="styles/legend/Gebudesektor_9_1.png" /> Gewerbe, Handel und Dienstleistungen<br />\
    <img src="styles/legend/Gebudesektor_9_2.png" /> Industrie<br />\
    <img src="styles/legend/Gebudesektor_9_3.png" /> Öffentlicher Sektor<br />\
    <img src="styles/legend/Gebudesektor_9_4.png" /> keine Zuordnung<br />' });
var format_SpezifischerWrmebedarfObjektebeneRWWW_10 = new ol.format.GeoJSON();
var features_SpezifischerWrmebedarfObjektebeneRWWW_10 = format_SpezifischerWrmebedarfObjektebeneRWWW_10.readFeatures(json_SpezifischerWrmebedarfObjektebeneRWWW_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SpezifischerWrmebedarfObjektebeneRWWW_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SpezifischerWrmebedarfObjektebeneRWWW_10.addFeatures(features_SpezifischerWrmebedarfObjektebeneRWWW_10);
var lyr_SpezifischerWrmebedarfObjektebeneRWWW_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SpezifischerWrmebedarfObjektebeneRWWW_10, 
                style: style_SpezifischerWrmebedarfObjektebeneRWWW_10,
                popuplayertitle: 'Spezifischer Wärmebedarf Objektebene (RW+WW)',
                interactive: true,
    title: 'Spezifischer Wärmebedarf Objektebene (RW+WW)<br />\
    <img src="styles/legend/SpezifischerWrmebedarfObjektebeneRWWW_10_0.png" /> 0 - 68 kWh/(m²·a)<br />\
    <img src="styles/legend/SpezifischerWrmebedarfObjektebeneRWWW_10_1.png" /> 68 - 195 kWh/(m²·a)<br />\
    <img src="styles/legend/SpezifischerWrmebedarfObjektebeneRWWW_10_2.png" /> 195 - 406 kWh/(m²·a)<br />\
    <img src="styles/legend/SpezifischerWrmebedarfObjektebeneRWWW_10_3.png" /> 406 - 1675 kWh/(m²·a)<br />\
    <img src="styles/legend/SpezifischerWrmebedarfObjektebeneRWWW_10_4.png" /> 1675 - 20279 kWh/(m²·a)<br />' });
var format_Hhem_11 = new ol.format.GeoJSON();
var features_Hhem_11 = format_Hhem_11.readFeatures(json_Hhem_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hhem_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hhem_11.addFeatures(features_Hhem_11);
var lyr_Hhem_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hhem_11, 
                style: style_Hhem_11,
                popuplayertitle: 'Höhe',
                interactive: true,
    title: 'Höhe<br />\
    <img src="styles/legend/Hhem_11_0.png" /> 0 - 5 m<br />\
    <img src="styles/legend/Hhem_11_1.png" /> 5 - 10 m<br />\
    <img src="styles/legend/Hhem_11_2.png" /> 10 - 15 m<br />\
    <img src="styles/legend/Hhem_11_3.png" /> 15 - 20 m<br />\
    <img src="styles/legend/Hhem_11_4.png" /> 20 - 30 m<br />\
    <img src="styles/legend/Hhem_11_5.png" /> 30 - 100 m<br />\
    <img src="styles/legend/Hhem_11_6.png" /> 100 - 200 m<br />' });
var format_AnzahlStockwerke_12 = new ol.format.GeoJSON();
var features_AnzahlStockwerke_12 = format_AnzahlStockwerke_12.readFeatures(json_AnzahlStockwerke_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AnzahlStockwerke_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AnzahlStockwerke_12.addFeatures(features_AnzahlStockwerke_12);
var lyr_AnzahlStockwerke_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AnzahlStockwerke_12, 
                style: style_AnzahlStockwerke_12,
                popuplayertitle: 'Anzahl Stockwerke',
                interactive: true,
    title: 'Anzahl Stockwerke<br />\
    <img src="styles/legend/AnzahlStockwerke_12_0.png" /> 0 - 0 Stockwerke<br />\
    <img src="styles/legend/AnzahlStockwerke_12_1.png" /> 0 - 1 Stockwerke<br />\
    <img src="styles/legend/AnzahlStockwerke_12_2.png" /> 1 - 2 Stockwerke<br />\
    <img src="styles/legend/AnzahlStockwerke_12_3.png" /> 2 - 3 Stockwerke<br />\
    <img src="styles/legend/AnzahlStockwerke_12_4.png" /> 3 - 7 Stockwerke<br />\
    <img src="styles/legend/AnzahlStockwerke_12_5.png" /> 7 - 13 Stockwerke<br />' });
var format_WrmebedarfObjektebeneRWWW_13 = new ol.format.GeoJSON();
var features_WrmebedarfObjektebeneRWWW_13 = format_WrmebedarfObjektebeneRWWW_13.readFeatures(json_WrmebedarfObjektebeneRWWW_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WrmebedarfObjektebeneRWWW_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WrmebedarfObjektebeneRWWW_13.addFeatures(features_WrmebedarfObjektebeneRWWW_13);
var lyr_WrmebedarfObjektebeneRWWW_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WrmebedarfObjektebeneRWWW_13, 
                style: style_WrmebedarfObjektebeneRWWW_13,
                popuplayertitle: 'Wärmebedarf Objektebene (RW+WW)',
                interactive: true,
    title: 'Wärmebedarf Objektebene (RW+WW)<br />\
    <img src="styles/legend/WrmebedarfObjektebeneRWWW_13_0.png" /> 0 - 11423 kWh/a<br />\
    <img src="styles/legend/WrmebedarfObjektebeneRWWW_13_1.png" /> 11423 - 60339 kWh/a<br />\
    <img src="styles/legend/WrmebedarfObjektebeneRWWW_13_2.png" /> 60339 - 212861 kWh/a<br />\
    <img src="styles/legend/WrmebedarfObjektebeneRWWW_13_3.png" /> 212861 - 877318 kWh/a<br />\
    <img src="styles/legend/WrmebedarfObjektebeneRWWW_13_4.png" /> 877318 - 2387890 kWh/a<br />' });
var format_GebudeanzahlnachStadtteil_14 = new ol.format.GeoJSON();
var features_GebudeanzahlnachStadtteil_14 = format_GebudeanzahlnachStadtteil_14.readFeatures(json_GebudeanzahlnachStadtteil_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GebudeanzahlnachStadtteil_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GebudeanzahlnachStadtteil_14.addFeatures(features_GebudeanzahlnachStadtteil_14);
var lyr_GebudeanzahlnachStadtteil_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GebudeanzahlnachStadtteil_14, 
                style: style_GebudeanzahlnachStadtteil_14,
                popuplayertitle: 'Gebäudeanzahl nach Stadtteil',
                interactive: true,
    title: 'Gebäudeanzahl nach Stadtteil<br />\
    <img src="styles/legend/GebudeanzahlnachStadtteil_14_0.png" /> 1241 - 1241 Gebäude<br />\
    <img src="styles/legend/GebudeanzahlnachStadtteil_14_1.png" /> 1241 - 1990 Gebäude<br />\
    <img src="styles/legend/GebudeanzahlnachStadtteil_14_2.png" /> 1990 - 4927 Gebäude<br />\
    <img src="styles/legend/GebudeanzahlnachStadtteil_14_3.png" /> 4927 - 11335 Gebäude<br />\
    <img src="styles/legend/GebudeanzahlnachStadtteil_14_4.png" /> 11335 - 18532 Gebäude<br />' });
var format_geschtzteEinwohnerzahljeGebude_15 = new ol.format.GeoJSON();
var features_geschtzteEinwohnerzahljeGebude_15 = format_geschtzteEinwohnerzahljeGebude_15.readFeatures(json_geschtzteEinwohnerzahljeGebude_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_geschtzteEinwohnerzahljeGebude_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_geschtzteEinwohnerzahljeGebude_15.addFeatures(features_geschtzteEinwohnerzahljeGebude_15);
var lyr_geschtzteEinwohnerzahljeGebude_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_geschtzteEinwohnerzahljeGebude_15, 
                style: style_geschtzteEinwohnerzahljeGebude_15,
                popuplayertitle: 'geschätzte Einwohnerzahl je Gebäude',
                interactive: true,
    title: 'geschätzte Einwohnerzahl je Gebäude<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_0.png" /> 0 - 1,1 Einwohner<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_1.png" /> 1,1 - 2,4 Einwohner<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_2.png" /> 2,4 - 3,7 Einwohner<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_3.png" /> 3,7 - 5,4 Einwohner<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_4.png" /> 5,4 - 8,5 Einwohner<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_5.png" /> 8,5 - 13,3 Einwohner<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_6.png" /> 13,3 - 20,4 Einwohner<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_7.png" /> 20,4 - 31,3 Einwohner<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_8.png" /> 31,3 - 73,3 Einwohner<br />\
    <img src="styles/legend/geschtzteEinwohnerzahljeGebude_15_9.png" /> 73,3 - 329,6 Einwohner<br />' });
var format_WrmebedarfStadtteil_16 = new ol.format.GeoJSON();
var features_WrmebedarfStadtteil_16 = format_WrmebedarfStadtteil_16.readFeatures(json_WrmebedarfStadtteil_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WrmebedarfStadtteil_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WrmebedarfStadtteil_16.addFeatures(features_WrmebedarfStadtteil_16);
var lyr_WrmebedarfStadtteil_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WrmebedarfStadtteil_16, 
                style: style_WrmebedarfStadtteil_16,
                popuplayertitle: 'Wärmebedarf Stadtteil',
                interactive: true,
    title: 'Wärmebedarf Stadtteil<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_0.png" /> 8889022 - 8889022 kWh/a<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_1.png" /> 8889022 - 12701742 kWh/a<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_2.png" /> 12701742 - 14762233 kWh/a<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_3.png" /> 14762233 - 15401779 kWh/a<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_4.png" /> 15401779 - 23979069 kWh/a<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_5.png" /> 23979069 - 33171086 kWh/a<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_6.png" /> 33171086 - 39433393 kWh/a<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_7.png" /> 39433393 - 40459745 kWh/a<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_8.png" /> 40459745 - 68705894 kWh/a<br />\
    <img src="styles/legend/WrmebedarfStadtteil_16_9.png" /> 68705894 - 110741291 kWh/a<br />' });
var format_NutzbareFlche_17 = new ol.format.GeoJSON();
var features_NutzbareFlche_17 = format_NutzbareFlche_17.readFeatures(json_NutzbareFlche_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NutzbareFlche_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NutzbareFlche_17.addFeatures(features_NutzbareFlche_17);
var lyr_NutzbareFlche_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NutzbareFlche_17, 
                style: style_NutzbareFlche_17,
                popuplayertitle: 'Nutzbare Fläche ',
                interactive: true,
    title: 'Nutzbare Fläche <br />\
    <img src="styles/legend/NutzbareFlche_17_0.png" /> 0 - 120281 m²<br />\
    <img src="styles/legend/NutzbareFlche_17_1.png" /> 120281 - 375622 m²<br />\
    <img src="styles/legend/NutzbareFlche_17_2.png" /> 375622 - 650172 m²<br />\
    <img src="styles/legend/NutzbareFlche_17_3.png" /> 650172 - 1100266 m²<br />\
    <img src="styles/legend/NutzbareFlche_17_4.png" /> 1100266 - 1912027 m²<br />' });
var format_SolarthermiepotenzialFlur_18 = new ol.format.GeoJSON();
var features_SolarthermiepotenzialFlur_18 = format_SolarthermiepotenzialFlur_18.readFeatures(json_SolarthermiepotenzialFlur_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SolarthermiepotenzialFlur_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SolarthermiepotenzialFlur_18.addFeatures(features_SolarthermiepotenzialFlur_18);
var lyr_SolarthermiepotenzialFlur_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SolarthermiepotenzialFlur_18, 
                style: style_SolarthermiepotenzialFlur_18,
                popuplayertitle: 'Solarthermie Flur',
                interactive: true,
    title: 'Solarthermie Flur<br />\
    <img src="styles/legend/SolarthermiepotenzialFlur_18_0.png" /> 0 - 29055541 kWh/a<br />\
    <img src="styles/legend/SolarthermiepotenzialFlur_18_1.png" /> 29055541 - 97712325 kWh/a<br />\
    <img src="styles/legend/SolarthermiepotenzialFlur_18_2.png" /> 97712325 - 169512235 kWh/a<br />\
    <img src="styles/legend/SolarthermiepotenzialFlur_18_3.png" /> 169512235 - 300150745 kWh/a<br />\
    <img src="styles/legend/SolarthermiepotenzialFlur_18_4.png" /> 300150745 - 520192530 kWh/a<br />' });
var format_unbekannt_19 = new ol.format.GeoJSON();
var features_unbekannt_19 = format_unbekannt_19.readFeatures(json_unbekannt_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_unbekannt_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_unbekannt_19.addFeatures(features_unbekannt_19);
var lyr_unbekannt_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_unbekannt_19, 
                style: style_unbekannt_19,
                popuplayertitle: 'unbekannt',
                interactive: true,
    title: 'unbekannt<br />\
    <img src="styles/legend/unbekannt_19_0.png" /> 0 - 6,7<br />\
    <img src="styles/legend/unbekannt_19_1.png" /> 6,7 - 16,7<br />\
    <img src="styles/legend/unbekannt_19_2.png" /> 16,7 - 36,8<br />\
    <img src="styles/legend/unbekannt_19_3.png" /> 36,8 - 50<br />\
    <img src="styles/legend/unbekannt_19_4.png" /> 50 - 60<br />' });
var format_Kohle_20 = new ol.format.GeoJSON();
var features_Kohle_20 = format_Kohle_20.readFeatures(json_Kohle_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kohle_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kohle_20.addFeatures(features_Kohle_20);
var lyr_Kohle_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kohle_20, 
                style: style_Kohle_20,
                popuplayertitle: 'Kohle',
                interactive: true,
    title: 'Kohle<br />\
    <img src="styles/legend/Kohle_20_0.png" /> 0 - 3,3<br />\
    <img src="styles/legend/Kohle_20_1.png" /> 3,3 - 15,4<br />\
    <img src="styles/legend/Kohle_20_2.png" /> 15,4 - 33,3<br />\
    <img src="styles/legend/Kohle_20_3.png" /> 33,3 - 62,5<br />\
    <img src="styles/legend/Kohle_20_4.png" /> 62,5 - 100<br />' });
var format_Holz_21 = new ol.format.GeoJSON();
var features_Holz_21 = format_Holz_21.readFeatures(json_Holz_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Holz_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Holz_21.addFeatures(features_Holz_21);
var lyr_Holz_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Holz_21, 
                style: style_Holz_21,
                popuplayertitle: 'Holz',
                interactive: true,
    title: 'Holz<br />\
    <img src="styles/legend/Holz_21_0.png" /> 0 - 6,7<br />\
    <img src="styles/legend/Holz_21_1.png" /> 6,7 - 20<br />\
    <img src="styles/legend/Holz_21_2.png" /> 20 - 33,3<br />\
    <img src="styles/legend/Holz_21_3.png" /> 33,3 - 50<br />\
    <img src="styles/legend/Holz_21_4.png" /> 50 - 75<br />' });
var format_ErneuerbareEnergien_22 = new ol.format.GeoJSON();
var features_ErneuerbareEnergien_22 = format_ErneuerbareEnergien_22.readFeatures(json_ErneuerbareEnergien_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ErneuerbareEnergien_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ErneuerbareEnergien_22.addFeatures(features_ErneuerbareEnergien_22);
var lyr_ErneuerbareEnergien_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ErneuerbareEnergien_22, 
                style: style_ErneuerbareEnergien_22,
                popuplayertitle: 'Erneuerbare Energien',
                interactive: true,
    title: 'Erneuerbare Energien<br />\
    <img src="styles/legend/ErneuerbareEnergien_22_0.png" /> 0 - 5<br />\
    <img src="styles/legend/ErneuerbareEnergien_22_1.png" /> 5 - 17,6<br />\
    <img src="styles/legend/ErneuerbareEnergien_22_2.png" /> 17,6 - 40<br />\
    <img src="styles/legend/ErneuerbareEnergien_22_3.png" /> 40 - 68,8<br />\
    <img src="styles/legend/ErneuerbareEnergien_22_4.png" /> 68,8 - 100<br />' });
var format_Fernwrme_23 = new ol.format.GeoJSON();
var features_Fernwrme_23 = format_Fernwrme_23.readFeatures(json_Fernwrme_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fernwrme_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fernwrme_23.addFeatures(features_Fernwrme_23);
var lyr_Fernwrme_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fernwrme_23, 
                style: style_Fernwrme_23,
                popuplayertitle: 'Fernwärme',
                interactive: true,
    title: 'Fernwärme<br />\
    <img src="styles/legend/Fernwrme_23_0.png" /> 0 - 2,7<br />\
    <img src="styles/legend/Fernwrme_23_1.png" /> 2,7 - 8,3<br />\
    <img src="styles/legend/Fernwrme_23_2.png" /> 8,3 - 14,2<br />\
    <img src="styles/legend/Fernwrme_23_3.png" /> 14,2 - 25<br />\
    <img src="styles/legend/Fernwrme_23_4.png" /> 25 - 33,3<br />' });
var format_Strom_24 = new ol.format.GeoJSON();
var features_Strom_24 = format_Strom_24.readFeatures(json_Strom_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Strom_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Strom_24.addFeatures(features_Strom_24);
var lyr_Strom_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Strom_24, 
                style: style_Strom_24,
                popuplayertitle: 'Strom',
                interactive: true,
    title: 'Strom<br />\
    <img src="styles/legend/Strom_24_0.png" /> 0 - 5,9<br />\
    <img src="styles/legend/Strom_24_1.png" /> 5,9 - 20<br />\
    <img src="styles/legend/Strom_24_2.png" /> 20 - 40<br />\
    <img src="styles/legend/Strom_24_3.png" /> 40 - 75<br />\
    <img src="styles/legend/Strom_24_4.png" /> 75 - 100<br />' });
var format_l_25 = new ol.format.GeoJSON();
var features_l_25 = format_l_25.readFeatures(json_l_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_l_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_l_25.addFeatures(features_l_25);
var lyr_l_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_l_25, 
                style: style_l_25,
                popuplayertitle: 'Öl',
                interactive: true,
    title: 'Öl<br />\
    <img src="styles/legend/l_25_0.png" /> 0 - 9,1<br />\
    <img src="styles/legend/l_25_1.png" /> 9,1 - 30,6<br />\
    <img src="styles/legend/l_25_2.png" /> 30,6 - 54,5<br />\
    <img src="styles/legend/l_25_3.png" /> 54,5 - 83,3<br />\
    <img src="styles/legend/l_25_4.png" /> 83,3 - 100<br />' });
var format_Gas_26 = new ol.format.GeoJSON();
var features_Gas_26 = format_Gas_26.readFeatures(json_Gas_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gas_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gas_26.addFeatures(features_Gas_26);
var lyr_Gas_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gas_26, 
                style: style_Gas_26,
                popuplayertitle: 'Gas',
                interactive: true,
    title: 'Gas<br />\
    <img src="styles/legend/Gas_26_0.png" /> 0 - 13<br />\
    <img src="styles/legend/Gas_26_1.png" /> 13 - 39<br />\
    <img src="styles/legend/Gas_26_2.png" /> 39 - 63<br />\
    <img src="styles/legend/Gas_26_3.png" /> 63 - 87<br />\
    <img src="styles/legend/Gas_26_4.png" /> 87 - 100<br />' });
var format_Hauptenergietrger_27 = new ol.format.GeoJSON();
var features_Hauptenergietrger_27 = format_Hauptenergietrger_27.readFeatures(json_Hauptenergietrger_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hauptenergietrger_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hauptenergietrger_27.addFeatures(features_Hauptenergietrger_27);
var lyr_Hauptenergietrger_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hauptenergietrger_27, 
                style: style_Hauptenergietrger_27,
                popuplayertitle: 'Hauptenergieträger',
                interactive: true,
    title: 'Hauptenergieträger<br />\
    <img src="styles/legend/Hauptenergietrger_27_0.png" /> Erneuerbare Energien<br />\
    <img src="styles/legend/Hauptenergietrger_27_1.png" /> Gas<br />\
    <img src="styles/legend/Hauptenergietrger_27_2.png" /> Holz<br />\
    <img src="styles/legend/Hauptenergietrger_27_3.png" /> Kohle und Koks<br />\
    <img src="styles/legend/Hauptenergietrger_27_4.png" /> mehrere gleichrangig<br />\
    <img src="styles/legend/Hauptenergietrger_27_5.png" /> Öl<br />\
    <img src="styles/legend/Hauptenergietrger_27_6.png" /> Strom<br />\
    <img src="styles/legend/Hauptenergietrger_27_7.png" /> unbekannt<br />' });
var format_AnzahlGebudeEnergietrgerauswertung_28 = new ol.format.GeoJSON();
var features_AnzahlGebudeEnergietrgerauswertung_28 = format_AnzahlGebudeEnergietrgerauswertung_28.readFeatures(json_AnzahlGebudeEnergietrgerauswertung_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AnzahlGebudeEnergietrgerauswertung_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AnzahlGebudeEnergietrgerauswertung_28.addFeatures(features_AnzahlGebudeEnergietrgerauswertung_28);
var lyr_AnzahlGebudeEnergietrgerauswertung_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AnzahlGebudeEnergietrgerauswertung_28, 
                style: style_AnzahlGebudeEnergietrgerauswertung_28,
                popuplayertitle: 'Anzahl Gebäude Energieträgerauswertung ',
                interactive: true,
    title: 'Anzahl Gebäude Energieträgerauswertung <br />\
    <img src="styles/legend/AnzahlGebudeEnergietrgerauswertung_28_0.png" /> 0 - 7 Gebäude<br />\
    <img src="styles/legend/AnzahlGebudeEnergietrgerauswertung_28_1.png" /> 7 - 22 Gebäude<br />\
    <img src="styles/legend/AnzahlGebudeEnergietrgerauswertung_28_2.png" /> 22 - 47 Gebäude<br />\
    <img src="styles/legend/AnzahlGebudeEnergietrgerauswertung_28_3.png" /> 47 - 136 Gebäude<br />\
    <img src="styles/legend/AnzahlGebudeEnergietrgerauswertung_28_4.png" /> 136 - 339 Gebäude<br />' });
var format_AnzahlGebude_29 = new ol.format.GeoJSON();
var features_AnzahlGebude_29 = format_AnzahlGebude_29.readFeatures(json_AnzahlGebude_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AnzahlGebude_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AnzahlGebude_29.addFeatures(features_AnzahlGebude_29);
var lyr_AnzahlGebude_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AnzahlGebude_29, 
                style: style_AnzahlGebude_29,
                popuplayertitle: 'Anzahl Gebäude',
                interactive: true,
    title: 'Anzahl Gebäude<br />\
    <img src="styles/legend/AnzahlGebude_29_0.png" /> 0 - 12 Gebäude<br />\
    <img src="styles/legend/AnzahlGebude_29_1.png" /> 12 - 41 Gebäude<br />\
    <img src="styles/legend/AnzahlGebude_29_2.png" /> 41 - 96 Gebäude<br />\
    <img src="styles/legend/AnzahlGebude_29_3.png" /> 96 - 308 Gebäude<br />\
    <img src="styles/legend/AnzahlGebude_29_4.png" /> 308 - 502 Gebäude<br />' });
var format_AnzahlbeheizterGebude_30 = new ol.format.GeoJSON();
var features_AnzahlbeheizterGebude_30 = format_AnzahlbeheizterGebude_30.readFeatures(json_AnzahlbeheizterGebude_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AnzahlbeheizterGebude_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AnzahlbeheizterGebude_30.addFeatures(features_AnzahlbeheizterGebude_30);
var lyr_AnzahlbeheizterGebude_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AnzahlbeheizterGebude_30, 
                style: style_AnzahlbeheizterGebude_30,
                popuplayertitle: 'Anzahl beheizter Gebäude',
                interactive: true,
    title: 'Anzahl beheizter Gebäude<br />\
    <img src="styles/legend/AnzahlbeheizterGebude_30_0.png" /> 0 - 15 Gebäude<br />\
    <img src="styles/legend/AnzahlbeheizterGebude_30_1.png" /> 15 - 34 Gebäude<br />\
    <img src="styles/legend/AnzahlbeheizterGebude_30_2.png" /> 34 - 59 Gebäude<br />\
    <img src="styles/legend/AnzahlbeheizterGebude_30_3.png" /> 59 - 98 Gebäude<br />\
    <img src="styles/legend/AnzahlbeheizterGebude_30_4.png" /> 98 - 187 Gebäude<br />' });
var format_MitteltiefengeothermieEnergiemengeinkWh2045_31 = new ol.format.GeoJSON();
var features_MitteltiefengeothermieEnergiemengeinkWh2045_31 = format_MitteltiefengeothermieEnergiemengeinkWh2045_31.readFeatures(json_MitteltiefengeothermieEnergiemengeinkWh2045_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MitteltiefengeothermieEnergiemengeinkWh2045_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MitteltiefengeothermieEnergiemengeinkWh2045_31.addFeatures(features_MitteltiefengeothermieEnergiemengeinkWh2045_31);
var lyr_MitteltiefengeothermieEnergiemengeinkWh2045_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MitteltiefengeothermieEnergiemengeinkWh2045_31, 
                style: style_MitteltiefengeothermieEnergiemengeinkWh2045_31,
                popuplayertitle: 'Mitteltiefengeothermie (Energiemenge) 2045',
                interactive: true,
    title: 'Mitteltiefengeothermie (Energiemenge) 2045<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh2045_31_0.png" /> 0 - 122719 kWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh2045_31_1.png" /> 122719 - 418727 kWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh2045_31_2.png" /> 418727 - 1023655 kWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh2045_31_3.png" /> 1023655 - 3118599 kWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh2045_31_4.png" /> 3118599 - 11571696 kWh<br />' });
var format_MitteltiefengeothermieEnergiemengeinkWh_32 = new ol.format.GeoJSON();
var features_MitteltiefengeothermieEnergiemengeinkWh_32 = format_MitteltiefengeothermieEnergiemengeinkWh_32.readFeatures(json_MitteltiefengeothermieEnergiemengeinkWh_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MitteltiefengeothermieEnergiemengeinkWh_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MitteltiefengeothermieEnergiemengeinkWh_32.addFeatures(features_MitteltiefengeothermieEnergiemengeinkWh_32);
var lyr_MitteltiefengeothermieEnergiemengeinkWh_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MitteltiefengeothermieEnergiemengeinkWh_32, 
                style: style_MitteltiefengeothermieEnergiemengeinkWh_32,
                popuplayertitle: 'Mitteltiefengeothermie (Energiemenge)',
                interactive: true,
    title: 'Mitteltiefengeothermie (Energiemenge)<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh_32_0.png" /> 0 - 279508 kWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh_32_1.png" /> 279508 - 741562 kWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh_32_2.png" /> 741562 - 1566446 kWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh_32_3.png" /> 1566446 - 3178626 kWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinkWh_32_4.png" /> 3178626 - 6950057 kWh<br />' });
var format_OberflchennaheGeothermieEnergiemengeinkWh2045_33 = new ol.format.GeoJSON();
var features_OberflchennaheGeothermieEnergiemengeinkWh2045_33 = format_OberflchennaheGeothermieEnergiemengeinkWh2045_33.readFeatures(json_OberflchennaheGeothermieEnergiemengeinkWh2045_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OberflchennaheGeothermieEnergiemengeinkWh2045_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OberflchennaheGeothermieEnergiemengeinkWh2045_33.addFeatures(features_OberflchennaheGeothermieEnergiemengeinkWh2045_33);
var lyr_OberflchennaheGeothermieEnergiemengeinkWh2045_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OberflchennaheGeothermieEnergiemengeinkWh2045_33, 
                style: style_OberflchennaheGeothermieEnergiemengeinkWh2045_33,
                popuplayertitle: 'Oberflächennahe Geothermie (Energiemenge) 2045',
                interactive: true,
    title: 'Oberflächennahe Geothermie (Energiemenge) 2045<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh2045_33_0.png" /> 0 - 279508 kWh<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh2045_33_1.png" /> 279508 - 741562 kWh<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh2045_33_2.png" /> 741562 - 1566446 kWh<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh2045_33_3.png" /> 1566446 - 3178626 kWh<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh2045_33_4.png" /> 3178626 - 6950057 kWh<br />' });
var format_OberflchennaheGeothermieEnergiemengeinkWh_34 = new ol.format.GeoJSON();
var features_OberflchennaheGeothermieEnergiemengeinkWh_34 = format_OberflchennaheGeothermieEnergiemengeinkWh_34.readFeatures(json_OberflchennaheGeothermieEnergiemengeinkWh_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OberflchennaheGeothermieEnergiemengeinkWh_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OberflchennaheGeothermieEnergiemengeinkWh_34.addFeatures(features_OberflchennaheGeothermieEnergiemengeinkWh_34);
var lyr_OberflchennaheGeothermieEnergiemengeinkWh_34 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OberflchennaheGeothermieEnergiemengeinkWh_34, 
                style: style_OberflchennaheGeothermieEnergiemengeinkWh_34,
                popuplayertitle: 'Oberflächennahe Geothermie (Energiemenge)',
                interactive: true,
    title: 'Oberflächennahe Geothermie (Energiemenge)<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh_34_0.png" /> 0 - 279508 kWh<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh_34_1.png" /> 279508 - 741562 kWh<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh_34_2.png" /> 741562 - 1566446 kWh<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh_34_3.png" /> 1566446 - 3178626 kWh<br />\
    <img src="styles/legend/OberflchennaheGeothermieEnergiemengeinkWh_34_4.png" /> 3178626 - 6950057 kWh<br />' });
var format_MitteltiefengeothermieEnergiemengeinGWh_35 = new ol.format.GeoJSON();
var features_MitteltiefengeothermieEnergiemengeinGWh_35 = format_MitteltiefengeothermieEnergiemengeinGWh_35.readFeatures(json_MitteltiefengeothermieEnergiemengeinGWh_35, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MitteltiefengeothermieEnergiemengeinGWh_35 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MitteltiefengeothermieEnergiemengeinGWh_35.addFeatures(features_MitteltiefengeothermieEnergiemengeinGWh_35);
var lyr_MitteltiefengeothermieEnergiemengeinGWh_35 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MitteltiefengeothermieEnergiemengeinGWh_35, 
                style: style_MitteltiefengeothermieEnergiemengeinGWh_35,
                popuplayertitle: 'Mitteltiefengeothermie (Energiemenge)',
                interactive: true,
    title: 'Mitteltiefengeothermie (Energiemenge)<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinGWh_35_0.png" /> 0 - 5 GWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinGWh_35_1.png" /> 5 - 17,4 GWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinGWh_35_2.png" /> 17,4 - 28,5 GWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinGWh_35_3.png" /> 28,5 - 41,8 GWh<br />\
    <img src="styles/legend/MitteltiefengeothermieEnergiemengeinGWh_35_4.png" /> 41,8 - 54 GWh<br />' });
var format_MitteltiefengeothermieLeistunginMW_36 = new ol.format.GeoJSON();
var features_MitteltiefengeothermieLeistunginMW_36 = format_MitteltiefengeothermieLeistunginMW_36.readFeatures(json_MitteltiefengeothermieLeistunginMW_36, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MitteltiefengeothermieLeistunginMW_36 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MitteltiefengeothermieLeistunginMW_36.addFeatures(features_MitteltiefengeothermieLeistunginMW_36);
var lyr_MitteltiefengeothermieLeistunginMW_36 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MitteltiefengeothermieLeistunginMW_36, 
                style: style_MitteltiefengeothermieLeistunginMW_36,
                popuplayertitle: 'Mitteltiefengeothermie (Leistung)',
                interactive: true,
    title: 'Mitteltiefengeothermie (Leistung)<br />\
    <img src="styles/legend/MitteltiefengeothermieLeistunginMW_36_0.png" /> 0 - 0,84 MW<br />\
    <img src="styles/legend/MitteltiefengeothermieLeistunginMW_36_1.png" /> 0,84 - 2,91 MW<br />\
    <img src="styles/legend/MitteltiefengeothermieLeistunginMW_36_2.png" /> 2,91 - 4,74 MW<br />\
    <img src="styles/legend/MitteltiefengeothermieLeistunginMW_36_3.png" /> 4,74 - 6,96 MW<br />\
    <img src="styles/legend/MitteltiefengeothermieLeistunginMW_36_4.png" /> 6,96 - 9 MW<br />' });
var format_Gesamtmodernisierungspotenzial_37 = new ol.format.GeoJSON();
var features_Gesamtmodernisierungspotenzial_37 = format_Gesamtmodernisierungspotenzial_37.readFeatures(json_Gesamtmodernisierungspotenzial_37, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gesamtmodernisierungspotenzial_37 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gesamtmodernisierungspotenzial_37.addFeatures(features_Gesamtmodernisierungspotenzial_37);
var lyr_Gesamtmodernisierungspotenzial_37 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gesamtmodernisierungspotenzial_37, 
                style: style_Gesamtmodernisierungspotenzial_37,
                popuplayertitle: 'Gesamtmodernisierungspotenzial',
                interactive: true,
    title: 'Gesamtmodernisierungspotenzial<br />\
    <img src="styles/legend/Gesamtmodernisierungspotenzial_37_0.png" /> 0 - 13 %<br />\
    <img src="styles/legend/Gesamtmodernisierungspotenzial_37_1.png" /> 13 - 37 %<br />\
    <img src="styles/legend/Gesamtmodernisierungspotenzial_37_2.png" /> 37 - 59 %<br />\
    <img src="styles/legend/Gesamtmodernisierungspotenzial_37_3.png" /> 59 - 80 %<br />\
    <img src="styles/legend/Gesamtmodernisierungspotenzial_37_4.png" /> 80 - 97 %<br />' });
var format_RealisierungschanceModernisierung_38 = new ol.format.GeoJSON();
var features_RealisierungschanceModernisierung_38 = format_RealisierungschanceModernisierung_38.readFeatures(json_RealisierungschanceModernisierung_38, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RealisierungschanceModernisierung_38 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RealisierungschanceModernisierung_38.addFeatures(features_RealisierungschanceModernisierung_38);
var lyr_RealisierungschanceModernisierung_38 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RealisierungschanceModernisierung_38, 
                style: style_RealisierungschanceModernisierung_38,
                popuplayertitle: 'Realisierungschance Modernisierung',
                interactive: true,
    title: 'Realisierungschance Modernisierung<br />\
    <img src="styles/legend/RealisierungschanceModernisierung_38_0.png" /> 0 - 14 %<br />\
    <img src="styles/legend/RealisierungschanceModernisierung_38_1.png" /> 14 - 39 %<br />\
    <img src="styles/legend/RealisierungschanceModernisierung_38_2.png" /> 39 - 60 %<br />\
    <img src="styles/legend/RealisierungschanceModernisierung_38_3.png" /> 60 - 80 %<br />\
    <img src="styles/legend/RealisierungschanceModernisierung_38_4.png" /> 80 - 100 %<br />' });
var format_Modernisierungsbedarf_39 = new ol.format.GeoJSON();
var features_Modernisierungsbedarf_39 = format_Modernisierungsbedarf_39.readFeatures(json_Modernisierungsbedarf_39, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Modernisierungsbedarf_39 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Modernisierungsbedarf_39.addFeatures(features_Modernisierungsbedarf_39);
var lyr_Modernisierungsbedarf_39 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Modernisierungsbedarf_39, 
                style: style_Modernisierungsbedarf_39,
                popuplayertitle: 'Modernisierungsbedarf',
                interactive: true,
    title: 'Modernisierungsbedarf<br />\
    <img src="styles/legend/Modernisierungsbedarf_39_0.png" /> 0 - 12 %<br />\
    <img src="styles/legend/Modernisierungsbedarf_39_1.png" /> 12 - 33 %<br />\
    <img src="styles/legend/Modernisierungsbedarf_39_2.png" /> 33 - 57 %<br />\
    <img src="styles/legend/Modernisierungsbedarf_39_3.png" /> 57 - 78 %<br />\
    <img src="styles/legend/Modernisierungsbedarf_39_4.png" /> 78 - 99 %<br />' });
var format_PVPotenzialnutzbareDachflchem_40 = new ol.format.GeoJSON();
var features_PVPotenzialnutzbareDachflchem_40 = format_PVPotenzialnutzbareDachflchem_40.readFeatures(json_PVPotenzialnutzbareDachflchem_40, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PVPotenzialnutzbareDachflchem_40 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PVPotenzialnutzbareDachflchem_40.addFeatures(features_PVPotenzialnutzbareDachflchem_40);
var lyr_PVPotenzialnutzbareDachflchem_40 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PVPotenzialnutzbareDachflchem_40, 
                style: style_PVPotenzialnutzbareDachflchem_40,
                popuplayertitle: 'PV-Potenzial - nutzbare Dachfläche',
                interactive: true,
    title: 'PV-Potenzial - nutzbare Dachfläche<br />\
    <img src="styles/legend/PVPotenzialnutzbareDachflchem_40_0.png" /> 3 - 31 m²<br />\
    <img src="styles/legend/PVPotenzialnutzbareDachflchem_40_1.png" /> 31 - 146 m²<br />\
    <img src="styles/legend/PVPotenzialnutzbareDachflchem_40_2.png" /> 146 - 482 m²<br />\
    <img src="styles/legend/PVPotenzialnutzbareDachflchem_40_3.png" /> 482 - 2070 m²<br />\
    <img src="styles/legend/PVPotenzialnutzbareDachflchem_40_4.png" /> 2070 - 6318 m²<br />' });
var format_PVPotenzialjhrlicherStromertrag_41 = new ol.format.GeoJSON();
var features_PVPotenzialjhrlicherStromertrag_41 = format_PVPotenzialjhrlicherStromertrag_41.readFeatures(json_PVPotenzialjhrlicherStromertrag_41, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PVPotenzialjhrlicherStromertrag_41 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PVPotenzialjhrlicherStromertrag_41.addFeatures(features_PVPotenzialjhrlicherStromertrag_41);
var lyr_PVPotenzialjhrlicherStromertrag_41 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PVPotenzialjhrlicherStromertrag_41, 
                style: style_PVPotenzialjhrlicherStromertrag_41,
                popuplayertitle: 'PV-Potenzial - jährlicher Stromertrag',
                interactive: true,
    title: 'PV-Potenzial - jährlicher Stromertrag<br />\
    <img src="styles/legend/PVPotenzialjhrlicherStromertrag_41_0.png" /> 0 - 559 kWh/a<br />\
    <img src="styles/legend/PVPotenzialjhrlicherStromertrag_41_1.png" /> 559 - 762 kWh/a<br />\
    <img src="styles/legend/PVPotenzialjhrlicherStromertrag_41_2.png" /> 762 - 895 kWh/a<br />\
    <img src="styles/legend/PVPotenzialjhrlicherStromertrag_41_3.png" /> 895 - 1016 kWh/a<br />\
    <img src="styles/legend/PVPotenzialjhrlicherStromertrag_41_4.png" /> 1016 - 1159 kWh/a<br />' });
var format_PVPotenzialinstallierbareLeistungkW_42 = new ol.format.GeoJSON();
var features_PVPotenzialinstallierbareLeistungkW_42 = format_PVPotenzialinstallierbareLeistungkW_42.readFeatures(json_PVPotenzialinstallierbareLeistungkW_42, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PVPotenzialinstallierbareLeistungkW_42 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PVPotenzialinstallierbareLeistungkW_42.addFeatures(features_PVPotenzialinstallierbareLeistungkW_42);
var lyr_PVPotenzialinstallierbareLeistungkW_42 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PVPotenzialinstallierbareLeistungkW_42, 
                style: style_PVPotenzialinstallierbareLeistungkW_42,
                popuplayertitle: 'PV-Potenzial - installierbare Leistung',
                interactive: true,
    title: 'PV-Potenzial - installierbare Leistung<br />\
    <img src="styles/legend/PVPotenzialinstallierbareLeistungkW_42_0.png" /> 0,9 - 4,3 kW<br />\
    <img src="styles/legend/PVPotenzialinstallierbareLeistungkW_42_1.png" /> 4,3 - 26,1 kW<br />\
    <img src="styles/legend/PVPotenzialinstallierbareLeistungkW_42_2.png" /> 26,1 - 91,8 kW<br />\
    <img src="styles/legend/PVPotenzialinstallierbareLeistungkW_42_3.png" /> 91,8 - 365 kW<br />\
    <img src="styles/legend/PVPotenzialinstallierbareLeistungkW_42_4.png" /> 365 - 1360,3 kW<br />' });
var format_Wrmebedarf2045_43 = new ol.format.GeoJSON();
var features_Wrmebedarf2045_43 = format_Wrmebedarf2045_43.readFeatures(json_Wrmebedarf2045_43, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wrmebedarf2045_43 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wrmebedarf2045_43.addFeatures(features_Wrmebedarf2045_43);
var lyr_Wrmebedarf2045_43 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wrmebedarf2045_43, 
                style: style_Wrmebedarf2045_43,
                popuplayertitle: 'Wärmebedarf 2045',
                interactive: true,
    title: 'Wärmebedarf 2045<br />\
    <img src="styles/legend/Wrmebedarf2045_43_0.png" /> 0 - 10000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2045_43_1.png" /> 10000 - 30000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2045_43_2.png" /> 30000 - 75000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2045_43_3.png" /> 75000 - 200000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2045_43_4.png" /> 200000 - 600000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2045_43_5.png" /> 600000 - 2500000 kWh/a<br />' });
var format_Wrmebedarf2035_44 = new ol.format.GeoJSON();
var features_Wrmebedarf2035_44 = format_Wrmebedarf2035_44.readFeatures(json_Wrmebedarf2035_44, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wrmebedarf2035_44 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wrmebedarf2035_44.addFeatures(features_Wrmebedarf2035_44);
var lyr_Wrmebedarf2035_44 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wrmebedarf2035_44, 
                style: style_Wrmebedarf2035_44,
                popuplayertitle: 'Wärmebedarf 2035',
                interactive: true,
    title: 'Wärmebedarf 2035<br />\
    <img src="styles/legend/Wrmebedarf2035_44_0.png" /> 0 - 10000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2035_44_1.png" /> 10000 - 30000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2035_44_2.png" /> 30000 - 75000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2035_44_3.png" /> 75000 - 200000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2035_44_4.png" /> 200000 - 600000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2035_44_5.png" /> 600000 - 2500000 kWh/a<br />' });
var format_Wrmebedarf2025_45 = new ol.format.GeoJSON();
var features_Wrmebedarf2025_45 = format_Wrmebedarf2025_45.readFeatures(json_Wrmebedarf2025_45, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wrmebedarf2025_45 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wrmebedarf2025_45.addFeatures(features_Wrmebedarf2025_45);
var lyr_Wrmebedarf2025_45 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wrmebedarf2025_45, 
                style: style_Wrmebedarf2025_45,
                popuplayertitle: 'Wärmebedarf 2025',
                interactive: true,
    title: 'Wärmebedarf 2025<br />\
    <img src="styles/legend/Wrmebedarf2025_45_0.png" /> 0 - 10000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2025_45_1.png" /> 10000 - 30000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2025_45_2.png" /> 30000 - 75000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2025_45_3.png" /> 75000 - 200000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2025_45_4.png" /> 200000 - 600000 kWh/a<br />\
    <img src="styles/legend/Wrmebedarf2025_45_5.png" /> 600000 - 2500000 kWh/a<br />' });
var format_Stadtteil_46 = new ol.format.GeoJSON();
var features_Stadtteil_46 = format_Stadtteil_46.readFeatures(json_Stadtteil_46, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stadtteil_46 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stadtteil_46.addFeatures(features_Stadtteil_46);
var lyr_Stadtteil_46 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stadtteil_46, 
                style: style_Stadtteil_46,
                popuplayertitle: 'Stadtteil',
                interactive: true,
                title: '<img src="styles/legend/Stadtteil_46.png" /> Stadtteil'
            });
var format_VerwaltungsgrenzeStadtBergheim_47 = new ol.format.GeoJSON();
var features_VerwaltungsgrenzeStadtBergheim_47 = format_VerwaltungsgrenzeStadtBergheim_47.readFeatures(json_VerwaltungsgrenzeStadtBergheim_47, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VerwaltungsgrenzeStadtBergheim_47 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VerwaltungsgrenzeStadtBergheim_47.addFeatures(features_VerwaltungsgrenzeStadtBergheim_47);
var lyr_VerwaltungsgrenzeStadtBergheim_47 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VerwaltungsgrenzeStadtBergheim_47, 
                style: style_VerwaltungsgrenzeStadtBergheim_47,
                popuplayertitle: 'Verwaltungsgrenze Stadt Bergheim',
                interactive: true,
                title: '<img src="styles/legend/VerwaltungsgrenzeStadtBergheim_47.png" /> Verwaltungsgrenze Stadt Bergheim'
            });
var group_Energieeinsparungsszenariomoderat = new ol.layer.Group({
                                layers: [lyr_Wrmebedarf2045_43,lyr_Wrmebedarf2035_44,lyr_Wrmebedarf2025_45,],
                                fold: 'close',
                                title: 'Energieeinsparungsszenario moderat'});
var group_Photovoltaik = new ol.layer.Group({
                                layers: [lyr_PVPotenzialnutzbareDachflchem_40,lyr_PVPotenzialjhrlicherStromertrag_41,lyr_PVPotenzialinstallierbareLeistungkW_42,],
                                fold: 'close',
                                title: 'Photovoltaik'});
var group_Modernisierungspotenziale = new ol.layer.Group({
                                layers: [lyr_Gesamtmodernisierungspotenzial_37,lyr_RealisierungschanceModernisierung_38,lyr_Modernisierungsbedarf_39,],
                                fold: 'close',
                                title: 'Modernisierungspotenziale'});
var group_GeothermieRasterebene = new ol.layer.Group({
                                layers: [lyr_MitteltiefengeothermieEnergiemengeinGWh_35,lyr_MitteltiefengeothermieLeistunginMW_36,],
                                fold: 'close',
                                title: 'Geothermie Rasterebene'});
var group_GeothermieBaublockebene = new ol.layer.Group({
                                layers: [lyr_MitteltiefengeothermieEnergiemengeinkWh2045_31,lyr_MitteltiefengeothermieEnergiemengeinkWh_32,lyr_OberflchennaheGeothermieEnergiemengeinkWh2045_33,lyr_OberflchennaheGeothermieEnergiemengeinkWh_34,],
                                fold: 'close',
                                title: 'Geothermie Baublockebene'});
var group_Energietrger = new ol.layer.Group({
                                layers: [lyr_unbekannt_19,lyr_Kohle_20,lyr_Holz_21,lyr_ErneuerbareEnergien_22,lyr_Fernwrme_23,lyr_Strom_24,lyr_l_25,lyr_Gas_26,lyr_Hauptenergietrger_27,lyr_AnzahlGebudeEnergietrgerauswertung_28,lyr_AnzahlGebude_29,lyr_AnzahlbeheizterGebude_30,],
                                fold: 'close',
                                title: 'Energieträger'});
var group_Solarthermiepotenzial = new ol.layer.Group({
                                layers: [lyr_NutzbareFlche_17,lyr_SolarthermiepotenzialFlur_18,],
                                fold: 'close',
                                title: 'Solarthermie'});
var group_Gebudeinformationen = new ol.layer.Group({
                                layers: [lyr_Gebudenutzung_4,lyr_GebudenachBeheizung_5,lyr_GebudeStadtteil_6,lyr_Nutzflche_7,lyr_WohngebudeNichtwohngebude_8,lyr_Gebudesektor_9,lyr_SpezifischerWrmebedarfObjektebeneRWWW_10,lyr_Hhem_11,lyr_AnzahlStockwerke_12,lyr_WrmebedarfObjektebeneRWWW_13,lyr_GebudeanzahlnachStadtteil_14,lyr_geschtzteEinwohnerzahljeGebude_15,lyr_WrmebedarfStadtteil_16,],
                                fold: 'close',
                                title: 'Gebäudeinformationen'});
var group_Wrmelinie = new ol.layer.Group({
                                layers: [lyr_AnzahlObjekteentlangWrmelinie_1,lyr_GesamtwrmebedarfinklgewerblProzesswrme_2,lyr_Wrmeliniendichte_3,],
                                fold: 'close',
                                title: 'Wärmelinie'});
var group_vielleichtnutzen = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'vielleicht nutzen'});
var group_alt = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'alt'});

lyr_basemapdeWebRasterFarbe_0.setVisible(true);lyr_AnzahlObjekteentlangWrmelinie_1.setVisible(false);lyr_GesamtwrmebedarfinklgewerblProzesswrme_2.setVisible(false);lyr_Wrmeliniendichte_3.setVisible(false);lyr_Gebudenutzung_4.setVisible(false);lyr_GebudenachBeheizung_5.setVisible(false);lyr_GebudeStadtteil_6.setVisible(false);lyr_Nutzflche_7.setVisible(false);lyr_WohngebudeNichtwohngebude_8.setVisible(false);lyr_Gebudesektor_9.setVisible(false);lyr_SpezifischerWrmebedarfObjektebeneRWWW_10.setVisible(false);lyr_Hhem_11.setVisible(false);lyr_AnzahlStockwerke_12.setVisible(false);lyr_WrmebedarfObjektebeneRWWW_13.setVisible(false);lyr_GebudeanzahlnachStadtteil_14.setVisible(false);lyr_geschtzteEinwohnerzahljeGebude_15.setVisible(false);lyr_WrmebedarfStadtteil_16.setVisible(false);lyr_NutzbareFlche_17.setVisible(false);lyr_SolarthermiepotenzialFlur_18.setVisible(false);lyr_unbekannt_19.setVisible(false);lyr_Kohle_20.setVisible(false);lyr_Holz_21.setVisible(false);lyr_ErneuerbareEnergien_22.setVisible(false);lyr_Fernwrme_23.setVisible(false);lyr_Strom_24.setVisible(false);lyr_l_25.setVisible(false);lyr_Gas_26.setVisible(false);lyr_Hauptenergietrger_27.setVisible(false);lyr_AnzahlGebudeEnergietrgerauswertung_28.setVisible(false);lyr_AnzahlGebude_29.setVisible(false);lyr_AnzahlbeheizterGebude_30.setVisible(false);lyr_MitteltiefengeothermieEnergiemengeinkWh2045_31.setVisible(false);lyr_MitteltiefengeothermieEnergiemengeinkWh_32.setVisible(false);lyr_OberflchennaheGeothermieEnergiemengeinkWh2045_33.setVisible(false);lyr_OberflchennaheGeothermieEnergiemengeinkWh_34.setVisible(false);lyr_MitteltiefengeothermieEnergiemengeinGWh_35.setVisible(false);lyr_MitteltiefengeothermieLeistunginMW_36.setVisible(false);lyr_Gesamtmodernisierungspotenzial_37.setVisible(false);lyr_RealisierungschanceModernisierung_38.setVisible(false);lyr_Modernisierungsbedarf_39.setVisible(false);lyr_PVPotenzialnutzbareDachflchem_40.setVisible(false);lyr_PVPotenzialjhrlicherStromertrag_41.setVisible(false);lyr_PVPotenzialinstallierbareLeistungkW_42.setVisible(false);lyr_Wrmebedarf2045_43.setVisible(false);lyr_Wrmebedarf2035_44.setVisible(false);lyr_Wrmebedarf2025_45.setVisible(false);lyr_Stadtteil_46.setVisible(true);lyr_VerwaltungsgrenzeStadtBergheim_47.setVisible(true);
var layersList = [lyr_basemapdeWebRasterFarbe_0,group_Wrmelinie,group_Gebudeinformationen,group_Solarthermiepotenzial,group_Energietrger,group_GeothermieBaublockebene,group_GeothermieRasterebene,group_Modernisierungspotenziale,group_Photovoltaik,group_Energieeinsparungsszenariomoderat,lyr_Stadtteil_46,lyr_VerwaltungsgrenzeStadtBergheim_47];
lyr_AnzahlObjekteentlangWrmelinie_1.set('fieldAliases', {'fid': 'fid', 'WLD_ID': 'WLD_ID', 'Gemeinde': 'Gemeinde', 'AGS': 'AGS', 'Strassenla': 'Strassenla', 'RW_WW': 'RW_WW', 'GHD_PW': 'GHD_PW', 'RW_WW_GHD_': 'RW_WW_GHD_', 'Anzahl_Adr': 'Anzahl_Adr', 'Anzahl_Obj': 'Anzahl_Obj', 'Waermedich': 'Waermedich', 'Shape_Leng': 'Shape_Leng', });
lyr_GesamtwrmebedarfinklgewerblProzesswrme_2.set('fieldAliases', {'fid': 'fid', 'WLD_ID': 'WLD_ID', 'Gemeinde': 'Gemeinde', 'AGS': 'AGS', 'Strassenla': 'Strassenla', 'RW_WW': 'RW_WW', 'GHD_PW': 'GHD_PW', 'RW_WW_GHD_': 'RW_WW_GHD_', 'Anzahl_Adr': 'Anzahl_Adr', 'Anzahl_Obj': 'Anzahl_Obj', 'Waermedich': 'Waermedich', 'Shape_Leng': 'Shape_Leng', });
lyr_Wrmeliniendichte_3.set('fieldAliases', {'fid': 'fid', 'WLD_ID': 'WLD_ID', 'Gemeinde': 'Gemeinde', 'AGS': 'AGS', 'Strassenla': 'Strassenla', 'RW_WW': 'RW_WW', 'GHD_PW': 'GHD_PW', 'RW_WW_GHD_': 'RW_WW_GHD_', 'Anzahl_Adr': 'Anzahl_Adr', 'Anzahl_Obj': 'Anzahl_Obj', 'Waermedich': 'Waermedich', 'Shape_Leng': 'Shape_Leng', });
lyr_Gebudenutzung_4.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', });
lyr_GebudenachBeheizung_5.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', });
lyr_GebudeStadtteil_6.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', 'Name': 'Name', });
lyr_Nutzflche_7.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', });
lyr_WohngebudeNichtwohngebude_8.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', });
lyr_Gebudesektor_9.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', });
lyr_SpezifischerWrmebedarfObjektebeneRWWW_10.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', });
lyr_Hhem_11.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', });
lyr_AnzahlStockwerke_12.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', });
lyr_WrmebedarfObjektebeneRWWW_13.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', });
lyr_GebudeanzahlnachStadtteil_14.set('fieldAliases', {'_export_fid': '_export_fid', 'fid': 'fid', 'Name': 'Name', 'Einwohnerzahl': 'Einwohnerzahl', 'anz_beheizt': 'anz_beheizt', 'anz_unbeheizt': 'anz_unbeheizt', 'anz_gesamt': 'anz_gesamt', 'anz_beheizt_p': 'anz_beheizt_p', 'anz_beheizt_prozent': 'anz_beheizt_prozent', 'anz_unbeheizt_prozent': 'anz_unbeheizt_prozent', });
lyr_geschtzteEinwohnerzahljeGebude_15.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', 'Name': 'Name', 'sum': 'sum', 'Einwohnerzahl': 'Einwohnerzahl', 'EW_Gebäude': 'EW_Gebäude', });
lyr_WrmebedarfStadtteil_16.set('fieldAliases', {'fid': 'fid', 'gml_id': 'gml_id', 'citygml_fu': 'citygml_fu', 'Fest_ID': 'Fest_ID', 'Nutzung': 'Nutzung', 'beheizt': 'beheizt', 'STKW': 'STKW', 'Hoehe': 'Hoehe', 'Anz_Adr': 'Anz_Adr', 'Geb_Typ': 'Geb_Typ', 'WG_NWG': 'WG_NWG', 'GEBAEUDETY': 'GEBAEUDETY', 'NF': 'NF', 'WG_Typ': 'WG_Typ', 'NWG_Typ': 'NWG_Typ', 'Block_ID': 'Block_ID', 'sanierungs': 'sanierungs', 'Flur_ID': 'Flur_ID', 'Gemarkung_': 'Gemarkung_', 'Gemeinde': 'Gemeinde', 'Kreis': 'Kreis', 'Regierungs': 'Regierungs', 'Planungsre': 'Planungsre', 'Strasse': 'Strasse', 'HAUSNR': 'HAUSNR', 'HAUSNR_Zus': 'HAUSNR_Zus', 'RW_spez': 'RW_spez', 'RW': 'RW', 'WW_spez': 'WW_spez', 'WW': 'WW', 'RW_WW_spez': 'RW_WW_spez', 'RW_WW': 'RW_WW', 'Realis_wah': 'Realis_wah', 'Flurstueck': 'Flurstueck', 'Fortschrei': 'Fortschrei', 'Heizgradta': 'Heizgradta', 'WLD_ID': 'WLD_ID', 'Raster_ID': 'Raster_ID', 'AGS': 'AGS', 'Sektor': 'Sektor', 'Cluster_ID': 'Cluster_ID', 'JAZ_Luft': 'JAZ_Luft', 'JAZ_GT': 'JAZ_GT', 'MV_ID': 'MV_ID', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Nutzung_gruppiert': 'Nutzung_gruppiert', 'EW_Gewicht': 'EW_Gewicht', 'Name': 'Name', 'Einwohnerzahl': 'Einwohnerzahl', 'sum': 'sum', });
lyr_NutzbareFlche_17.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Flur_id': 'Flur_id', 'gemeinde': 'gemeinde', 'AGS': 'AGS', 'Nutzfl_m2': 'Nutzfl_m2', 'Pot_FK_kWh': 'Pot_FK_kWh', 'Po_PNS_kWh': 'Po_PNS_kWh', 'Po_POW_kWh': 'Po_POW_kWh', 'Pot_VR_kWh': 'Pot_VR_kWh', 'Stand': 'Stand', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_SolarthermiepotenzialFlur_18.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Flur_id': 'Flur_id', 'gemeinde': 'gemeinde', 'AGS': 'AGS', 'Nutzfl_m2': 'Nutzfl_m2', 'Pot_FK_kWh': 'Pot_FK_kWh', 'Po_PNS_kWh': 'Po_PNS_kWh', 'Po_POW_kWh': 'Po_POW_kWh', 'Pot_VR_kWh': 'Pot_VR_kWh', 'Stand': 'Stand', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_unbekannt_19.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Kohle_20.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Holz_21.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_ErneuerbareEnergien_22.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Fernwrme_23.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Strom_24.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_l_25.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Gas_26.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Hauptenergietrger_27.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_AnzahlGebudeEnergietrgerauswertung_28.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_AnzahlGebude_29.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_AnzahlbeheizterGebude_30.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_MitteltiefengeothermieEnergiemengeinkWh2045_31.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'AGS': 'AGS', 'Gemeinde': 'Gemeinde', 'ON_kWh_ist': 'ON_kWh_ist', 'ON_kWh_45': 'ON_kWh_45', 'MT_kWh_ist': 'MT_kWh_ist', 'MT_kWh_45': 'MT_kWh_45', 'Heizlast': 'Heizlast', 'Heizlast45': 'Heizlast45', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_MitteltiefengeothermieEnergiemengeinkWh_32.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'AGS': 'AGS', 'Gemeinde': 'Gemeinde', 'ON_kWh_ist': 'ON_kWh_ist', 'ON_kWh_45': 'ON_kWh_45', 'MT_kWh_ist': 'MT_kWh_ist', 'MT_kWh_45': 'MT_kWh_45', 'Heizlast': 'Heizlast', 'Heizlast45': 'Heizlast45', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_OberflchennaheGeothermieEnergiemengeinkWh2045_33.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'AGS': 'AGS', 'Gemeinde': 'Gemeinde', 'ON_kWh_ist': 'ON_kWh_ist', 'ON_kWh_45': 'ON_kWh_45', 'MT_kWh_ist': 'MT_kWh_ist', 'MT_kWh_45': 'MT_kWh_45', 'Heizlast': 'Heizlast', 'Heizlast45': 'Heizlast45', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_OberflchennaheGeothermieEnergiemengeinkWh_34.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'AGS': 'AGS', 'Gemeinde': 'Gemeinde', 'ON_kWh_ist': 'ON_kWh_ist', 'ON_kWh_45': 'ON_kWh_45', 'MT_kWh_ist': 'MT_kWh_ist', 'MT_kWh_45': 'MT_kWh_45', 'Heizlast': 'Heizlast', 'Heizlast45': 'Heizlast45', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_MitteltiefengeothermieEnergiemengeinGWh_35.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'fraction': 'fraction', 'Volllastst': 'Volllastst', 'MT_P50_MW': 'MT_P50_MW', 'MT_P10_MW': 'MT_P10_MW', 'MT_P90_MW': 'MT_P90_MW', 'T_P50_MW': 'T_P50_MW', 'T_P10_MW': 'T_P10_MW', 'T_P90_MW': 'T_P90_MW', 'MT_P50_GWh': 'MT_P50_GWh', 'MT_P10_GWh': 'MT_P10_GWh', 'MT_P90_GWh': 'MT_P90_GWh', 'T_P50_GWh': 'T_P50_GWh', 'T_P10_GWh': 'T_P10_GWh', 'T_P90_GWh': 'T_P90_GWh', 'Hinweis1': 'Hinweis1', 'Hinweis2': 'Hinweis2', 'Gemeinde': 'Gemeinde', 'AGS': 'AGS', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_MitteltiefengeothermieLeistunginMW_36.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'fraction': 'fraction', 'Volllastst': 'Volllastst', 'MT_P50_MW': 'MT_P50_MW', 'MT_P10_MW': 'MT_P10_MW', 'MT_P90_MW': 'MT_P90_MW', 'T_P50_MW': 'T_P50_MW', 'T_P10_MW': 'T_P10_MW', 'T_P90_MW': 'T_P90_MW', 'MT_P50_GWh': 'MT_P50_GWh', 'MT_P10_GWh': 'MT_P10_GWh', 'MT_P90_GWh': 'MT_P90_GWh', 'T_P50_GWh': 'T_P50_GWh', 'T_P10_GWh': 'T_P10_GWh', 'T_P90_GWh': 'T_P90_GWh', 'Hinweis1': 'Hinweis1', 'Hinweis2': 'Hinweis2', 'Gemeinde': 'Gemeinde', 'AGS': 'AGS', 'Stand': 'Stand', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Gesamtmodernisierungspotenzial_37.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_RealisierungschanceModernisierung_38.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Modernisierungsbedarf_39.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'AGS': 'AGS', 'Gemeindena': 'Gemeindena', 'Anz_beheiz': 'Anz_beheiz', 'AngebSumme': 'AngebSumme', 'GenMoPoten': 'GenMoPoten', 'RealChance': 'RealChance', 'GesMoPoten': 'GesMoPoten', 'GenMoPoKat': 'GenMoPoKat', 'RealChaKat': 'RealChaKat', 'GesMoPoKat': 'GesMoPoKat', 'Objekte': 'Objekte', 'Gas_abs': 'Gas_abs', 'Oel_abs': 'Oel_abs', 'Strom_abs': 'Strom_abs', 'Waerme_abs': 'Waerme_abs', 'EE_abs': 'EE_abs', 'Holz_abs': 'Holz_abs', 'Kohle_abs': 'Kohle_abs', 'unbekannt': 'unbekannt', 'Gas_p': 'Gas_p', 'Oel_p': 'Oel_p', 'Strom_p': 'Strom_p', 'Waerme_p': 'Waerme_p', 'EE_p': 'EE_p', 'Holz_p': 'Holz_p', 'Kohle_p': 'Kohle_p', 'unbek_p': 'unbek_p', 'HauptEnEnt': 'HauptEnEnt', 'HauptEnAnz': 'HauptEnAnz', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_PVPotenzialnutzbareDachflchem_40.set('fieldAliases', {'name': 'name', 'geb_id': 'geb_id', 'richtung': 'richtung', 'neigung': 'neigung', 'mod_id': 'mod_id', 'win_median': 'win_median', 'yr_median': 'yr_median', 'jan_median': 'jan_median', 'feb_median': 'feb_median', 'mrz_median': 'mrz_median', 'apr_median': 'apr_median', 'mai_median': 'mai_median', 'jun_median': 'jun_median', 'jul_median': 'jul_median', 'aug_median': 'aug_median', 'sep_median': 'sep_median', 'okt_median': 'okt_median', 'nov_median': 'nov_median', 'dez_median': 'dez_median', 'dachtyp': 'dachtyp', 'modarea': 'modarea', 'modarea_ow': 'modarea_ow', 'radabs': 'radabs', 'radabs_ow': 'radabs_ow', 'gradprz': 'gradprz', 'str': 'str', 'kw': 'kw', 'kwh_kwp': 'kwh_kwp', 'himmel_kat': 'himmel_kat', 'anzahl': 'anzahl', 'modanetto': 'modanetto', 'modanetto_': 'modanetto_', 'gem_gn': 'gem_gn', 'gem_kn': 'gem_kn', 'kreis_gn': 'kreis_gn', 'kreis_kn': 'kreis_kn', 'regierung_': 'regierung_', 'regierung1': 'regierung1', 'planung_be': 'planung_be', 'jahr': 'jahr', 'LANUK_ID': 'LANUK_ID', 'geom_Lengt': 'geom_Lengt', 'geom_Area': 'geom_Area', });
lyr_PVPotenzialjhrlicherStromertrag_41.set('fieldAliases', {'name': 'name', 'geb_id': 'geb_id', 'richtung': 'richtung', 'neigung': 'neigung', 'mod_id': 'mod_id', 'win_median': 'win_median', 'yr_median': 'yr_median', 'jan_median': 'jan_median', 'feb_median': 'feb_median', 'mrz_median': 'mrz_median', 'apr_median': 'apr_median', 'mai_median': 'mai_median', 'jun_median': 'jun_median', 'jul_median': 'jul_median', 'aug_median': 'aug_median', 'sep_median': 'sep_median', 'okt_median': 'okt_median', 'nov_median': 'nov_median', 'dez_median': 'dez_median', 'dachtyp': 'dachtyp', 'modarea': 'modarea', 'modarea_ow': 'modarea_ow', 'radabs': 'radabs', 'radabs_ow': 'radabs_ow', 'gradprz': 'gradprz', 'str': 'str', 'kw': 'kw', 'kwh_kwp': 'kwh_kwp', 'himmel_kat': 'himmel_kat', 'anzahl': 'anzahl', 'modanetto': 'modanetto', 'modanetto_': 'modanetto_', 'gem_gn': 'gem_gn', 'gem_kn': 'gem_kn', 'kreis_gn': 'kreis_gn', 'kreis_kn': 'kreis_kn', 'regierung_': 'regierung_', 'regierung1': 'regierung1', 'planung_be': 'planung_be', 'jahr': 'jahr', 'LANUK_ID': 'LANUK_ID', 'geom_Lengt': 'geom_Lengt', 'geom_Area': 'geom_Area', });
lyr_PVPotenzialinstallierbareLeistungkW_42.set('fieldAliases', {'name': 'name', 'geb_id': 'geb_id', 'richtung': 'richtung', 'neigung': 'neigung', 'mod_id': 'mod_id', 'win_median': 'win_median', 'yr_median': 'yr_median', 'jan_median': 'jan_median', 'feb_median': 'feb_median', 'mrz_median': 'mrz_median', 'apr_median': 'apr_median', 'mai_median': 'mai_median', 'jun_median': 'jun_median', 'jul_median': 'jul_median', 'aug_median': 'aug_median', 'sep_median': 'sep_median', 'okt_median': 'okt_median', 'nov_median': 'nov_median', 'dez_median': 'dez_median', 'dachtyp': 'dachtyp', 'modarea': 'modarea', 'modarea_ow': 'modarea_ow', 'radabs': 'radabs', 'radabs_ow': 'radabs_ow', 'gradprz': 'gradprz', 'str': 'str', 'kw': 'kw', 'kwh_kwp': 'kwh_kwp', 'himmel_kat': 'himmel_kat', 'anzahl': 'anzahl', 'modanetto': 'modanetto', 'modanetto_': 'modanetto_', 'gem_gn': 'gem_gn', 'gem_kn': 'gem_kn', 'kreis_gn': 'kreis_gn', 'kreis_kn': 'kreis_kn', 'regierung_': 'regierung_', 'regierung1': 'regierung1', 'planung_be': 'planung_be', 'jahr': 'jahr', 'LANUK_ID': 'LANUK_ID', 'geom_Lengt': 'geom_Lengt', 'geom_Area': 'geom_Area', });
lyr_Wrmebedarf2045_43.set('fieldAliases', {'fid': 'fid', 'Fest_ID': 'Fest_ID', 'WLD_ID': 'WLD_ID', 'RW_sp': 'RW_sp', 'RW': 'RW', 'WW_sp': 'WW_sp', 'WW': 'WW', 'RW_WW_sp': 'RW_WW_sp', 'RW_WW': 'RW_WW', 'RW_sp_m_25': 'RW_sp_m_25', 'RW_m_25': 'RW_m_25', 'WW_sp_m_25': 'WW_sp_m_25', 'WW_m_25': 'WW_m_25', 'RW_WW_sp_1': 'RW_WW_sp_1', 'RW_WW_m_25': 'RW_WW_m_25', 'RW_sp_m_30': 'RW_sp_m_30', 'RW_m_30': 'RW_m_30', 'WW_sp_m_30': 'WW_sp_m_30', 'WW_m_30': 'WW_m_30', 'RW_WW_sp_2': 'RW_WW_sp_2', 'RW_WW_m_30': 'RW_WW_m_30', 'RW_sp_m_35': 'RW_sp_m_35', 'RW_m_35': 'RW_m_35', 'WW_sp_m_35': 'WW_sp_m_35', 'WW_m_35': 'WW_m_35', 'RW_WW_sp_3': 'RW_WW_sp_3', 'RW_WW_m_35': 'RW_WW_m_35', 'RW_sp_m_40': 'RW_sp_m_40', 'RW_m_40': 'RW_m_40', 'WW_sp_m_40': 'WW_sp_m_40', 'WW_m_40': 'WW_m_40', 'RW_WW_sp_4': 'RW_WW_sp_4', 'RW_WW_m_40': 'RW_WW_m_40', 'RW_sp_m_45': 'RW_sp_m_45', 'RW_m_45': 'RW_m_45', 'WW_sp_m_45': 'WW_sp_m_45', 'WW_m_45': 'WW_m_45', 'RW_WW_sp_5': 'RW_WW_sp_5', 'RW_WW_m_45': 'RW_WW_m_45', 'Cluster_ID': 'Cluster_ID', 'San_Jahr': 'San_Jahr', 'San_Niveau': 'San_Niveau', 'San_Tiefe': 'San_Tiefe', 'AGS': 'AGS', 'Stand': 'Stand', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Wrmebedarf2035_44.set('fieldAliases', {'fid': 'fid', 'Fest_ID': 'Fest_ID', 'WLD_ID': 'WLD_ID', 'RW_sp': 'RW_sp', 'RW': 'RW', 'WW_sp': 'WW_sp', 'WW': 'WW', 'RW_WW_sp': 'RW_WW_sp', 'RW_WW': 'RW_WW', 'RW_sp_m_25': 'RW_sp_m_25', 'RW_m_25': 'RW_m_25', 'WW_sp_m_25': 'WW_sp_m_25', 'WW_m_25': 'WW_m_25', 'RW_WW_sp_1': 'RW_WW_sp_1', 'RW_WW_m_25': 'RW_WW_m_25', 'RW_sp_m_30': 'RW_sp_m_30', 'RW_m_30': 'RW_m_30', 'WW_sp_m_30': 'WW_sp_m_30', 'WW_m_30': 'WW_m_30', 'RW_WW_sp_2': 'RW_WW_sp_2', 'RW_WW_m_30': 'RW_WW_m_30', 'RW_sp_m_35': 'RW_sp_m_35', 'RW_m_35': 'RW_m_35', 'WW_sp_m_35': 'WW_sp_m_35', 'WW_m_35': 'WW_m_35', 'RW_WW_sp_3': 'RW_WW_sp_3', 'RW_WW_m_35': 'RW_WW_m_35', 'RW_sp_m_40': 'RW_sp_m_40', 'RW_m_40': 'RW_m_40', 'WW_sp_m_40': 'WW_sp_m_40', 'WW_m_40': 'WW_m_40', 'RW_WW_sp_4': 'RW_WW_sp_4', 'RW_WW_m_40': 'RW_WW_m_40', 'RW_sp_m_45': 'RW_sp_m_45', 'RW_m_45': 'RW_m_45', 'WW_sp_m_45': 'WW_sp_m_45', 'WW_m_45': 'WW_m_45', 'RW_WW_sp_5': 'RW_WW_sp_5', 'RW_WW_m_45': 'RW_WW_m_45', 'Cluster_ID': 'Cluster_ID', 'San_Jahr': 'San_Jahr', 'San_Niveau': 'San_Niveau', 'San_Tiefe': 'San_Tiefe', 'AGS': 'AGS', 'Stand': 'Stand', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Wrmebedarf2025_45.set('fieldAliases', {'fid': 'fid', 'Fest_ID': 'Fest_ID', 'WLD_ID': 'WLD_ID', 'RW_sp': 'RW_sp', 'RW': 'RW', 'WW_sp': 'WW_sp', 'WW': 'WW', 'RW_WW_sp': 'RW_WW_sp', 'RW_WW': 'RW_WW', 'RW_sp_m_25': 'RW_sp_m_25', 'RW_m_25': 'RW_m_25', 'WW_sp_m_25': 'WW_sp_m_25', 'WW_m_25': 'WW_m_25', 'RW_WW_sp_1': 'RW_WW_sp_1', 'RW_WW_m_25': 'RW_WW_m_25', 'RW_sp_m_30': 'RW_sp_m_30', 'RW_m_30': 'RW_m_30', 'WW_sp_m_30': 'WW_sp_m_30', 'WW_m_30': 'WW_m_30', 'RW_WW_sp_2': 'RW_WW_sp_2', 'RW_WW_m_30': 'RW_WW_m_30', 'RW_sp_m_35': 'RW_sp_m_35', 'RW_m_35': 'RW_m_35', 'WW_sp_m_35': 'WW_sp_m_35', 'WW_m_35': 'WW_m_35', 'RW_WW_sp_3': 'RW_WW_sp_3', 'RW_WW_m_35': 'RW_WW_m_35', 'RW_sp_m_40': 'RW_sp_m_40', 'RW_m_40': 'RW_m_40', 'WW_sp_m_40': 'WW_sp_m_40', 'WW_m_40': 'WW_m_40', 'RW_WW_sp_4': 'RW_WW_sp_4', 'RW_WW_m_40': 'RW_WW_m_40', 'RW_sp_m_45': 'RW_sp_m_45', 'RW_m_45': 'RW_m_45', 'WW_sp_m_45': 'WW_sp_m_45', 'WW_m_45': 'WW_m_45', 'RW_WW_sp_5': 'RW_WW_sp_5', 'RW_WW_m_45': 'RW_WW_m_45', 'Cluster_ID': 'Cluster_ID', 'San_Jahr': 'San_Jahr', 'San_Niveau': 'San_Niveau', 'San_Tiefe': 'San_Tiefe', 'AGS': 'AGS', 'Stand': 'Stand', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Stadtteil_46.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Einwohnerzahl': 'Einwohnerzahl', });
lyr_VerwaltungsgrenzeStadtBergheim_47.set('fieldAliases', {'ART': 'ART', 'GN': 'GN', 'KN': 'KN', 'STAND': 'STAND', });
lyr_AnzahlObjekteentlangWrmelinie_1.set('fieldImages', {'fid': 'Hidden', 'WLD_ID': 'Hidden', 'Gemeinde': 'Hidden', 'AGS': 'Hidden', 'Strassenla': 'Hidden', 'RW_WW': 'TextEdit', 'GHD_PW': 'Hidden', 'RW_WW_GHD_': 'Hidden', 'Anzahl_Adr': 'Hidden', 'Anzahl_Obj': 'Hidden', 'Waermedich': 'Hidden', 'Shape_Leng': 'Hidden', });
lyr_GesamtwrmebedarfinklgewerblProzesswrme_2.set('fieldImages', {'fid': 'Hidden', 'WLD_ID': 'Hidden', 'Gemeinde': 'Hidden', 'AGS': 'Hidden', 'Strassenla': 'Hidden', 'RW_WW': 'Hidden', 'GHD_PW': 'Hidden', 'RW_WW_GHD_': 'TextEdit', 'Anzahl_Adr': 'Hidden', 'Anzahl_Obj': 'Hidden', 'Waermedich': 'Hidden', 'Shape_Leng': 'Hidden', });
lyr_Wrmeliniendichte_3.set('fieldImages', {'fid': 'Hidden', 'WLD_ID': 'Hidden', 'Gemeinde': 'Hidden', 'AGS': 'Hidden', 'Strassenla': 'Hidden', 'RW_WW': 'Hidden', 'GHD_PW': 'Hidden', 'RW_WW_GHD_': 'Hidden', 'Anzahl_Adr': 'Hidden', 'Anzahl_Obj': 'Hidden', 'Waermedich': 'TextEdit', 'Shape_Leng': 'Hidden', });
lyr_Gebudenutzung_4.set('fieldImages', {'fid': 'TextEdit', 'gml_id': 'TextEdit', 'citygml_fu': 'TextEdit', 'Fest_ID': 'TextEdit', 'Nutzung': 'TextEdit', 'beheizt': 'Range', 'STKW': 'Range', 'Hoehe': 'TextEdit', 'Anz_Adr': 'Range', 'Geb_Typ': 'TextEdit', 'WG_NWG': 'TextEdit', 'GEBAEUDETY': 'TextEdit', 'NF': 'TextEdit', 'WG_Typ': 'TextEdit', 'NWG_Typ': 'TextEdit', 'Block_ID': 'TextEdit', 'sanierungs': 'Range', 'Flur_ID': 'TextEdit', 'Gemarkung_': 'TextEdit', 'Gemeinde': 'TextEdit', 'Kreis': 'TextEdit', 'Regierungs': 'TextEdit', 'Planungsre': 'TextEdit', 'Strasse': 'TextEdit', 'HAUSNR': 'Range', 'HAUSNR_Zus': 'TextEdit', 'RW_spez': 'TextEdit', 'RW': 'TextEdit', 'WW_spez': 'TextEdit', 'WW': 'TextEdit', 'RW_WW_spez': 'TextEdit', 'RW_WW': 'TextEdit', 'Realis_wah': 'TextEdit', 'Flurstueck': 'TextEdit', 'Fortschrei': 'TextEdit', 'Heizgradta': 'TextEdit', 'WLD_ID': 'TextEdit', 'Raster_ID': 'TextEdit', 'AGS': 'TextEdit', 'Sektor': 'TextEdit', 'Cluster_ID': 'TextEdit', 'JAZ_Luft': 'TextEdit', 'JAZ_GT': 'TextEdit', 'MV_ID': 'TextEdit', 'Stand': 'DateTime', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Nutzung_gruppiert': 'TextEdit', 'EW_Gewicht': '', });
lyr_GebudenachBeheizung_5.set('fieldImages', {'fid': 'TextEdit', 'gml_id': 'TextEdit', 'citygml_fu': 'TextEdit', 'Fest_ID': 'TextEdit', 'Nutzung': 'TextEdit', 'beheizt': 'Range', 'STKW': 'Range', 'Hoehe': 'TextEdit', 'Anz_Adr': 'Range', 'Geb_Typ': 'TextEdit', 'WG_NWG': 'TextEdit', 'GEBAEUDETY': 'TextEdit', 'NF': 'TextEdit', 'WG_Typ': 'TextEdit', 'NWG_Typ': 'TextEdit', 'Block_ID': 'TextEdit', 'sanierungs': 'Range', 'Flur_ID': 'TextEdit', 'Gemarkung_': 'TextEdit', 'Gemeinde': 'TextEdit', 'Kreis': 'TextEdit', 'Regierungs': 'TextEdit', 'Planungsre': 'TextEdit', 'Strasse': 'TextEdit', 'HAUSNR': 'Range', 'HAUSNR_Zus': 'TextEdit', 'RW_spez': 'TextEdit', 'RW': 'TextEdit', 'WW_spez': 'TextEdit', 'WW': 'TextEdit', 'RW_WW_spez': 'TextEdit', 'RW_WW': 'TextEdit', 'Realis_wah': 'TextEdit', 'Flurstueck': 'TextEdit', 'Fortschrei': 'TextEdit', 'Heizgradta': 'TextEdit', 'WLD_ID': 'TextEdit', 'Raster_ID': 'TextEdit', 'AGS': 'TextEdit', 'Sektor': 'TextEdit', 'Cluster_ID': 'TextEdit', 'JAZ_Luft': 'TextEdit', 'JAZ_GT': 'TextEdit', 'MV_ID': 'TextEdit', 'Stand': 'DateTime', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Nutzung_gruppiert': '', 'EW_Gewicht': '', });
lyr_GebudeStadtteil_6.set('fieldImages', {'fid': 'TextEdit', 'gml_id': 'TextEdit', 'citygml_fu': 'TextEdit', 'Fest_ID': 'TextEdit', 'Nutzung': 'TextEdit', 'beheizt': 'Range', 'STKW': 'Range', 'Hoehe': 'TextEdit', 'Anz_Adr': 'Range', 'Geb_Typ': 'TextEdit', 'WG_NWG': 'TextEdit', 'GEBAEUDETY': 'TextEdit', 'NF': 'TextEdit', 'WG_Typ': 'TextEdit', 'NWG_Typ': 'TextEdit', 'Block_ID': 'TextEdit', 'sanierungs': 'Range', 'Flur_ID': 'TextEdit', 'Gemarkung_': 'TextEdit', 'Gemeinde': 'TextEdit', 'Kreis': 'TextEdit', 'Regierungs': 'TextEdit', 'Planungsre': 'TextEdit', 'Strasse': 'TextEdit', 'HAUSNR': 'Range', 'HAUSNR_Zus': 'TextEdit', 'RW_spez': 'TextEdit', 'RW': 'TextEdit', 'WW_spez': 'TextEdit', 'WW': 'TextEdit', 'RW_WW_spez': 'TextEdit', 'RW_WW': 'TextEdit', 'Realis_wah': 'TextEdit', 'Flurstueck': 'TextEdit', 'Fortschrei': 'TextEdit', 'Heizgradta': 'TextEdit', 'WLD_ID': 'TextEdit', 'Raster_ID': 'TextEdit', 'AGS': 'TextEdit', 'Sektor': 'TextEdit', 'Cluster_ID': 'TextEdit', 'JAZ_Luft': 'TextEdit', 'JAZ_GT': 'TextEdit', 'MV_ID': 'TextEdit', 'Stand': 'DateTime', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Nutzung_gruppiert': 'TextEdit', 'EW_Gewicht': 'TextEdit', 'Name': 'TextEdit', });
lyr_Nutzflche_7.set('fieldImages', {'fid': 'Hidden', 'gml_id': 'Hidden', 'citygml_fu': 'Hidden', 'Fest_ID': 'Hidden', 'Nutzung': 'Hidden', 'beheizt': 'Hidden', 'STKW': 'Hidden', 'Hoehe': 'Hidden', 'Anz_Adr': 'Hidden', 'Geb_Typ': 'Hidden', 'WG_NWG': 'Hidden', 'GEBAEUDETY': 'Hidden', 'NF': 'TextEdit', 'WG_Typ': 'Hidden', 'NWG_Typ': 'Hidden', 'Block_ID': 'Hidden', 'sanierungs': 'Hidden', 'Flur_ID': 'Hidden', 'Gemarkung_': 'Hidden', 'Gemeinde': 'Hidden', 'Kreis': 'Hidden', 'Regierungs': 'Hidden', 'Planungsre': 'Hidden', 'Strasse': 'Hidden', 'HAUSNR': 'Hidden', 'HAUSNR_Zus': 'Hidden', 'RW_spez': 'Hidden', 'RW': 'Hidden', 'WW_spez': 'Hidden', 'WW': 'Hidden', 'RW_WW_spez': 'Hidden', 'RW_WW': 'Hidden', 'Realis_wah': 'Hidden', 'Flurstueck': 'Hidden', 'Fortschrei': 'Hidden', 'Heizgradta': 'Hidden', 'WLD_ID': 'Hidden', 'Raster_ID': 'Hidden', 'AGS': 'Hidden', 'Sektor': 'Hidden', 'Cluster_ID': 'Hidden', 'JAZ_Luft': 'Hidden', 'JAZ_GT': 'Hidden', 'MV_ID': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', 'Nutzung_gruppiert': 'Hidden', 'EW_Gewicht': 'Hidden', });
lyr_WohngebudeNichtwohngebude_8.set('fieldImages', {'fid': 'TextEdit', 'gml_id': 'TextEdit', 'citygml_fu': 'TextEdit', 'Fest_ID': 'TextEdit', 'Nutzung': 'TextEdit', 'beheizt': 'Range', 'STKW': 'Range', 'Hoehe': 'TextEdit', 'Anz_Adr': 'Range', 'Geb_Typ': 'TextEdit', 'WG_NWG': 'TextEdit', 'GEBAEUDETY': 'TextEdit', 'NF': 'TextEdit', 'WG_Typ': 'TextEdit', 'NWG_Typ': 'TextEdit', 'Block_ID': 'TextEdit', 'sanierungs': 'Range', 'Flur_ID': 'TextEdit', 'Gemarkung_': 'TextEdit', 'Gemeinde': 'TextEdit', 'Kreis': 'TextEdit', 'Regierungs': 'TextEdit', 'Planungsre': 'TextEdit', 'Strasse': 'TextEdit', 'HAUSNR': 'Range', 'HAUSNR_Zus': 'TextEdit', 'RW_spez': 'TextEdit', 'RW': 'TextEdit', 'WW_spez': 'TextEdit', 'WW': 'TextEdit', 'RW_WW_spez': 'TextEdit', 'RW_WW': 'TextEdit', 'Realis_wah': 'TextEdit', 'Flurstueck': 'TextEdit', 'Fortschrei': 'TextEdit', 'Heizgradta': 'TextEdit', 'WLD_ID': 'TextEdit', 'Raster_ID': 'TextEdit', 'AGS': 'TextEdit', 'Sektor': 'TextEdit', 'Cluster_ID': 'TextEdit', 'JAZ_Luft': 'TextEdit', 'JAZ_GT': 'TextEdit', 'MV_ID': 'TextEdit', 'Stand': 'DateTime', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Nutzung_gruppiert': '', 'EW_Gewicht': '', });
lyr_Gebudesektor_9.set('fieldImages', {'fid': 'TextEdit', 'gml_id': 'TextEdit', 'citygml_fu': 'TextEdit', 'Fest_ID': 'TextEdit', 'Nutzung': 'TextEdit', 'beheizt': 'Range', 'STKW': 'Range', 'Hoehe': 'TextEdit', 'Anz_Adr': 'Range', 'Geb_Typ': 'TextEdit', 'WG_NWG': 'TextEdit', 'GEBAEUDETY': 'TextEdit', 'NF': 'TextEdit', 'WG_Typ': 'TextEdit', 'NWG_Typ': 'TextEdit', 'Block_ID': 'TextEdit', 'sanierungs': 'Range', 'Flur_ID': 'TextEdit', 'Gemarkung_': 'TextEdit', 'Gemeinde': 'TextEdit', 'Kreis': 'TextEdit', 'Regierungs': 'TextEdit', 'Planungsre': 'TextEdit', 'Strasse': 'TextEdit', 'HAUSNR': 'Range', 'HAUSNR_Zus': 'TextEdit', 'RW_spez': 'TextEdit', 'RW': 'TextEdit', 'WW_spez': 'TextEdit', 'WW': 'TextEdit', 'RW_WW_spez': 'TextEdit', 'RW_WW': 'TextEdit', 'Realis_wah': 'TextEdit', 'Flurstueck': 'TextEdit', 'Fortschrei': 'TextEdit', 'Heizgradta': 'TextEdit', 'WLD_ID': 'TextEdit', 'Raster_ID': 'TextEdit', 'AGS': 'TextEdit', 'Sektor': 'TextEdit', 'Cluster_ID': 'TextEdit', 'JAZ_Luft': 'TextEdit', 'JAZ_GT': 'TextEdit', 'MV_ID': 'TextEdit', 'Stand': 'DateTime', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Nutzung_gruppiert': '', 'EW_Gewicht': '', });
lyr_SpezifischerWrmebedarfObjektebeneRWWW_10.set('fieldImages', {'fid': 'Hidden', 'gml_id': 'Hidden', 'citygml_fu': 'Hidden', 'Fest_ID': 'Hidden', 'Nutzung': 'Hidden', 'beheizt': 'Hidden', 'STKW': 'Hidden', 'Hoehe': 'Hidden', 'Anz_Adr': 'Hidden', 'Geb_Typ': 'Hidden', 'WG_NWG': 'Hidden', 'GEBAEUDETY': 'Hidden', 'NF': 'Hidden', 'WG_Typ': 'Hidden', 'NWG_Typ': 'Hidden', 'Block_ID': 'Hidden', 'sanierungs': 'Hidden', 'Flur_ID': 'Hidden', 'Gemarkung_': 'Hidden', 'Gemeinde': 'Hidden', 'Kreis': 'Hidden', 'Regierungs': 'Hidden', 'Planungsre': 'Hidden', 'Strasse': 'Hidden', 'HAUSNR': 'Hidden', 'HAUSNR_Zus': 'Hidden', 'RW_spez': 'Hidden', 'RW': 'Hidden', 'WW_spez': 'Hidden', 'WW': 'Hidden', 'RW_WW_spez': 'TextEdit', 'RW_WW': 'Hidden', 'Realis_wah': 'Hidden', 'Flurstueck': 'Hidden', 'Fortschrei': 'Hidden', 'Heizgradta': 'Hidden', 'WLD_ID': 'Hidden', 'Raster_ID': 'Hidden', 'AGS': 'Hidden', 'Sektor': 'Hidden', 'Cluster_ID': 'Hidden', 'JAZ_Luft': 'Hidden', 'JAZ_GT': 'Hidden', 'MV_ID': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', 'Nutzung_gruppiert': 'Hidden', 'EW_Gewicht': 'Hidden', });
lyr_Hhem_11.set('fieldImages', {'fid': 'Hidden', 'gml_id': 'Hidden', 'citygml_fu': 'Hidden', 'Fest_ID': 'Hidden', 'Nutzung': 'Hidden', 'beheizt': 'Hidden', 'STKW': 'Hidden', 'Hoehe': 'TextEdit', 'Anz_Adr': 'Hidden', 'Geb_Typ': 'Hidden', 'WG_NWG': 'Hidden', 'GEBAEUDETY': 'Hidden', 'NF': 'Hidden', 'WG_Typ': 'Hidden', 'NWG_Typ': 'Hidden', 'Block_ID': 'Hidden', 'sanierungs': 'Hidden', 'Flur_ID': 'Hidden', 'Gemarkung_': 'Hidden', 'Gemeinde': 'Hidden', 'Kreis': 'Hidden', 'Regierungs': 'Hidden', 'Planungsre': 'Hidden', 'Strasse': 'Hidden', 'HAUSNR': 'Hidden', 'HAUSNR_Zus': 'Hidden', 'RW_spez': 'Hidden', 'RW': 'Hidden', 'WW_spez': 'Hidden', 'WW': 'Hidden', 'RW_WW_spez': 'Hidden', 'RW_WW': 'Hidden', 'Realis_wah': 'Hidden', 'Flurstueck': 'Hidden', 'Fortschrei': 'Hidden', 'Heizgradta': 'Hidden', 'WLD_ID': 'Hidden', 'Raster_ID': 'Hidden', 'AGS': 'Hidden', 'Sektor': 'Hidden', 'Cluster_ID': 'Hidden', 'JAZ_Luft': 'Hidden', 'JAZ_GT': 'Hidden', 'MV_ID': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', 'Nutzung_gruppiert': 'Hidden', 'EW_Gewicht': 'Hidden', });
lyr_AnzahlStockwerke_12.set('fieldImages', {'fid': 'Hidden', 'gml_id': 'Hidden', 'citygml_fu': 'Hidden', 'Fest_ID': 'Hidden', 'Nutzung': 'Hidden', 'beheizt': 'Hidden', 'STKW': 'Range', 'Hoehe': 'Hidden', 'Anz_Adr': 'Hidden', 'Geb_Typ': 'Hidden', 'WG_NWG': 'Hidden', 'GEBAEUDETY': 'Hidden', 'NF': 'Hidden', 'WG_Typ': 'Hidden', 'NWG_Typ': 'Hidden', 'Block_ID': 'Hidden', 'sanierungs': 'Hidden', 'Flur_ID': 'Hidden', 'Gemarkung_': 'Hidden', 'Gemeinde': 'Hidden', 'Kreis': 'Hidden', 'Regierungs': 'Hidden', 'Planungsre': 'Hidden', 'Strasse': 'Hidden', 'HAUSNR': 'Hidden', 'HAUSNR_Zus': 'Hidden', 'RW_spez': 'Hidden', 'RW': 'Hidden', 'WW_spez': 'Hidden', 'WW': 'Hidden', 'RW_WW_spez': 'Hidden', 'RW_WW': 'Hidden', 'Realis_wah': 'Hidden', 'Flurstueck': 'Hidden', 'Fortschrei': 'Hidden', 'Heizgradta': 'Hidden', 'WLD_ID': 'Hidden', 'Raster_ID': 'Hidden', 'AGS': 'Hidden', 'Sektor': 'Hidden', 'Cluster_ID': 'Hidden', 'JAZ_Luft': 'Hidden', 'JAZ_GT': 'Hidden', 'MV_ID': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', 'Nutzung_gruppiert': 'Hidden', 'EW_Gewicht': 'Hidden', });
lyr_WrmebedarfObjektebeneRWWW_13.set('fieldImages', {'fid': 'Hidden', 'gml_id': 'Hidden', 'citygml_fu': 'Hidden', 'Fest_ID': 'Hidden', 'Nutzung': 'Hidden', 'beheizt': 'Hidden', 'STKW': 'Hidden', 'Hoehe': 'Hidden', 'Anz_Adr': 'Hidden', 'Geb_Typ': 'Hidden', 'WG_NWG': 'Hidden', 'GEBAEUDETY': 'Hidden', 'NF': 'Hidden', 'WG_Typ': 'Hidden', 'NWG_Typ': 'Hidden', 'Block_ID': 'Hidden', 'sanierungs': 'Hidden', 'Flur_ID': 'Hidden', 'Gemarkung_': 'Hidden', 'Gemeinde': 'Hidden', 'Kreis': 'Hidden', 'Regierungs': 'Hidden', 'Planungsre': 'Hidden', 'Strasse': 'Hidden', 'HAUSNR': 'Hidden', 'HAUSNR_Zus': 'Hidden', 'RW_spez': 'Hidden', 'RW': 'Hidden', 'WW_spez': 'Hidden', 'WW': 'Hidden', 'RW_WW_spez': 'Hidden', 'RW_WW': 'TextEdit', 'Realis_wah': 'Hidden', 'Flurstueck': 'Hidden', 'Fortschrei': 'Hidden', 'Heizgradta': 'Hidden', 'WLD_ID': 'Hidden', 'Raster_ID': 'Hidden', 'AGS': 'Hidden', 'Sektor': 'Hidden', 'Cluster_ID': 'Hidden', 'JAZ_Luft': 'Hidden', 'JAZ_GT': 'Hidden', 'MV_ID': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', 'Nutzung_gruppiert': 'Hidden', 'EW_Gewicht': 'Hidden', });
lyr_GebudeanzahlnachStadtteil_14.set('fieldImages', {'_export_fid': 'Hidden', 'fid': 'Hidden', 'Name': 'Hidden', 'Einwohnerzahl': 'Range', 'anz_beheizt': 'Hidden', 'anz_unbeheizt': 'Hidden', 'anz_gesamt': 'Hidden', 'anz_beheizt_p': 'Hidden', 'anz_beheizt_prozent': 'Hidden', 'anz_unbeheizt_prozent': 'Hidden', });
lyr_geschtzteEinwohnerzahljeGebude_15.set('fieldImages', {'fid': 'Hidden', 'gml_id': 'Hidden', 'citygml_fu': 'Hidden', 'Fest_ID': 'Hidden', 'Nutzung': 'Hidden', 'beheizt': 'Hidden', 'STKW': 'Hidden', 'Hoehe': 'Hidden', 'Anz_Adr': 'Hidden', 'Geb_Typ': 'Hidden', 'WG_NWG': 'Hidden', 'GEBAEUDETY': 'Hidden', 'NF': 'Hidden', 'WG_Typ': 'Hidden', 'NWG_Typ': 'Hidden', 'Block_ID': 'Hidden', 'sanierungs': 'Hidden', 'Flur_ID': 'Hidden', 'Gemarkung_': 'Hidden', 'Gemeinde': 'Hidden', 'Kreis': 'Hidden', 'Regierungs': 'Hidden', 'Planungsre': 'Hidden', 'Strasse': 'Hidden', 'HAUSNR': 'Hidden', 'HAUSNR_Zus': 'Hidden', 'RW_spez': 'Hidden', 'RW': 'Hidden', 'WW_spez': 'Hidden', 'WW': 'Hidden', 'RW_WW_spez': 'Hidden', 'RW_WW': 'Hidden', 'Realis_wah': 'Hidden', 'Flurstueck': 'Hidden', 'Fortschrei': 'Hidden', 'Heizgradta': 'Hidden', 'WLD_ID': 'Hidden', 'Raster_ID': 'Hidden', 'AGS': 'Hidden', 'Sektor': 'Hidden', 'Cluster_ID': 'Hidden', 'JAZ_Luft': 'Hidden', 'JAZ_GT': 'Hidden', 'MV_ID': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', 'Nutzung_gruppiert': 'Hidden', 'EW_Gewicht': 'Hidden', 'Name': 'Hidden', 'sum': 'Hidden', 'Einwohnerzahl': 'Hidden', 'EW_Gebäude': 'TextEdit', });
lyr_WrmebedarfStadtteil_16.set('fieldImages', {'fid': 'Hidden', 'gml_id': 'Hidden', 'citygml_fu': 'Hidden', 'Fest_ID': 'Hidden', 'Nutzung': 'Hidden', 'beheizt': 'Hidden', 'STKW': 'Hidden', 'Hoehe': 'Hidden', 'Anz_Adr': 'Hidden', 'Geb_Typ': 'Hidden', 'WG_NWG': 'Hidden', 'GEBAEUDETY': 'Hidden', 'NF': 'Hidden', 'WG_Typ': 'Hidden', 'NWG_Typ': 'Hidden', 'Block_ID': 'Hidden', 'sanierungs': 'Hidden', 'Flur_ID': 'Hidden', 'Gemarkung_': 'Hidden', 'Gemeinde': 'Hidden', 'Kreis': 'Hidden', 'Regierungs': 'Hidden', 'Planungsre': 'Hidden', 'Strasse': 'Hidden', 'HAUSNR': 'Hidden', 'HAUSNR_Zus': 'Hidden', 'RW_spez': 'Hidden', 'RW': 'Hidden', 'WW_spez': 'Hidden', 'WW': 'Hidden', 'RW_WW_spez': 'Hidden', 'RW_WW': 'Hidden', 'Realis_wah': 'Hidden', 'Flurstueck': 'Hidden', 'Fortschrei': 'Hidden', 'Heizgradta': 'Hidden', 'WLD_ID': 'Hidden', 'Raster_ID': 'Hidden', 'AGS': 'Hidden', 'Sektor': 'Hidden', 'Cluster_ID': 'Hidden', 'JAZ_Luft': 'Hidden', 'JAZ_GT': 'Hidden', 'MV_ID': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', 'Nutzung_gruppiert': 'Hidden', 'EW_Gewicht': 'Hidden', 'Name': 'Hidden', 'Einwohnerzahl': 'Hidden', 'sum': 'TextEdit', });
lyr_NutzbareFlche_17.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'Flur_id': 'Hidden', 'gemeinde': 'Hidden', 'AGS': 'Hidden', 'Nutzfl_m2': 'TextEdit', 'Pot_FK_kWh': 'Hidden', 'Po_PNS_kWh': 'Hidden', 'Po_POW_kWh': 'Hidden', 'Pot_VR_kWh': 'Hidden', 'Stand': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', });
lyr_SolarthermiepotenzialFlur_18.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'Flur_id': 'Hidden', 'gemeinde': 'Hidden', 'AGS': 'Hidden', 'Nutzfl_m2': 'Hidden', 'Pot_FK_kWh': 'TextEdit', 'Po_PNS_kWh': 'Hidden', 'Po_POW_kWh': 'Hidden', 'Pot_VR_kWh': 'Hidden', 'Stand': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', });
lyr_unbekannt_19.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'TextEdit', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_Kohle_20.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'TextEdit', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_Holz_21.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'TextEdit', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_ErneuerbareEnergien_22.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'TextEdit', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_Fernwrme_23.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'TextEdit', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_Strom_24.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'TextEdit', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_l_25.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'TextEdit', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_Gas_26.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'TextEdit', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_Hauptenergietrger_27.set('fieldImages', {'fid': 'TextEdit', 'block_id': 'TextEdit', 'AGS': 'TextEdit', 'Gemeindena': 'TextEdit', 'Anz_beheiz': 'TextEdit', 'AngebSumme': 'TextEdit', 'GenMoPoten': 'TextEdit', 'RealChance': 'TextEdit', 'GesMoPoten': 'TextEdit', 'GenMoPoKat': 'TextEdit', 'RealChaKat': 'TextEdit', 'GesMoPoKat': 'TextEdit', 'Objekte': 'TextEdit', 'Gas_abs': 'TextEdit', 'Oel_abs': 'TextEdit', 'Strom_abs': 'TextEdit', 'Waerme_abs': 'TextEdit', 'EE_abs': 'TextEdit', 'Holz_abs': 'TextEdit', 'Kohle_abs': 'TextEdit', 'unbekannt': 'TextEdit', 'Gas_p': 'TextEdit', 'Oel_p': 'TextEdit', 'Strom_p': 'TextEdit', 'Waerme_p': 'TextEdit', 'EE_p': 'TextEdit', 'Holz_p': 'TextEdit', 'Kohle_p': 'TextEdit', 'unbek_p': 'TextEdit', 'HauptEnEnt': 'TextEdit', 'HauptEnAnz': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_AnzahlGebudeEnergietrgerauswertung_28.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'TextEdit', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_AnzahlGebude_29.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'TextEdit', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_AnzahlbeheizterGebude_30.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'TextEdit', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_MitteltiefengeothermieEnergiemengeinkWh2045_31.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'AGS': 'Hidden', 'Gemeinde': 'Hidden', 'ON_kWh_ist': 'Hidden', 'ON_kWh_45': 'Hidden', 'MT_kWh_ist': 'Hidden', 'MT_kWh_45': 'TextEdit', 'Heizlast': 'Hidden', 'Heizlast45': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_MitteltiefengeothermieEnergiemengeinkWh_32.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'AGS': 'Hidden', 'Gemeinde': 'Hidden', 'ON_kWh_ist': 'Hidden', 'ON_kWh_45': 'Hidden', 'MT_kWh_ist': 'TextEdit', 'MT_kWh_45': 'Hidden', 'Heizlast': 'Hidden', 'Heizlast45': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_OberflchennaheGeothermieEnergiemengeinkWh2045_33.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'AGS': 'Hidden', 'Gemeinde': 'Hidden', 'ON_kWh_ist': 'Hidden', 'ON_kWh_45': 'TextEdit', 'MT_kWh_ist': 'Hidden', 'MT_kWh_45': 'Hidden', 'Heizlast': 'Hidden', 'Heizlast45': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_OberflchennaheGeothermieEnergiemengeinkWh_34.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'AGS': 'Hidden', 'Gemeinde': 'Hidden', 'ON_kWh_ist': 'TextEdit', 'ON_kWh_45': 'Hidden', 'MT_kWh_ist': 'Hidden', 'MT_kWh_45': 'Hidden', 'Heizlast': 'Hidden', 'Heizlast45': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_MitteltiefengeothermieEnergiemengeinGWh_35.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'fraction': 'Hidden', 'Volllastst': 'Hidden', 'MT_P50_MW': 'Hidden', 'MT_P10_MW': 'Hidden', 'MT_P90_MW': 'Hidden', 'T_P50_MW': 'Hidden', 'T_P10_MW': 'Hidden', 'T_P90_MW': 'Hidden', 'MT_P50_GWh': 'TextEdit', 'MT_P10_GWh': 'Hidden', 'MT_P90_GWh': 'Hidden', 'T_P50_GWh': 'Hidden', 'T_P10_GWh': 'Hidden', 'T_P90_GWh': 'Hidden', 'Hinweis1': 'Hidden', 'Hinweis2': 'Hidden', 'Gemeinde': 'Hidden', 'AGS': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_MitteltiefengeothermieLeistunginMW_36.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'fraction': 'Hidden', 'Volllastst': 'Hidden', 'MT_P50_MW': 'TextEdit', 'MT_P10_MW': 'Hidden', 'MT_P90_MW': 'Hidden', 'T_P50_MW': 'Hidden', 'T_P10_MW': 'Hidden', 'T_P90_MW': 'Hidden', 'MT_P50_GWh': 'Hidden', 'MT_P10_GWh': 'Hidden', 'MT_P90_GWh': 'Hidden', 'T_P50_GWh': 'Hidden', 'T_P10_GWh': 'Hidden', 'T_P90_GWh': 'Hidden', 'Hinweis1': 'Hidden', 'Hinweis2': 'Hidden', 'Gemeinde': 'Hidden', 'AGS': 'Hidden', 'Stand': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_Gesamtmodernisierungspotenzial_37.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'Hidden', 'GesMoPoten': 'TextEdit', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_RealisierungschanceModernisierung_38.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'Hidden', 'RealChance': 'TextEdit', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_Modernisierungsbedarf_39.set('fieldImages', {'fid': 'Hidden', 'block_id': 'Hidden', 'AGS': 'Hidden', 'Gemeindena': 'Hidden', 'Anz_beheiz': 'Hidden', 'AngebSumme': 'Hidden', 'GenMoPoten': 'TextEdit', 'RealChance': 'Hidden', 'GesMoPoten': 'Hidden', 'GenMoPoKat': 'Hidden', 'RealChaKat': 'Hidden', 'GesMoPoKat': 'Hidden', 'Objekte': 'Hidden', 'Gas_abs': 'Hidden', 'Oel_abs': 'Hidden', 'Strom_abs': 'Hidden', 'Waerme_abs': 'Hidden', 'EE_abs': 'Hidden', 'Holz_abs': 'Hidden', 'Kohle_abs': 'Hidden', 'unbekannt': 'Hidden', 'Gas_p': 'Hidden', 'Oel_p': 'Hidden', 'Strom_p': 'Hidden', 'Waerme_p': 'Hidden', 'EE_p': 'Hidden', 'Holz_p': 'Hidden', 'Kohle_p': 'Hidden', 'unbek_p': 'Hidden', 'HauptEnEnt': 'Hidden', 'HauptEnAnz': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_PVPotenzialnutzbareDachflchem_40.set('fieldImages', {'name': 'Hidden', 'geb_id': 'Hidden', 'richtung': 'Hidden', 'neigung': 'Hidden', 'mod_id': 'Hidden', 'win_median': 'Hidden', 'yr_median': 'Hidden', 'jan_median': 'Hidden', 'feb_median': 'Hidden', 'mrz_median': 'Hidden', 'apr_median': 'Hidden', 'mai_median': 'Hidden', 'jun_median': 'Hidden', 'jul_median': 'Hidden', 'aug_median': 'Hidden', 'sep_median': 'Hidden', 'okt_median': 'Hidden', 'nov_median': 'Hidden', 'dez_median': 'Hidden', 'dachtyp': 'Hidden', 'modarea': 'TextEdit', 'modarea_ow': 'Hidden', 'radabs': 'Hidden', 'radabs_ow': 'Hidden', 'gradprz': 'Hidden', 'str': 'Hidden', 'kw': 'Hidden', 'kwh_kwp': 'Hidden', 'himmel_kat': 'Hidden', 'anzahl': 'Hidden', 'modanetto': 'Hidden', 'modanetto_': 'Hidden', 'gem_gn': 'Hidden', 'gem_kn': 'Hidden', 'kreis_gn': 'Hidden', 'kreis_kn': 'Hidden', 'regierung_': 'Hidden', 'regierung1': 'Hidden', 'planung_be': 'Hidden', 'jahr': 'Hidden', 'LANUK_ID': 'Hidden', 'geom_Lengt': 'Hidden', 'geom_Area': 'Hidden', });
lyr_PVPotenzialjhrlicherStromertrag_41.set('fieldImages', {'name': 'Hidden', 'geb_id': 'Hidden', 'richtung': 'Hidden', 'neigung': 'Hidden', 'mod_id': 'Hidden', 'win_median': 'Hidden', 'yr_median': 'TextEdit', 'jan_median': 'Hidden', 'feb_median': 'Hidden', 'mrz_median': 'Hidden', 'apr_median': 'Hidden', 'mai_median': 'Hidden', 'jun_median': 'Hidden', 'jul_median': 'Hidden', 'aug_median': 'Hidden', 'sep_median': 'Hidden', 'okt_median': 'Hidden', 'nov_median': 'Hidden', 'dez_median': 'Hidden', 'dachtyp': 'Hidden', 'modarea': 'Hidden', 'modarea_ow': 'Hidden', 'radabs': 'Hidden', 'radabs_ow': 'Hidden', 'gradprz': 'Hidden', 'str': 'Hidden', 'kw': 'Hidden', 'kwh_kwp': 'Hidden', 'himmel_kat': 'Hidden', 'anzahl': 'Hidden', 'modanetto': 'Hidden', 'modanetto_': 'Hidden', 'gem_gn': 'Hidden', 'gem_kn': 'Hidden', 'kreis_gn': 'Hidden', 'kreis_kn': 'Hidden', 'regierung_': 'Hidden', 'regierung1': 'Hidden', 'planung_be': 'Hidden', 'jahr': 'Hidden', 'LANUK_ID': 'Hidden', 'geom_Lengt': 'Hidden', 'geom_Area': 'Hidden', });
lyr_PVPotenzialinstallierbareLeistungkW_42.set('fieldImages', {'name': 'Hidden', 'geb_id': 'Hidden', 'richtung': 'Hidden', 'neigung': 'Hidden', 'mod_id': 'Hidden', 'win_median': 'Hidden', 'yr_median': 'Hidden', 'jan_median': 'Hidden', 'feb_median': 'Hidden', 'mrz_median': 'Hidden', 'apr_median': 'Hidden', 'mai_median': 'Hidden', 'jun_median': 'Hidden', 'jul_median': 'Hidden', 'aug_median': 'Hidden', 'sep_median': 'Hidden', 'okt_median': 'Hidden', 'nov_median': 'Hidden', 'dez_median': 'Hidden', 'dachtyp': 'Hidden', 'modarea': 'Hidden', 'modarea_ow': 'Hidden', 'radabs': 'Hidden', 'radabs_ow': 'Hidden', 'gradprz': 'Hidden', 'str': 'Hidden', 'kw': 'TextEdit', 'kwh_kwp': 'Hidden', 'himmel_kat': 'Hidden', 'anzahl': 'Hidden', 'modanetto': 'Hidden', 'modanetto_': 'Hidden', 'gem_gn': 'Hidden', 'gem_kn': 'Hidden', 'kreis_gn': 'Hidden', 'kreis_kn': 'Hidden', 'regierung_': 'Hidden', 'regierung1': 'Hidden', 'planung_be': 'Hidden', 'jahr': 'Hidden', 'LANUK_ID': 'Hidden', 'geom_Lengt': 'Hidden', 'geom_Area': 'Hidden', });
lyr_Wrmebedarf2045_43.set('fieldImages', {'fid': 'Hidden', 'Fest_ID': 'Hidden', 'WLD_ID': 'Hidden', 'RW_sp': 'Hidden', 'RW': 'Hidden', 'WW_sp': 'Hidden', 'WW': 'Hidden', 'RW_WW_sp': 'Hidden', 'RW_WW': 'Hidden', 'RW_sp_m_25': 'Hidden', 'RW_m_25': 'Hidden', 'WW_sp_m_25': 'Hidden', 'WW_m_25': 'Hidden', 'RW_WW_sp_1': 'Hidden', 'RW_WW_m_25': 'Hidden', 'RW_sp_m_30': 'Hidden', 'RW_m_30': 'Hidden', 'WW_sp_m_30': 'Hidden', 'WW_m_30': 'Hidden', 'RW_WW_sp_2': 'Hidden', 'RW_WW_m_30': 'Hidden', 'RW_sp_m_35': 'Hidden', 'RW_m_35': 'Hidden', 'WW_sp_m_35': 'Hidden', 'WW_m_35': 'Hidden', 'RW_WW_sp_3': 'Hidden', 'RW_WW_m_35': 'Hidden', 'RW_sp_m_40': 'Hidden', 'RW_m_40': 'Hidden', 'WW_sp_m_40': 'Hidden', 'WW_m_40': 'Hidden', 'RW_WW_sp_4': 'Hidden', 'RW_WW_m_40': 'Hidden', 'RW_sp_m_45': 'Hidden', 'RW_m_45': 'Hidden', 'WW_sp_m_45': 'Hidden', 'WW_m_45': 'Hidden', 'RW_WW_sp_5': 'Hidden', 'RW_WW_m_45': 'TextEdit', 'Cluster_ID': 'Hidden', 'San_Jahr': 'Hidden', 'San_Niveau': 'Hidden', 'San_Tiefe': 'Hidden', 'AGS': 'Hidden', 'Stand': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', });
lyr_Wrmebedarf2035_44.set('fieldImages', {'fid': 'Hidden', 'Fest_ID': 'Hidden', 'WLD_ID': 'Hidden', 'RW_sp': 'Hidden', 'RW': 'Hidden', 'WW_sp': 'Hidden', 'WW': 'Hidden', 'RW_WW_sp': 'Hidden', 'RW_WW': 'Hidden', 'RW_sp_m_25': 'Hidden', 'RW_m_25': 'Hidden', 'WW_sp_m_25': 'Hidden', 'WW_m_25': 'Hidden', 'RW_WW_sp_1': 'Hidden', 'RW_WW_m_25': 'Hidden', 'RW_sp_m_30': 'Hidden', 'RW_m_30': 'Hidden', 'WW_sp_m_30': 'Hidden', 'WW_m_30': 'Hidden', 'RW_WW_sp_2': 'Hidden', 'RW_WW_m_30': 'Hidden', 'RW_sp_m_35': 'Hidden', 'RW_m_35': 'Hidden', 'WW_sp_m_35': 'Hidden', 'WW_m_35': 'Hidden', 'RW_WW_sp_3': 'Hidden', 'RW_WW_m_35': 'TextEdit', 'RW_sp_m_40': 'Hidden', 'RW_m_40': 'Hidden', 'WW_sp_m_40': 'Hidden', 'WW_m_40': 'Hidden', 'RW_WW_sp_4': 'Hidden', 'RW_WW_m_40': 'Hidden', 'RW_sp_m_45': 'Hidden', 'RW_m_45': 'Hidden', 'WW_sp_m_45': 'Hidden', 'WW_m_45': 'Hidden', 'RW_WW_sp_5': 'Hidden', 'RW_WW_m_45': 'Hidden', 'Cluster_ID': 'Hidden', 'San_Jahr': 'Hidden', 'San_Niveau': 'Hidden', 'San_Tiefe': 'Hidden', 'AGS': 'Hidden', 'Stand': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', });
lyr_Wrmebedarf2025_45.set('fieldImages', {'fid': 'Hidden', 'Fest_ID': 'Hidden', 'WLD_ID': 'Hidden', 'RW_sp': 'Hidden', 'RW': 'Hidden', 'WW_sp': 'Hidden', 'WW': 'Hidden', 'RW_WW_sp': 'Hidden', 'RW_WW': 'Hidden', 'RW_sp_m_25': 'Hidden', 'RW_m_25': 'Hidden', 'WW_sp_m_25': 'Hidden', 'WW_m_25': 'Hidden', 'RW_WW_sp_1': 'Hidden', 'RW_WW_m_25': 'TextEdit', 'RW_sp_m_30': 'Hidden', 'RW_m_30': 'Hidden', 'WW_sp_m_30': 'Hidden', 'WW_m_30': 'Hidden', 'RW_WW_sp_2': 'Hidden', 'RW_WW_m_30': 'Hidden', 'RW_sp_m_35': 'Hidden', 'RW_m_35': 'Hidden', 'WW_sp_m_35': 'Hidden', 'WW_m_35': 'Hidden', 'RW_WW_sp_3': 'Hidden', 'RW_WW_m_35': 'Hidden', 'RW_sp_m_40': 'Hidden', 'RW_m_40': 'Hidden', 'WW_sp_m_40': 'Hidden', 'WW_m_40': 'Hidden', 'RW_WW_sp_4': 'Hidden', 'RW_WW_m_40': 'Hidden', 'RW_sp_m_45': 'Hidden', 'RW_m_45': 'Hidden', 'WW_sp_m_45': 'Hidden', 'WW_m_45': 'Hidden', 'RW_WW_sp_5': 'Hidden', 'RW_WW_m_45': 'Hidden', 'Cluster_ID': 'Hidden', 'San_Jahr': 'Hidden', 'San_Niveau': 'Hidden', 'San_Tiefe': 'Hidden', 'AGS': 'Hidden', 'Stand': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', });
lyr_Stadtteil_46.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'Einwohnerzahl': 'Range', });
lyr_VerwaltungsgrenzeStadtBergheim_47.set('fieldImages', {'ART': 'TextEdit', 'GN': 'TextEdit', 'KN': 'TextEdit', 'STAND': 'DateTime', });
lyr_AnzahlObjekteentlangWrmelinie_1.set('fieldLabels', {'RW_WW': 'no label', });
lyr_GesamtwrmebedarfinklgewerblProzesswrme_2.set('fieldLabels', {'RW_WW_GHD_': 'no label', });
lyr_Wrmeliniendichte_3.set('fieldLabels', {'Waermedich': 'no label', });
lyr_Gebudenutzung_4.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'citygml_fu': 'no label', 'Fest_ID': 'no label', 'Nutzung': 'no label', 'beheizt': 'no label', 'STKW': 'no label', 'Hoehe': 'no label', 'Anz_Adr': 'no label', 'Geb_Typ': 'no label', 'WG_NWG': 'no label', 'GEBAEUDETY': 'no label', 'NF': 'no label', 'WG_Typ': 'no label', 'NWG_Typ': 'no label', 'Block_ID': 'no label', 'sanierungs': 'no label', 'Flur_ID': 'no label', 'Gemarkung_': 'no label', 'Gemeinde': 'no label', 'Kreis': 'no label', 'Regierungs': 'no label', 'Planungsre': 'no label', 'Strasse': 'no label', 'HAUSNR': 'no label', 'HAUSNR_Zus': 'no label', 'RW_spez': 'no label', 'RW': 'no label', 'WW_spez': 'no label', 'WW': 'no label', 'RW_WW_spez': 'no label', 'RW_WW': 'no label', 'Realis_wah': 'no label', 'Flurstueck': 'no label', 'Fortschrei': 'no label', 'Heizgradta': 'no label', 'WLD_ID': 'no label', 'Raster_ID': 'no label', 'AGS': 'no label', 'Sektor': 'no label', 'Cluster_ID': 'no label', 'JAZ_Luft': 'no label', 'JAZ_GT': 'no label', 'MV_ID': 'no label', 'Stand': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Nutzung_gruppiert': 'no label', 'EW_Gewicht': 'no label', });
lyr_GebudenachBeheizung_5.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'citygml_fu': 'no label', 'Fest_ID': 'no label', 'Nutzung': 'no label', 'beheizt': 'no label', 'STKW': 'no label', 'Hoehe': 'no label', 'Anz_Adr': 'no label', 'Geb_Typ': 'no label', 'WG_NWG': 'no label', 'GEBAEUDETY': 'no label', 'NF': 'no label', 'WG_Typ': 'no label', 'NWG_Typ': 'no label', 'Block_ID': 'no label', 'sanierungs': 'no label', 'Flur_ID': 'no label', 'Gemarkung_': 'no label', 'Gemeinde': 'no label', 'Kreis': 'no label', 'Regierungs': 'no label', 'Planungsre': 'no label', 'Strasse': 'no label', 'HAUSNR': 'no label', 'HAUSNR_Zus': 'no label', 'RW_spez': 'no label', 'RW': 'no label', 'WW_spez': 'no label', 'WW': 'no label', 'RW_WW_spez': 'no label', 'RW_WW': 'no label', 'Realis_wah': 'no label', 'Flurstueck': 'no label', 'Fortschrei': 'no label', 'Heizgradta': 'no label', 'WLD_ID': 'no label', 'Raster_ID': 'no label', 'AGS': 'no label', 'Sektor': 'no label', 'Cluster_ID': 'no label', 'JAZ_Luft': 'no label', 'JAZ_GT': 'no label', 'MV_ID': 'no label', 'Stand': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Nutzung_gruppiert': 'no label', 'EW_Gewicht': 'no label', });
lyr_GebudeStadtteil_6.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'citygml_fu': 'no label', 'Fest_ID': 'no label', 'Nutzung': 'no label', 'beheizt': 'no label', 'STKW': 'no label', 'Hoehe': 'no label', 'Anz_Adr': 'no label', 'Geb_Typ': 'no label', 'WG_NWG': 'no label', 'GEBAEUDETY': 'no label', 'NF': 'no label', 'WG_Typ': 'no label', 'NWG_Typ': 'no label', 'Block_ID': 'no label', 'sanierungs': 'no label', 'Flur_ID': 'no label', 'Gemarkung_': 'no label', 'Gemeinde': 'no label', 'Kreis': 'no label', 'Regierungs': 'no label', 'Planungsre': 'no label', 'Strasse': 'no label', 'HAUSNR': 'no label', 'HAUSNR_Zus': 'no label', 'RW_spez': 'no label', 'RW': 'no label', 'WW_spez': 'no label', 'WW': 'no label', 'RW_WW_spez': 'no label', 'RW_WW': 'no label', 'Realis_wah': 'no label', 'Flurstueck': 'no label', 'Fortschrei': 'no label', 'Heizgradta': 'no label', 'WLD_ID': 'no label', 'Raster_ID': 'no label', 'AGS': 'no label', 'Sektor': 'no label', 'Cluster_ID': 'no label', 'JAZ_Luft': 'no label', 'JAZ_GT': 'no label', 'MV_ID': 'no label', 'Stand': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Nutzung_gruppiert': 'no label', 'EW_Gewicht': 'no label', 'Name': 'no label', });
lyr_Nutzflche_7.set('fieldLabels', {'NF': 'no label', });
lyr_WohngebudeNichtwohngebude_8.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'citygml_fu': 'no label', 'Fest_ID': 'no label', 'Nutzung': 'no label', 'beheizt': 'no label', 'STKW': 'no label', 'Hoehe': 'no label', 'Anz_Adr': 'no label', 'Geb_Typ': 'no label', 'WG_NWG': 'no label', 'GEBAEUDETY': 'no label', 'NF': 'no label', 'WG_Typ': 'no label', 'NWG_Typ': 'no label', 'Block_ID': 'no label', 'sanierungs': 'no label', 'Flur_ID': 'no label', 'Gemarkung_': 'no label', 'Gemeinde': 'no label', 'Kreis': 'no label', 'Regierungs': 'no label', 'Planungsre': 'no label', 'Strasse': 'no label', 'HAUSNR': 'no label', 'HAUSNR_Zus': 'no label', 'RW_spez': 'no label', 'RW': 'no label', 'WW_spez': 'no label', 'WW': 'no label', 'RW_WW_spez': 'no label', 'RW_WW': 'no label', 'Realis_wah': 'no label', 'Flurstueck': 'no label', 'Fortschrei': 'no label', 'Heizgradta': 'no label', 'WLD_ID': 'no label', 'Raster_ID': 'no label', 'AGS': 'no label', 'Sektor': 'no label', 'Cluster_ID': 'no label', 'JAZ_Luft': 'no label', 'JAZ_GT': 'no label', 'MV_ID': 'no label', 'Stand': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Nutzung_gruppiert': 'no label', 'EW_Gewicht': 'no label', });
lyr_Gebudesektor_9.set('fieldLabels', {'fid': 'no label', 'gml_id': 'no label', 'citygml_fu': 'no label', 'Fest_ID': 'no label', 'Nutzung': 'no label', 'beheizt': 'no label', 'STKW': 'no label', 'Hoehe': 'no label', 'Anz_Adr': 'no label', 'Geb_Typ': 'no label', 'WG_NWG': 'no label', 'GEBAEUDETY': 'no label', 'NF': 'no label', 'WG_Typ': 'no label', 'NWG_Typ': 'no label', 'Block_ID': 'no label', 'sanierungs': 'no label', 'Flur_ID': 'no label', 'Gemarkung_': 'no label', 'Gemeinde': 'no label', 'Kreis': 'no label', 'Regierungs': 'no label', 'Planungsre': 'no label', 'Strasse': 'no label', 'HAUSNR': 'no label', 'HAUSNR_Zus': 'no label', 'RW_spez': 'no label', 'RW': 'no label', 'WW_spez': 'no label', 'WW': 'no label', 'RW_WW_spez': 'no label', 'RW_WW': 'no label', 'Realis_wah': 'no label', 'Flurstueck': 'no label', 'Fortschrei': 'no label', 'Heizgradta': 'no label', 'WLD_ID': 'no label', 'Raster_ID': 'no label', 'AGS': 'no label', 'Sektor': 'no label', 'Cluster_ID': 'no label', 'JAZ_Luft': 'no label', 'JAZ_GT': 'no label', 'MV_ID': 'no label', 'Stand': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Nutzung_gruppiert': 'no label', 'EW_Gewicht': 'no label', });
lyr_SpezifischerWrmebedarfObjektebeneRWWW_10.set('fieldLabels', {'RW_WW_spez': 'no label', });
lyr_Hhem_11.set('fieldLabels', {'Hoehe': 'no label', });
lyr_AnzahlStockwerke_12.set('fieldLabels', {'STKW': 'no label', });
lyr_WrmebedarfObjektebeneRWWW_13.set('fieldLabels', {'RW_WW': 'no label', });
lyr_GebudeanzahlnachStadtteil_14.set('fieldLabels', {'Einwohnerzahl': 'no label', });
lyr_geschtzteEinwohnerzahljeGebude_15.set('fieldLabels', {'EW_Gebäude': 'no label', });
lyr_WrmebedarfStadtteil_16.set('fieldLabels', {'sum': 'no label', });
lyr_NutzbareFlche_17.set('fieldLabels', {'Nutzfl_m2': 'no label', });
lyr_SolarthermiepotenzialFlur_18.set('fieldLabels', {'Pot_FK_kWh': 'no label', });
lyr_unbekannt_19.set('fieldLabels', {'unbek_p': 'no label', });
lyr_Kohle_20.set('fieldLabels', {'Kohle_p': 'no label', });
lyr_Holz_21.set('fieldLabels', {'Holz_p': 'no label', });
lyr_ErneuerbareEnergien_22.set('fieldLabels', {'EE_p': 'no label', });
lyr_Fernwrme_23.set('fieldLabels', {'Waerme_p': 'no label', });
lyr_Strom_24.set('fieldLabels', {'Strom_p': 'no label', });
lyr_l_25.set('fieldLabels', {'Oel_p': 'no label', });
lyr_Gas_26.set('fieldLabels', {'Gas_p': 'no label', });
lyr_Hauptenergietrger_27.set('fieldLabels', {'fid': 'no label', 'block_id': 'no label', 'AGS': 'no label', 'Gemeindena': 'no label', 'Anz_beheiz': 'no label', 'AngebSumme': 'no label', 'GenMoPoten': 'no label', 'RealChance': 'no label', 'GesMoPoten': 'no label', 'GenMoPoKat': 'no label', 'RealChaKat': 'no label', 'GesMoPoKat': 'no label', 'Objekte': 'no label', 'Gas_abs': 'no label', 'Oel_abs': 'no label', 'Strom_abs': 'no label', 'Waerme_abs': 'no label', 'EE_abs': 'no label', 'Holz_abs': 'no label', 'Kohle_abs': 'no label', 'unbekannt': 'no label', 'Gas_p': 'no label', 'Oel_p': 'no label', 'Strom_p': 'no label', 'Waerme_p': 'no label', 'EE_p': 'no label', 'Holz_p': 'no label', 'Kohle_p': 'no label', 'unbek_p': 'no label', 'HauptEnEnt': 'no label', 'HauptEnAnz': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_AnzahlGebudeEnergietrgerauswertung_28.set('fieldLabels', {'Objekte': 'no label', });
lyr_AnzahlGebude_29.set('fieldLabels', {'AngebSumme': 'no label', });
lyr_AnzahlbeheizterGebude_30.set('fieldLabels', {'Anz_beheiz': 'no label', });
lyr_MitteltiefengeothermieEnergiemengeinkWh2045_31.set('fieldLabels', {'MT_kWh_45': 'no label', });
lyr_MitteltiefengeothermieEnergiemengeinkWh_32.set('fieldLabels', {'MT_kWh_ist': 'no label', });
lyr_OberflchennaheGeothermieEnergiemengeinkWh2045_33.set('fieldLabels', {'ON_kWh_45': 'no label', });
lyr_OberflchennaheGeothermieEnergiemengeinkWh_34.set('fieldLabels', {'ON_kWh_ist': 'no label', });
lyr_MitteltiefengeothermieEnergiemengeinGWh_35.set('fieldLabels', {'MT_P50_GWh': 'no label', });
lyr_MitteltiefengeothermieLeistunginMW_36.set('fieldLabels', {'MT_P50_MW': 'no label', });
lyr_Gesamtmodernisierungspotenzial_37.set('fieldLabels', {'GesMoPoten': 'no label', });
lyr_RealisierungschanceModernisierung_38.set('fieldLabels', {'RealChance': 'no label', });
lyr_Modernisierungsbedarf_39.set('fieldLabels', {'GenMoPoten': 'no label', });
lyr_PVPotenzialnutzbareDachflchem_40.set('fieldLabels', {'modarea': 'no label', });
lyr_PVPotenzialjhrlicherStromertrag_41.set('fieldLabels', {'yr_median': 'no label', });
lyr_PVPotenzialinstallierbareLeistungkW_42.set('fieldLabels', {'kw': 'no label', });
lyr_Wrmebedarf2045_43.set('fieldLabels', {'RW_WW_m_45': 'no label', });
lyr_Wrmebedarf2035_44.set('fieldLabels', {'RW_WW_m_35': 'no label', });
lyr_Wrmebedarf2025_45.set('fieldLabels', {'RW_WW_m_25': 'no label', });
lyr_Stadtteil_46.set('fieldLabels', {'fid': 'no label', 'Name': 'header label - always visible', 'Einwohnerzahl': 'inline label - always visible', });
lyr_VerwaltungsgrenzeStadtBergheim_47.set('fieldLabels', {'ART': 'no label', 'GN': 'no label', 'KN': 'no label', 'STAND': 'no label', });
lyr_VerwaltungsgrenzeStadtBergheim_47.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});