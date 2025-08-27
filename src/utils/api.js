// API utilities for Open Library Search
const BASE_URL = 'https://openlibrary.org';
const COVERS_URL = 'https://covers.openlibrary.org/b';

/**
 * Search books using various parameters
 * @param {Object} params - Search parameters
 * @returns {Promise<Object>} - API response with books
 */
export const searchBooks = async (params) => {
  try {
    const searchParams = new URLSearchParams();
    
    // Handle different search types with proper field mapping
    if (params.query) {
      const query = params.query.trim();
      
      if (params.searchType === 'title') {
        searchParams.append('title', query);
      } else if (params.searchType === 'author') {
        searchParams.append('author', query);
      } else if (params.searchType === 'subject') {
        searchParams.append('subject', query);
      } else if (params.searchType === 'isbn') {
        // Clean ISBN input
        const cleanISBN = query.replace(/[-\s]/g, '');
        searchParams.append('isbn', cleanISBN);
      } else if (params.searchType === 'publisher') {
        searchParams.append('publisher', query);
      } else {
        // General search across multiple fields
        searchParams.append('q', query);
      }
    }
    
    // Add language filter
    if (params.language && params.language !== 'all') {
      searchParams.append('language', params.language);
    }
    
    // Add publication year range
    if (params.yearFrom || params.yearTo) {
      let yearQuery = '';
      if (params.yearFrom && params.yearTo) {
        yearQuery = `[${params.yearFrom} TO ${params.yearTo}]`;
      } else if (params.yearFrom) {
        yearQuery = `[${params.yearFrom} TO *]`;
      } else if (params.yearTo) {
        yearQuery = `[* TO ${params.yearTo}]`;
      }
      if (yearQuery) {
        searchParams.append('first_publish_year', yearQuery);
      }
    }
    
    // Pagination and sorting
    searchParams.append('limit', params.limit || 24);
    searchParams.append('offset', params.offset || 0);
    
    // Add sorting
    if (params.sort && params.sort !== 'relevance') {
      if (params.sort === 'rating') {
        searchParams.append('sort', 'rating desc');
      } else if (params.sort === 'new') {
        searchParams.append('sort', 'first_publish_year desc');
      } else if (params.sort === 'old') {
        searchParams.append('sort', 'first_publish_year asc');
      } else if (params.sort === 'title') {
        searchParams.append('sort', 'title asc');
      }
    }
    
    // Add fields to get more comprehensive data
    searchParams.append('fields', 'key,title,author_name,author_key,first_publish_year,publisher,isbn,cover_i,subject,number_of_pages_median,language,ratings_average,ratings_count,subtitle,edition_count,publish_year,publish_date,oclc,lccn');
    
    const url = `${BASE_URL}/search.json?${searchParams.toString()}`;
    console.log('API Request URL:', url);
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('API Response:', data);
    
    return data;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw new Error('Failed to search books. Please check your internet connection and try again.');
  }
};

/**
 * Get detailed book information by Open Library key
 * @param {string} bookKey - Book key from Open Library
 * @returns {Promise<Object>} - Detailed book information
 */
export const getBookDetails = async (bookKey) => {
  try {
    const cleanKey = bookKey.startsWith('/works/') ? bookKey : `/works/${bookKey}`;
    const response = await fetch(`${BASE_URL}${cleanKey}.json`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching book details:', error);
    return null;
  }
};

/**
 * Get book cover URL with fallback options
 * @param {string|number} coverId - Cover ID from the book data
 * @param {string} size - Size of the cover (S, M, L)
 * @returns {string|null} - Cover image URL or null
 */
export const getCoverUrl = (coverId, size = 'M') => {
  if (!coverId) return null;
  return `${COVERS_URL}/id/${coverId}-${size}.jpg`;
};

/**
 * Get cover URL by ISBN
 * @param {string} isbn - ISBN of the book
 * @param {string} size - Size of the cover (S, M, L)
 * @returns {string|null} - Cover image URL or null
 */
export const getCoverByISBN = (isbn, size = 'M') => {
  if (!isbn) return null;
  const cleanISBN = isbn.replace(/[-\s]/g, '');
  return `${COVERS_URL}/isbn/${cleanISBN}-${size}.jpg`;
};

/**
 * Get author information by Open Library key
 * @param {string} authorKey - Author's Open Library key
 * @returns {Promise<Object>} - Author information
 */
export const getAuthorInfo = async (authorKey) => {
  try {
    const cleanKey = authorKey.startsWith('/authors/') ? authorKey : `/authors/${authorKey}`;
    const response = await fetch(`${BASE_URL}${cleanKey}.json`);
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching author info:', error);
    return null;
  }
};

/**
 * Format book data for consistent display with enhanced data processing
 * @param {Object} book - Raw book data from API
 * @returns {Object} - Formatted book data
 */
export const formatBookData = (book) => {
  // Generate a unique ID
  const id = book.key || book.edition_key?.[0] || `book_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  // Process title and subtitle
  const title = book.title || 'Unknown Title';
  const subtitle = book.subtitle || null;
  
  // Process authors
  const authors = book.author_name || ['Unknown Author'];
  const authorKeys = book.author_key || [];
  
  // Process publication information
  const publishYear = book.first_publish_year || 
                     (book.publish_year && book.publish_year[0]) || 
                     'Unknown';
  
  const publisher = book.publisher?.[0] || 'Unknown Publisher';
  
  // Process ISBN (prefer ISBN-13, fallback to ISBN-10)
  let isbn = [];
  let primaryIsbn = null;
  if (book.isbn && book.isbn.length > 0) {
    // Keep all ISBNs as array
    isbn = book.isbn.slice(0, 5); // Limit to first 5 ISBNs
    // Find preferred ISBN for single use cases
    primaryIsbn = book.isbn.find(i => i.length === 13) || 
                  book.isbn.find(i => i.length === 10) || 
                  book.isbn[0];
  }
  
  // Process cover information
  const coverId = book.cover_i;
  let coverUrl = null;
  
  if (coverId) {
    coverUrl = getCoverUrl(coverId, 'M');
  } else if (primaryIsbn) {
    coverUrl = getCoverByISBN(primaryIsbn, 'M');
  }
  
  // Process subjects (limit to most relevant ones)
  const subjects = book.subject ? 
    book.subject.slice(0, 8).filter(s => s && s.length < 50) : 
    [];
  
  // Process additional metadata
  const pageCount = book.number_of_pages_median || null;
  const language = book.language?.[0] || 'en';
  const ratingsAverage = book.ratings_average || null;
  const ratingsCount = book.ratings_count || null;
  const editionCount = book.edition_count || 1;
  
  // Process publish dates for more accurate year information
  const publishDates = book.publish_date || [];
  const publishYears = book.publish_year || [];
  
  return {
    id,
    title,
    subtitle,
    authors,
    authorKeys,
    publishYear,
    publisher,
    isbn,
    primaryIsbn,
    coverId,
    coverUrl,
    subject: subjects,
    pageCount,
    language,
    ratingsAverage,
    ratingsCount,
    editionCount,
    publishDates,
    publishYears,
    // Additional metadata for enhanced display
    hasRating: !!(ratingsAverage && ratingsCount),
    isPopular: ratingsCount > 100,
    isRecent: publishYear && publishYear > 2010,
    searchRelevance: book._version_ || 0, // OpenLibrary relevance score
  };
};

/**
 * Get trending/popular books with better subject diversity
 * @returns {Promise<Array>} - Array of popular books
 */
export const getTrendingBooks = async () => {
  try {
    // Use multiple popular subjects to get diverse results
    const popularSubjects = [
      'fiction', 'science', 'history', 'biography', 'technology',
      'psychology', 'philosophy', 'business', 'health', 'education',
      'art', 'literature', 'politics', 'economics', 'self-help'
    ];
    
    const promises = popularSubjects.slice(0, 5).map(async (subject) => {
      try {
        const data = await searchBooks({
          searchType: 'subject',
          query: subject,
          limit: 5,
          sort: 'rating'
        });
        return data.docs?.slice(0, 3).map(formatBookData) || [];
      } catch (error) {
        console.error(`Error fetching ${subject} books:`, error);
        return [];
      }
    });
    
    const results = await Promise.all(promises);
    const allBooks = results.flat();
    
    // Remove duplicates and shuffle
    const uniqueBooks = allBooks.filter((book, index, self) => 
      index === self.findIndex(b => b.id === book.id)
    );
    
    // Shuffle and return top 12
    return uniqueBooks
      .sort(() => Math.random() - 0.5)
      .slice(0, 12);
      
  } catch (error) {
    console.error('Error fetching trending books:', error);
    return [];
  }
};

/**
 * Search suggestions based on partial input
 * @param {string} query - Partial search query
 * @param {string} type - Search type (title, author, subject)
 * @returns {Promise<Array>} - Array of suggestions
 */
export const getSearchSuggestions = async (query, type = 'title') => {
  if (!query || query.length < 2) return [];
  
  try {
    const data = await searchBooks({
      query: query,
      searchType: type,
      limit: 5
    });
    
    return data.docs?.map(book => ({
      text: type === 'author' ? book.author_name?.[0] : book.title,
      type: type
    })).filter(Boolean) || [];
    
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    return [];
  }
};

/**
 * Validate and clean search input
 * @param {string} query - Search query
 * @param {string} type - Search type
 * @returns {Object} - Validation result
 */
export const validateSearchInput = (query, type) => {
  const trimmedQuery = query.trim();
  
  if (!trimmedQuery) {
    return { isValid: false, message: 'Please enter a search term' };
  }
  
  if (trimmedQuery.length < 2) {
    return { isValid: false, message: 'Search term must be at least 2 characters long' };
  }
  
  if (type === 'isbn') {
    const cleanISBN = trimmedQuery.replace(/[-\s]/g, '');
    if (!/^\d{10}(\d{3})?$/.test(cleanISBN)) {
      return { isValid: false, message: 'Please enter a valid ISBN (10 or 13 digits)' };
    }
  }
  
  if (trimmedQuery.length > 200) {
    return { isValid: false, message: 'Search term is too long' };
  }
  
  return { isValid: true, cleanQuery: trimmedQuery };
};