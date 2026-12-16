var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM',
    'type': 'base',
    source: new ol.source.OSM()
})
]
});
var format_Peta2024_0 = new ol.format.GeoJSON();
var features_Peta2024_0 = format_Peta2024_0.readFeatures(json_Peta2024_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peta2024_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Peta2024_0.addFeatures(features_Peta2024_0);var lyr_Peta2024_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Peta2024_0, 
                style: style_Peta2024_0,
    title: 'Peta 2024<br />\
    <img src="styles/legend/Peta2024_0_0.png" /> Sangat Jarang<br />\
    <img src="styles/legend/Peta2024_0_1.png" /> Jarang<br />\
    <img src="styles/legend/Peta2024_0_2.png" /> Sering<br />\
    <img src="styles/legend/Peta2024_0_3.png" /> Sangat Sering<br />'
        });

lyr_Peta2024_0.setVisible(true);
var layersList = [baseLayer,lyr_Peta2024_0];
lyr_Peta2024_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'Data_Jumlah Kejadian Kebakaran': 'Data_Jumlah Kejadian Kebakaran', 'Data_Tertangani < 15 menit': 'Data_Tertangani < 15 menit', 'Data_Tertangani > 15 menit': 'Data_Tertangani > 15 menit', });
lyr_Peta2024_0.set('fieldImages', {'WADMKC': 'TextEdit', 'Data_Jumlah Kejadian Kebakaran': 'TextEdit', 'Data_Tertangani < 15 menit': 'TextEdit', 'Data_Tertangani > 15 menit': 'TextEdit', });
lyr_Peta2024_0.set('fieldLabels', {'WADMKC': 'no label', 'Data_Jumlah Kejadian Kebakaran': 'inline label', 'Data_Tertangani < 15 menit': 'inline label', 'Data_Tertangani > 15 menit': 'inline label', });
lyr_Peta2024_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});