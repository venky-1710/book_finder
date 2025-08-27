import { useState, useEffect } from 'react';
import { getBookmarks, clearBookmarks, exportBookmarks } from '../utils/localStorage';
import BookCard from './BookCard';

const BookmarksList = ({ onBookClick }) => {
  const [bookmarks, setBookmarks] = useState([]);
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = () => {
    const savedBookmarks = getBookmarks();
    setBookmarks(savedBookmarks);
  };

  const handleClearBookmarks = () => {
    if (bookmarks.length > 0 && confirm('Are you sure you want to clear all bookmarks?')) {
      clearBookmarks();
      setBookmarks([]);
    }
  };

  const handleExportBookmarks = () => {
    if (bookmarks.length > 0) {
      exportBookmarks();
    }
  };

  const sortedBookmarks = [...bookmarks].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.bookmarkedAt) - new Date(a.bookmarkedAt);
      case 'oldest':
        return new Date(a.bookmarkedAt) - new Date(b.bookmarkedAt);
      case 'title':
        return a.title.localeCompare(b.title);
      case 'author':
        return a.authors[0].localeCompare(b.authors[0]);
      case 'year':
        return (b.publishYear || 0) - (a.publishYear || 0);
      default:
        return 0;
    }
  });

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="glass-effect rounded-2xl p-12 max-w-md mx-auto">
          <svg className="w-16 h-16 text-gray-300 dark:text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
          <h3 className="text-xl font-semibold text-white dark:text-gray-200 mb-2">No bookmarks yet</h3>
          <p className="text-gray-300 dark:text-gray-400 text-sm">
            Start exploring books and bookmark your favorites to see them here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with controls */}
      <div className="glass-effect rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white dark:text-gray-100 mb-1">
            My Bookmarks ({bookmarks.length})
          </h2>
          <p className="text-gray-300 dark:text-gray-400 text-sm">
            Your saved books collection
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-lg bg-white/90 dark:bg-gray-800/90 dark:text-white border border-gray-200 dark:border-gray-600 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-200 dark:focus:ring-primary-400 transition-all duration-300"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title">Title A-Z</option>
            <option value="author">Author A-Z</option>
            <option value="year">Year (Newest)</option>
          </select>
          
          <button
            onClick={handleExportBookmarks}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm font-medium"
          >
            Export
          </button>
          
          <button
            onClick={handleClearBookmarks}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 text-sm font-medium"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Bookmarks Grid */}
      <div className="book-grid">
        {sortedBookmarks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onClick={onBookClick}
          />
        ))}
      </div>
    </div>
  );
};

export default BookmarksList;