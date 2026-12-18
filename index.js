var geojsonNormalize = require('@mapbox/geojson-normalize'),
    geojsonFlatten = require('geojson-flatten'),
    flatten = require('./flatten');

if (!(geojsonFlatten instanceof Function)) geojsonFlatten = geojsonFlatten.default;

module.exports = function(_) {
    if (!_) return [];
    var normalized = geojsonNormalize(_),
        coordinates = [];
    normalized.features.forEach(function(feature) {
        if (!feature.geometry) return;
        geojsonFlatten(feature.geometry).forEach(function(geometry) {
            flatten(geometry.coordinates).forEach(function(position) {
                coordinates.push(position);
            });
        });
    });
    return coordinates;
};
