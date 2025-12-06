import { localization } from 'better-auth-localization';

/**
 * Dummy getLocale function for locale detection
 * Currently returns 'de-DE-formal' for German by default
 * Can be extended to detect locale from:
 * - Accept-Language header
 * - User preferences in database
 * - Cookies
 * - URL parameters
 */
async function getLocale(request?: Request): Promise<'de-DE-formal'> {
	try {
		// Placeholder: You can implement actual locale detection here
		// Examples:
		// - const locale = request.headers.get('accept-language')?.split(',')[0];
		// - const locale = await getUserLocaleFromDB(userId);
		// - const locale = getCookieValue(request, 'locale');

		// For now, default to German (de-DE-formal)
		return 'de-DE-formal';
	} catch (error) {
		console.warn('Error detecting locale:', error);
		return 'de-DE-formal'; // Fallback to German
	}
}

/**
 * Better Auth Localization Plugin Configuration
 * Supports German (de-DE) and English (en) with fallback to English
 */
export const localizationPlugin = localization({
	defaultLocale: 'de-DE-formal',
	fallbackLocale: 'de-DE-formal',
	getLocale: async (request) => {
    try {
      const userLocale = await getLocale(request);
      
      return userLocale || 'default';
    } catch (error) {
      console.warn('Error detecting locale:', error);
      return 'default'; // Safe fallback
    }
  }
});
