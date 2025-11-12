/**
 * Pixabay API Service
 * Handles all API interactions with Pixabay image search
 */

const PIXABAY_API_URL = 'https://pixabay.com/api/';

/**
 * Fetches images from Pixabay API
 * @param {string} query - Search query string
 * @param {number} page - Page number for pagination (default: 1)
 * @param {number} perPage - Number of results per page (default: 20)
 * @returns {Promise<Object>} API response with images
 * @throws {Error} If API key is missing or request fails
 */
export const searchImages = async (query, page = 1, perPage = 20) => {
  const apiKey = import.meta.env.VITE_PIXABAY_API_KEY;

  if (!apiKey) {
    throw new Error(
      'Pixabay API key is missing. Please add VITE_PIXABAY_API_KEY to your .env file.'
    );
  }

  if (!query || query.trim() === '') {
    throw new Error('Search query cannot be empty');
  }

  try {
    const params = new URLSearchParams({
      key: apiKey,
      q: query.trim(),
      image_type: 'photo',
      page: page.toString(),
      per_page: perPage.toString(),
      safesearch: 'true',
    });

    const response = await fetch(`${PIXABAY_API_URL}?${params}`);

    if (!response.ok) {
      if (response.status === 400) {
        throw new Error('Invalid API key or request parameters');
      } else if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      } else {
        throw new Error(`API request failed with status ${response.status}`);
      }
    }

    const data = await response.json();

    return {
      images: data.hits || [],
      total: data.total || 0,
      totalHits: data.totalHits || 0,
    };
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Network error. Please check your internet connection.');
    }
    throw error;
  }
};
