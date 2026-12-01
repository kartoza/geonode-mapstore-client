import {
    setConfigProp
} from '@mapstore/framework/utils/ConfigUtils';
import axios from '@mapstore/framework/libs/ajax';
import { getGeoNodeConfig } from '@js/utils/APIUtils';
import {
    getResolutionsForProjection,
    getResolutionsForScales,
    DEFAULT_SCREEN_DPI
} from '@mapstore/framework/utils/MapUtils';

/** Extra zoom levels (scales), always applied when the map uses the projection. */
export const EXTRA_SCALES = {
    'EPSG:8857': [95000000, 47000000, 20000000]
};

/** Get the scales of a projection including the EXTRA_SCALES, null when it has no extra scales. */
export function getProjectionScales(crs) {
    const extraScales = EXTRA_SCALES[crs];
    if (!extraScales?.length) {
        return null;
    }
    // scale = resolution * dots per unit
    const [unitResolution] = getResolutionsForScales([1], crs, DEFAULT_SCREEN_DPI);
    const scales = getResolutionsForProjection(crs).map((resolution) => resolution / unitResolution);
    return [...scales, ...extraScales].sort((a, b) => b - a);
}

export function getDefaultProjection(group, pk) {
    const defaultProjection = getGeoNodeConfig('defaultProjection', {}) || {};
    if (pk === undefined || pk === null || pk === '') {
        return null;
    }
    const found = Object.keys(defaultProjection).find((crs) => {
        const pks = defaultProjection[crs]?.[group] || [];
        return pks.map(String).includes(String(pk));
    });
    return found || null;
}


export function initIgracMapstore(mapConfig) {
    let layerAttributes = {};
    for (let _layer of mapConfig?.map?.layers) {
        if (_layer.id && (_layer?.style?.includes("groundwater:Groundwater_Well") || _layer?.name?.includes("groundwater:"))) {
            let layerName = _layer.name;
            _layer.isIgracLayer = true;
            layerName = 'groundwater:Groundwater_Well';
            let attributesUrl = `/api/layer/${layerName}/attributes`;
            axios.get(attributesUrl, {}).then((_response) => {
                layerAttributes[_layer.name] = _response.data;
            }).catch((error) => {
            }).finally(() => {
                setConfigProp('layerattributes', layerAttributes);
            });
        }
    }
}