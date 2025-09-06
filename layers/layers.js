var wms_layers = [];

var format_PersentaseTingkatResiko_0 = new ol.format.GeoJSON();
var features_PersentaseTingkatResiko_0 = format_PersentaseTingkatResiko_0.readFeatures(json_PersentaseTingkatResiko_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PersentaseTingkatResiko_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PersentaseTingkatResiko_0.addFeatures(features_PersentaseTingkatResiko_0);
var lyr_PersentaseTingkatResiko_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PersentaseTingkatResiko_0, 
                style: style_PersentaseTingkatResiko_0,
                popuplayertitle: 'Persentase Tingkat Resiko',
                interactive: true,
    title: 'Persentase Tingkat Resiko<br />\
    <img src="styles/legend/PersentaseTingkatResiko_0_0.png" /> 13 - 41<br />\
    <img src="styles/legend/PersentaseTingkatResiko_0_1.png" /> 41 - 70<br />\
    <img src="styles/legend/PersentaseTingkatResiko_0_2.png" /> 70 - 86<br />\
    <img src="styles/legend/PersentaseTingkatResiko_0_3.png" /> 86 - 152<br />\
    <img src="styles/legend/PersentaseTingkatResiko_0_4.png" /> 152 - 1343<br />' });

lyr_PersentaseTingkatResiko_0.setVisible(true);
var layersList = [lyr_PersentaseTingkatResiko_0];
lyr_PersentaseTingkatResiko_0.set('fieldAliases', {'Nama Kota': 'Nama Kota', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Persentase_Tingkat_Resiko': 'Persentase_Tingkat_Resiko', });
lyr_PersentaseTingkatResiko_0.set('fieldImages', {'Nama Kota': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Persentase_Tingkat_Resiko': 'TextEdit', });
lyr_PersentaseTingkatResiko_0.set('fieldLabels', {'Nama Kota': 'inline label - always visible', 'FCODE': 'hidden field', 'REMARK': 'hidden field', 'METADATA': 'hidden field', 'SRS_ID': 'hidden field', 'KDBBPS': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDPBPS': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKC': 'hidden field', 'WADMKD': 'hidden field', 'WADMKK': 'hidden field', 'WADMPR': 'hidden field', 'WIADKC': 'hidden field', 'WIADKK': 'hidden field', 'WIADPR': 'hidden field', 'WIADKD': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'Persentase_Tingkat_Resiko': 'inline label - always visible', });
lyr_PersentaseTingkatResiko_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});