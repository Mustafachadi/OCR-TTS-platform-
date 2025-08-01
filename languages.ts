import { Language } from '../types';

export const SUPPORTED_LANGUAGES: Language[] = [
  {
    code: 'en',
    name: 'English',
    direction: 'ltr',
    tesseractCode: 'eng'
  },
  {
    code: 'ar',
    name: 'العربية',
    direction: 'rtl',
    tesseractCode: 'ara'
  },
  {
    code: 'fr',
    name: 'Français',
    direction: 'ltr',
    tesseractCode: 'fra'
  },
  {
    code: 'es',
    name: 'Español',
    direction: 'ltr',
    tesseractCode: 'spa'
  }
];