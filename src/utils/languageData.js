export const initializeLanguagePacks = () => {
  return [
    // Free Languages
    {
      packId: 'en',
      languageName: 'English',
      isoCode: 'en',
      sizeInMB: 45,
      availableOffline: true,
      price: null,
      isPremium: false
    },
    {
      packId: 'es',
      languageName: 'Spanish',
      isoCode: 'es',
      sizeInMB: 42,
      availableOffline: true,
      price: null,
      isPremium: false
    },
    {
      packId: 'fr',
      languageName: 'French',
      isoCode: 'fr',
      sizeInMB: 48,
      availableOffline: true,
      price: null,
      isPremium: false
    },
    
    // Premium Languages
    {
      packId: 'de',
      languageName: 'German',
      isoCode: 'de',
      sizeInMB: 51,
      availableOffline: false,
      price: 2.99,
      isPremium: true
    },
    {
      packId: 'it',
      languageName: 'Italian',
      isoCode: 'it',
      sizeInMB: 44,
      availableOffline: false,
      price: 2.99,
      isPremium: true
    },
    {
      packId: 'pt',
      languageName: 'Portuguese',
      isoCode: 'pt',
      sizeInMB: 46,
      availableOffline: false,
      price: 2.99,
      isPremium: true
    },
    {
      packId: 'ru',
      languageName: 'Russian',
      isoCode: 'ru',
      sizeInMB: 58,
      availableOffline: false,
      price: 3.99,
      isPremium: true
    },
    {
      packId: 'zh',
      languageName: 'Chinese (Mandarin)',
      isoCode: 'zh',
      sizeInMB: 72,
      availableOffline: false,
      price: 4.99,
      isPremium: true
    },
    {
      packId: 'ja',
      languageName: 'Japanese',
      isoCode: 'ja',
      sizeInMB: 68,
      availableOffline: false,
      price: 4.99,
      isPremium: true
    },
    {
      packId: 'ko',
      languageName: 'Korean',
      isoCode: 'ko',
      sizeInMB: 55,
      availableOffline: false,
      price: 3.99,
      isPremium: true
    },
    {
      packId: 'ar',
      languageName: 'Arabic',
      isoCode: 'ar',
      sizeInMB: 62,
      availableOffline: false,
      price: 3.99,
      isPremium: true
    },
    {
      packId: 'hi',
      languageName: 'Hindi',
      isoCode: 'hi',
      sizeInMB: 54,
      availableOffline: false,
      price: 3.99,
      isPremium: true
    }
  ];
};