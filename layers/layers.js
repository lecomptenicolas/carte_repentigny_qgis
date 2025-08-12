var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_rues_repentigny_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://igeomedia.com/cgi-bin/mapserv?map%3D/home/paquet/mapfile/rues.map",
                              attributions: ' ',
                              params: {
                                "LAYERS": "rues_repentigny",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'rues_repentigny',
                            popuplayertitle: 'rues_repentigny',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_rues_repentigny_1, 0]);
var lyr_piste_repentigny_2 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://igeomedia.com/cgi-bin/mapserv?map%3D/home/paquet/mapfile/pistes.map",
                              attributions: ' ',
                              params: {
                                "LAYERS": "piste_repentigny",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'piste_repentigny',
                            popuplayertitle: 'piste_repentigny',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_piste_repentigny_2, 0]);
var lyr_parc_repentigny_3 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://igeomedia.com/cgi-bin/mapserv?map%3D/home/paquet/mapfile/parcs.map",
                              attributions: ' ',
                              params: {
                                "LAYERS": "parc_repentigny",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'parc_repentigny',
                            popuplayertitle: 'parc_repentigny',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_parc_repentigny_3, 0]);
var format_placeinteret_4 = new ol.format.GeoJSON();
var features_placeinteret_4 = format_placeinteret_4.readFeatures(json_placeinteret_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_placeinteret_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_placeinteret_4.addFeatures(features_placeinteret_4);
var lyr_placeinteret_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_placeinteret_4, 
                style: style_placeinteret_4,
                popuplayertitle: 'placeinteret',
                interactive: true,
                title: '<img src="styles/legend/placeinteret_4.png" /> placeinteret'
            });
var format_stationnement_5 = new ol.format.GeoJSON();
var features_stationnement_5 = format_stationnement_5.readFeatures(json_stationnement_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_stationnement_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_stationnement_5.addFeatures(features_stationnement_5);
var lyr_stationnement_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_stationnement_5, 
                style: style_stationnement_5,
                popuplayertitle: 'stationnement',
                interactive: true,
                title: '<img src="styles/legend/stationnement_5.png" /> stationnement'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_rues_repentigny_1.setVisible(true);lyr_piste_repentigny_2.setVisible(true);lyr_parc_repentigny_3.setVisible(true);lyr_placeinteret_4.setVisible(true);lyr_stationnement_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_rues_repentigny_1,lyr_piste_repentigny_2,lyr_parc_repentigny_3,lyr_placeinteret_4,lyr_stationnement_5];
lyr_placeinteret_4.set('fieldAliases', {'NOM': 'NOM', 'ADRESSE': 'ADRESSE', 'DESCRIPTION': 'DESCRIPTION', 'SITEWEB': 'SITEWEB', 'HORAIRE': 'HORAIRE', 'CONTACT': 'CONTACT', 'TELEPHONE': 'TELEPHONE', 'EMAIL': 'EMAIL', 'MISEAJOUR': 'MISEAJOUR', 'LONGITUDE': 'LONGITUDE', 'LATITUDE': 'LATITUDE', });
lyr_stationnement_5.set('fieldAliases', {'NOM': 'NOM', 'ADRESSE': 'ADRESSE', 'SITEWEB': 'SITEWEB', 'HORAIRE': 'HORAIRE', 'RESTRICTION': 'RESTRICTION', 'CONTACT': 'CONTACT', 'TELEPHONE': 'TELEPHONE', 'EMAIL': 'EMAIL', 'MISEAJOUR': 'MISEAJOUR', 'LONGITUDE': 'LONGITUDE', 'LATITUDE': 'LATITUDE', });
lyr_placeinteret_4.set('fieldImages', {'NOM': 'TextEdit', 'ADRESSE': 'TextEdit', 'DESCRIPTION': 'TextEdit', 'SITEWEB': 'TextEdit', 'HORAIRE': 'TextEdit', 'CONTACT': 'TextEdit', 'TELEPHONE': 'TextEdit', 'EMAIL': 'TextEdit', 'MISEAJOUR': 'TextEdit', 'LONGITUDE': 'TextEdit', 'LATITUDE': 'TextEdit', });
lyr_stationnement_5.set('fieldImages', {'NOM': 'TextEdit', 'ADRESSE': 'TextEdit', 'SITEWEB': 'TextEdit', 'HORAIRE': 'TextEdit', 'RESTRICTION': 'TextEdit', 'CONTACT': 'TextEdit', 'TELEPHONE': 'TextEdit', 'EMAIL': 'TextEdit', 'MISEAJOUR': 'TextEdit', 'LONGITUDE': 'TextEdit', 'LATITUDE': 'TextEdit', });
lyr_placeinteret_4.set('fieldLabels', {'NOM': 'no label', 'ADRESSE': 'no label', 'DESCRIPTION': 'no label', 'SITEWEB': 'no label', 'HORAIRE': 'no label', 'CONTACT': 'no label', 'TELEPHONE': 'no label', 'EMAIL': 'no label', 'MISEAJOUR': 'no label', 'LONGITUDE': 'no label', 'LATITUDE': 'no label', });
lyr_stationnement_5.set('fieldLabels', {'NOM': 'no label', 'ADRESSE': 'no label', 'SITEWEB': 'no label', 'HORAIRE': 'no label', 'RESTRICTION': 'no label', 'CONTACT': 'no label', 'TELEPHONE': 'no label', 'EMAIL': 'no label', 'MISEAJOUR': 'no label', 'LONGITUDE': 'no label', 'LATITUDE': 'no label', });
lyr_stationnement_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});