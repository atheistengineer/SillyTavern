/**
 * @typedef {object} AimlapiSizeConfig
 * @property {'size' | 'image_size'} field Request field that carries the image size.
 * @property {'object' | 'limited'} format Size format accepted by the model.
 * @property {number} [min] Minimum width/height for object sizes.
 * @property {number} [max] Maximum width/height for object sizes.
 * @property {number} [multipleOf] Rounding step required for object sizes.
 * @property {string[]} [sizes] Preset size strings for limited-size models.
 */

/**
 * Builds an object-size configuration entry.
 * @param {'size' | 'image_size'} field Request field name.
 * @param {number} [min] Minimum width/height.
 * @param {number} [max] Maximum width/height.
 * @param {number} [multipleOf] Required rounding step.
 * @returns {AimlapiSizeConfig} Size configuration.
 */
function objectSize(field, min, max, multipleOf) {
    return { field, format: 'object', min, max, multipleOf };
}

/**
 * Per-model size handling for AI/ML API image models.
 *
 * Models that accept explicit dimensions as an object (for example
 * `{ width: 1920, height: 1088 }`) are listed with `format: 'object'`.
 * Models that only accept preset size strings can be added with
 * `format: 'limited'` and a `sizes` list. Models not listed here keep the
 * legacy `"WIDTHxHEIGHT"` string format.
 *
 * @type {Readonly<Record<string, AimlapiSizeConfig>>}
 */
export const AIMLAPI_SIZE_CONFIG = Object.freeze({
    'aimlapi/qwen-image-3-uncensored': objectSize('image_size', 384, 2048, 32),
    'aimlapi/seedream-5.5-uncensored': objectSize('size', 512, 4096),
    'alibaba/qwen-image': objectSize('image_size', 512, 1536, 32),
    'alibaba/qwen-image-2-0': objectSize('image_size', 512, 1440, 32),
    'alibaba/qwen-image-2-0-pro': objectSize('image_size', 512, 1440, 32),
    'alibaba/qwen-image-2.0': objectSize('image_size', 512, 1440, 32),
    'alibaba/qwen-image-2.0-pro': objectSize('image_size', 512, 1440, 32),
    'alibaba/qwen-image-3': objectSize('image_size', 384, 2048, 32),
    'alibaba/qwen-image-3-edit': objectSize('image_size', 384, 2048, 32),
    'alibaba/wan-2-6-image': objectSize('image_size', 512, 1440, 32),
    'alibaba/wan-2-7-image': objectSize('image_size', 512, 1440, 32),
    'alibaba/wan-2-7-image-pro': objectSize('image_size', 512, 1440, 32),
    'alibaba/wan2.2-t2i-flash': objectSize('image_size', 512, 1440, 32),
    'alibaba/wan2.2-t2i-plus': objectSize('image_size', 512, 1440, 32),
    'alibaba/wan2.5-t2i-preview': objectSize('image_size', 512, 1440, 32),
    'alibaba/wan2.6-image': objectSize('image_size', 512, 1440, 32),
    'alibaba/wan2.7-image': objectSize('image_size', 512, 1440, 32),
    'alibaba/wan2.7-image-pro': objectSize('image_size', 512, 1440, 32),
    'alibaba/z-image-turbo-lora': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-edit': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-flex': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-klein-4b': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-klein-9b': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-klein-9b-preview': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-lora': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-lora-edit': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-max-edit': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-pro-edit': objectSize('image_size', 512, 2048, 32),
    'blackforestlabs/flux-2-pro-preview': objectSize('image_size', 512, 2048, 32),
    'bytedance/dola-seedream-5-0-pro': objectSize('image_size', 1024, 2752),
    'bytedance/seedream-4-5': objectSize('image_size', 1440, 4096),
    'bytedance/seedream-5-0-lite': objectSize('image_size', 1440, 4096),
    'bytedance/seedream-5-0-lite-preview': objectSize('image_size', 1440, 4096),
    'bytedance/seedream-5-0-pro': objectSize('image_size', 1024, 2752),
    'bytedance/seedream-v4-edit': objectSize('image_size', 1024, 4096),
    'bytedance/seedream-v4-text-to-image': objectSize('image_size', 1024, 4096),
    'bytedance/seedream/v4/edit': objectSize('image_size', 1024, 4096),
    'bytedance/seedream/v4/text-to-image': objectSize('image_size', 1024, 4096),
    'flux-2': objectSize('image_size', 512, 2048, 32),
    'flux-2-max': objectSize('image_size', 512, 2048, 32),
    'flux-2-max/edit': objectSize('image_size', 512, 2048, 32),
    'flux-2-pro/edit': objectSize('image_size', 512, 2048, 32),
    'flux-2/edit': objectSize('image_size', 512, 2048, 32),
    'flux-2/lora': objectSize('image_size', 512, 2048, 32),
    'flux-2/lora/edit': objectSize('image_size', 512, 2048, 32),
    'flux-pro': objectSize('image_size', 256, 1440, 32),
    'flux-realism': objectSize('image_size', 512, 1536, 32),
    'flux/dev': objectSize('image_size', 512, 1536, 32),
    'flux/schnell': objectSize('image_size', 64, 1536, 32),
    'flux/srpo': objectSize('image_size', 512, 1536, 32),
    'hunyuan-image/v3/text-to-image': objectSize('image_size'),
    'hunyuan/hunyuan-image-v3-text-to-image': objectSize('image_size'),
    'minimax/h3-image': objectSize('image_size', 1),
    'minimax/h3-image-highspeed': objectSize('image_size', 1),
    'qwen-image': objectSize('image_size', 512, 1536, 32),
    'recraft-v3': objectSize('image_size', 64, 1536, 32),
    'z-image/turbo': objectSize('image_size', 512, 2048, 32),
    'z-image/turbo/lora': objectSize('image_size', 512, 2048, 32),
});

/**
 * Returns the size configuration for an AI/ML API model, if any.
 * @param {string | null | undefined} model Model ID.
 * @returns {AimlapiSizeConfig | undefined} Size configuration.
 */
export function getAimlapiSizeConfig(model) {
    if (!model) {
        return undefined;
    }

    return AIMLAPI_SIZE_CONFIG[model.toLowerCase()];
}

/**
 * Clamps a dimension to the configured range and rounds it to the required step.
 * @param {number} value Dimension value.
 * @param {number | undefined} min Minimum value.
 * @param {number | undefined} max Maximum value.
 * @param {number | undefined} multipleOf Required rounding step.
 * @returns {number} Clamped value.
 */
function clampDimension(value, min, max, multipleOf) {
    let result = value;
    if (typeof min === 'number') {
        result = Math.max(result, min);
    }
    if (typeof max === 'number') {
        result = Math.min(result, max);
    }
    if (typeof multipleOf === 'number' && multipleOf > 0) {
        result = Math.round(result / multipleOf) * multipleOf;
        if (typeof min === 'number') {
            result = Math.max(result, min);
        }
        if (typeof max === 'number') {
            result = Math.min(result, max);
        }
    }
    return result;
}

/**
 * Finds the closest preset size string for the requested dimensions.
 * @param {number} width Requested width.
 * @param {number} height Requested height.
 * @param {string[]} sizes Available preset sizes.
 * @returns {string} Closest preset size, or an empty string when no presets exist.
 */
export function getClosestLimitedSize(width, height, sizes) {
    if (!sizes || sizes.length === 0) {
        return '';
    }

    const target = Math.max(width, height);
    return sizes.reduce((closest, size) => {
        const pixels = Number.parseFloat(size) * 1024;
        const closestPixels = Number.parseFloat(closest) * 1024;
        return Math.abs(pixels - target) < Math.abs(closestPixels - target) ? size : closest;
    });
}

/**
 * Builds the size field name and value for an AI/ML API request.
 * @param {string | null | undefined} model Model ID.
 * @param {number} width Requested width.
 * @param {number} height Requested height.
 * @param {string} [selectedLimitedSize] Selected preset size for limited-size models.
 * @returns {{ field: string, value: string | { width: number, height: number } }} Size field and value.
 */
export function getAimlapiSizePayload(model, width, height, selectedLimitedSize = '') {
    const config = getAimlapiSizeConfig(model);
    if (!config) {
        return { field: 'size', value: `${width}x${height}` };
    }

    if (config.format === 'limited') {
        const sizes = config.sizes || [];
        const value = sizes.includes(selectedLimitedSize)
            ? selectedLimitedSize
            : getClosestLimitedSize(width, height, sizes);
        return { field: config.field, value: value || `${width}x${height}` };
    }

    return {
        field: config.field,
        value: {
            width: clampDimension(width, config.min, config.max, config.multipleOf),
            height: clampDimension(height, config.min, config.max, config.multipleOf),
        },
    };
}
