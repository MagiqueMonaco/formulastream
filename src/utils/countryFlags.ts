/**
 * Maps standard F1 country names to their ISO 3166-1 alpha-2 country codes
 * This is used to fetch country flags from services like flagcdn.com
 */
export function getCountryCode(country: string): string {
    const normalizedMap: Record<string, string> = {
        'Bahrain': 'bh',
        'Saudi Arabia': 'sa',
        'Australia': 'au',
        'Japan': 'jp',
        'China': 'cn',
        'USA': 'us',
        'United States': 'us',
        'Miami': 'us',
        'Italy': 'it',
        'Monaco': 'mc',
        'Canada': 'ca',
        'Spain': 'es',
        'Austria': 'at',
        'UK': 'gb',
        'United Kingdom': 'gb',
        'Hungary': 'hu',
        'Belgium': 'be',
        'Netherlands': 'nl',
        'Azerbaijan': 'az',
        'Singapore': 'sg',
        'Mexico': 'mx',
        'Brazil': 'br',
        'Qatar': 'qa',
        'UAE': 'ae',
        'United Arab Emirates': 'ae',
    };

    return normalizedMap[country] || 'un'; // 'un' for unknown/default
}

/**
 * Returns a flag image URL for a given country name
 */
export function getFlagUrl(country: string): string {
    const code = getCountryCode(country);
    return `https://flagcdn.com/w80/${code}.png`;
}
