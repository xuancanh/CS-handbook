import type { Module } from '@/types/content';
import { colorScienceAndGamutsTopic } from './colorScienceAndGamuts';
import { hdrTonemappingAndRadiometryTopic } from './hdrTonemappingAndRadiometry';

export const gfxModule01ColorRadiometry: Module = {
  id: '01-light-color-science-tonemapping-radiometry',
  number: 1,
  title: 'Light, Color Science, Tone Mapping & Radiometry',
  subtitle:
    'CIE XYZ chromaticity, sRGB vs. Display P3 vs. Rec.2020/ACEScg, piecewise EOTF/OETF vs. linear-light blending bugs, HDR PQ/HLG, ACES/AgX tone mapping, and SI radiometry (flux, intensity, irradiance, radiance, solid angle).',
  prerequisites: 'High-school algebra, basic vectors, and comfort reading C-style math expressions.',
  status: 'ready',
  topics: [colorScienceAndGamutsTopic, hdrTonemappingAndRadiometryTopic],
};
