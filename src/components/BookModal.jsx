import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import BookmarkButton from './BookmarkButton';

const BookModal = ({ book, isOpen, onClose }) => {
  const { isDark } = useTheme();
  const [imageError, setImageError] = useState(false);
  const [showOpenLibrary, setShowOpenLibrary] = useState(false);

  if (!isOpen || !book) return null;

  const handleImageError = () => {
    setImageError(true);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleViewOpenLibrary = () => {
    setShowOpenLibrary(true);
  };

  const handleBackToDetails = () => {
    setShowOpenLibrary(false);
  };
  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="glass-effect rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden animate-scale-in">
        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-4">
              {showOpenLibrary && (
                <button
                  onClick={handleBackToDetails}
                  className="flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors duration-200"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to Details
                </button>
              )}
              <h2 className="text-2xl sm:text-3xl font-bold text-white dark:text-gray-100">
                {showOpenLibrary ? 'Open Library View' : book.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 p-2 rounded-full hover:bg-white/10 dark:hover:bg-white/5 transition-colors duration-200"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6 text-white dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {showOpenLibrary ? (
            /* Open Library Embedded View */
            <div className="h-[70vh] rounded-xl overflow-hidden bg-white dark:bg-gray-800">
              <iframe
                src={`https://openlibrary.org${book.id}`}
                className="w-full h-full border-0"
                title={`Open Library page for ${book.title}`}
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              />
            </div>
          ) : (
            /* Book Details View */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-h-[70vh] overflow-y-auto">
            {/* Book Cover */}
            <div className="lg:col-span-1">
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700 shadow-lg">
                {!imageError && book.coverUrl ? (
                  <img
                    src={book.coverUrl}
                    alt={`Cover of ${book.title}`}
                    className="w-full h-full object-cover"
                    onError={handleImageError}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-400 to-primary-600">
                    <div className="text-center text-white p-4">
                      <svg className="w-16 h-16 mx-auto mb-2 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <p className="text-sm font-medium">No Cover Available</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Bookmark Button */}
              <div className="mt-4">
                <BookmarkButton book={book} />
              </div>
            </div>

            {/* Book Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Subtitle */}
              {book.subtitle && (
                <div>
                  <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">Subtitle</h3>
                  <p className="text-gray-300 dark:text-gray-400">{book.subtitle}</p>
                </div>
              )}

              {/* Author */}
              {book.authors && book.authors.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">
                    {book.authors.length > 1 ? 'Authors' : 'Author'}
                  </h3>
                  <p className="text-gray-300 dark:text-gray-400">{book.authors.join(', ')}</p>
                </div>
              )}

              {/* Publication Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {book.publishYear && (
                  <div>
                    <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">Published</h3>
                    <p className="text-gray-300 dark:text-gray-400">{book.publishYear}</p>
                  </div>
                )}
                
                {book.publisher && (
                  <div>
                    <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">Publisher</h3>
                    <p className="text-gray-300 dark:text-gray-400">{book.publisher}</p>
                  </div>
                )}
                
                {book.pageCount && (
                  <div>
                    <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">Pages</h3>
                    <p className="text-gray-300 dark:text-gray-400">{book.pageCount}</p>
                  </div>
                )}
                
                {book.editionCount && book.editionCount > 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">Editions</h3>
                    <p className="text-gray-300 dark:text-gray-400">{book.editionCount}</p>
                  </div>
                )}
              </div>

              {/* Rating */}
              {book.hasRating && (
                <div>
                  <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">Rating</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-400 text-xl">★</span>
                      <span className="text-gray-300 dark:text-gray-400 font-semibold">
                        {book.ratingsAverage.toFixed(1)}
                      </span>
                    </div>
                    <span className="text-gray-400 text-sm">
                      ({book.ratingsCount.toLocaleString()} ratings)
                    </span>
                  </div>
                </div>
              )}

              {/* ISBN */}
              {book.isbn && book.isbn.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">ISBN</h3>
                  <div className="flex flex-wrap gap-2">
                    {book.isbn.slice(0, 3).map((isbn, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white/10 dark:bg-white/5 rounded-full text-sm text-gray-300 dark:text-gray-400 font-mono"
                      >
                        {isbn}
                      </span>
                    ))}
                    {book.isbn.length > 3 && (
                      <span className="px-3 py-1 bg-gray-500/20 text-gray-300 rounded-full text-sm">
                        +{book.isbn.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Subjects */}
              {book.subject && book.subject.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">Subjects</h3>
                  <div className="flex flex-wrap gap-2">
                    {book.subject.slice(0, 8).map((subject, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary-500/20 dark:bg-primary-400/20 text-primary-200 dark:text-primary-300 rounded-full text-sm"
                      >
                        {subject}
                      </span>
                    ))}
                    {book.subject.length > 8 && (
                      <span className="px-3 py-1 bg-gray-500/20 text-gray-300 rounded-full text-sm">
                        +{book.subject.length - 8} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Languages */}
              {book.language && (
                <div>
                  <h3 className="text-lg font-semibold text-white dark:text-gray-200 mb-2">Language</h3>
                  <span className="px-3 py-1 bg-white/10 dark:bg-white/5 rounded-full text-sm text-gray-300 dark:text-gray-400">
                    {book.language.toUpperCase()}
                  </span>
                </div>
              )}

              {/* External Links */}
              <div className="pt-4 border-t border-white/10 dark:border-gray-700">
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleViewOpenLibrary}
                    className="inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    View on Open Library
                  </button>
                  
                  {book.primaryIsbn && (
                    <a
                      href={`https://www.worldcat.org/isbn/${book.primaryIsbn}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors duration-200"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                      </svg>
                      Find in Libraries
                    </a>
                  )}
                  
                  <a
                    href={`https://openlibrary.org${book.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors duration-200"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Open in New Tab
                  </a>
                </div>
              </div>
            </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookModal;