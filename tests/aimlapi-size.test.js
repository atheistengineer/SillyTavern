import { describe, expect, test } from '@jest/globals';
import {
    AIMLAPI_SIZE_CONFIG,
    getAimlapiSizeConfig,
    getAimlapiSizePayload,
    getClosestLimitedSize,
} from '../public/scripts/extensions/stable-diffusion/aimlapi-size.js';

describe('AIMLAPI size payloads', () => {
    test('sends Seedream 5.5 Uncensored dimensions as an object in the size field', () => {
        expect(getAimlapiSizePayload('aimlapi/seedream-5.5-uncensored', 1920, 1088)).toEqual({
            field: 'size',
            value: { width: 1920, height: 1088 },
        });
    });

    test('sends other Seedream models dimensions as an object in the image_size field', () => {
        expect(getAimlapiSizePayload('bytedance/seedream-5-0-pro', 1920, 1088)).toEqual({
            field: 'image_size',
            value: { width: 1920, height: 1088 },
        });
    });

    test('sends object sizes for SD-like models that accept image_size', () => {
        expect(getAimlapiSizePayload('flux/dev', 1024, 768)).toEqual({
            field: 'image_size',
            value: { width: 1024, height: 768 },
        });
    });

    test('keeps the legacy WIDTHxHEIGHT string for unlisted models', () => {
        expect(getAimlapiSizePayload('openai/gpt-image-2', 1024, 1024)).toEqual({
            field: 'size',
            value: '1024x1024',
        });
    });

    test('keeps the legacy WIDTHxHEIGHT string for unknown models', () => {
        expect(getAimlapiSizePayload('some/unknown-model', 512, 768)).toEqual({
            field: 'size',
            value: '512x768',
        });
    });

    test('clamps dimensions to the model range', () => {
        expect(getAimlapiSizePayload('bytedance/seedream-4-5', 512, 8192)).toEqual({
            field: 'image_size',
            value: { width: 1440, height: 4096 },
        });
    });

    test('rounds dimensions to the required multiple', () => {
        expect(getAimlapiSizePayload('flux/dev', 1000, 700)).toEqual({
            field: 'image_size',
            value: { width: 992, height: 704 },
        });
    });

    test('rounds before clamping so the result stays within range', () => {
        expect(getAimlapiSizePayload('flux/dev', 1530, 520)).toEqual({
            field: 'image_size',
            value: { width: 1536, height: 512 },
        });
    });

    test('looks up models case-insensitively', () => {
        expect(getAimlapiSizeConfig('AIMLAPI/Seedream-5.5-Uncensored')).toEqual({
            field: 'size',
            format: 'object',
            min: 512,
            max: 4096,
            multipleOf: undefined,
        });
    });

    test('returns undefined for missing models', () => {
        expect(getAimlapiSizeConfig('')).toBeUndefined();
        expect(getAimlapiSizeConfig(null)).toBeUndefined();
    });

    test('every configured model declares a supported field and format', () => {
        for (const [model, config] of Object.entries(AIMLAPI_SIZE_CONFIG)) {
            expect(['size', 'image_size']).toContain(config.field);
            expect(['object', 'limited']).toContain(config.format);
            expect(model).toBe(model.toLowerCase());
        }
    });
});

describe('AIMLAPI limited size presets', () => {
    test('picks the closest preset to the longest side', () => {
        expect(getClosestLimitedSize(1920, 1088, ['1K', '1.5K', '2K', '4K'])).toBe('2K');
        expect(getClosestLimitedSize(1024, 1024, ['1K', '1.5K', '2K', '4K'])).toBe('1K');
        expect(getClosestLimitedSize(4096, 4096, ['1K', '1.5K', '2K', '4K'])).toBe('4K');
    });

    test('returns an empty string when no presets exist', () => {
        expect(getClosestLimitedSize(1024, 1024, [])).toBe('');
        expect(getClosestLimitedSize(1024, 1024, undefined)).toBe('');
    });
});
