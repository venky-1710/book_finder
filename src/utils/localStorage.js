// Local storage utilities for bookmarks
const BOOKMARKS_KEY = 'bookFinder_bookmarks';

/**
 * Get all bookmarked books from localStorage
 * @returns {Array} - Array of bookmarked books
 */
export const getBookmarks = () => {
  try {
    const bookmarks = localStorage.getItem(BOOKMARKS_KEY);
    return bookmarks ? JSON.parse(bookmarks) : [];
  } catch (error) {
    console.error('Error getting bookmarks:', error);
    return [];
  }
};

/**
 * Add a book to bookmarks
 * @param {Object} book - Book object to bookmark
 * @returns {boolean} - Success status
 */
export const addBookmark = (book) => {
  try {
    const bookmarks = getBookmarks();
    const existingIndex = bookmarks.findIndex(b => b.id === book.id);
    
    if (existingIndex === -1) {
      const bookmarkData = {
        ...book,
        bookmarkedAt: new Date().toISOString()
      };
      bookmarks.push(bookmarkData);
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
      return true;
    }
    return false; // Already bookmarked
  } catch (error) {
    console.error('Error adding bookmark:', error);
    return false;
  }
};

/**
 * Remove a book from bookmarks
 * @param {string} bookId - Book ID to remove
 * @returns {boolean} - Success status
 */
export const removeBookmark = (bookId) => {
  try {
    const bookmarks = getBookmarks();
    const filteredBookmarks = bookmarks.filter(book => book.id !== bookId);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(filteredBookmarks));
    return true;
  } catch (error) {
    console.error('Error removing bookmark:', error);
    return false;
  }
};

/**
 * Check if a book is bookmarked
 * @param {string} bookId - Book ID to check
 * @returns {boolean} - Is bookmarked status
 */
export const isBookmarked = (bookId) => {
  try {
    const bookmarks = getBookmarks();
    return bookmarks.some(book => book.id === bookId);
  } catch (error) {
    console.error('Error checking bookmark status:', error);
    return false;
  }
};

/**
 * Clear all bookmarks
 * @returns {boolean} - Success status
 */
export const clearBookmarks = () => {
  try {
    localStorage.removeItem(BOOKMARKS_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing bookmarks:', error);
    return false;
  }
};

/**
 * Export bookmarks as JSON file
 * @returns {boolean} - Success status
 */
export const exportBookmarks = () => {
  try {
    const bookmarks = getBookmarks();
    const dataStr = JSON.stringify(bookmarks, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `book-bookmarks-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    return true;
  } catch (error) {
    console.error('Error exporting bookmarks:', error);
    return false;
  }
};