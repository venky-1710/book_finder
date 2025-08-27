import { useState } from 'react';
import BookmarkButton from './BookmarkButton';
import { getCoverByISBN } from '../utils/api';

const BookCard = ({ book, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [currentImageUrl, setCurrentImageUrl] = useState(book.coverUrl);

  const handleImageLoad = () => setImageLoaded(true);
  
  const handleImageError = () => {
    // Try ISBN-based cover as fallback
    if (book.primaryIsbn && currentImageUrl !== getCoverByISBN(book.primaryIsbn)) {
      setCurrentImageUrl(getCoverByISBN(book.primaryIsbn));
      setImageLoaded(false);
      return;
    }
    setImageError(true);
  };

  const defaultCover = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik02MCAyNDBIMTQwVjI2MEg2MFYyNDBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik02MCAyMDBIMTQwVjIyMEg2MFYyMDBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik02MCAyNDBIMTQwVjI2MEg2MFYyNDBaIiBmaWxsPSIjOUNBM0FGIi8+CjxyZWN0IHg9IjcwIiB5PSIxMDAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI4MCIgcng9IjQiIGZpbGw9IiM5Q0EzQUYiLz4KPHN2Zz4K";

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-300 overflow-hidden card-hover animate-fade-in">
      {/* Bookmark Button */}
      <div className="absolute top-3 right-3 z-10">
        <BookmarkButton book={book} />
      </div>

      {/* Book Cover */}
      <div className="relative h-64 sm:h-72 overflow-hidden">
        <div 
          className="absolute inset-0 cursor-pointer"
          onClick={() => onClick(book)}
        >
          {!imageLoaded && !imageError && (
            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          
          <img
            src={imageError ? defaultCover : (currentImageUrl || defaultCover)}
            alt={`${book.title} cover`}
            className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="text-white font-medium text-sm bg-black/50 px-3 py-1 rounded-full">
              View Details
            </span>
          </div>
        </div>
      </div>

      {/* Book Information */}
      <div className="p-4 sm:p-5">
        <div className="cursor-pointer" onClick={() => onClick(book)}>
          <h3 className="font-bold text-gray-900 dark:text-gray-100 text-lg mb-1 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
            {book.title}
          </h3>
          
          {book.subtitle && (
            <h4 className="text-gray-600 dark:text-gray-400 text-sm mb-2 line-clamp-1 italic">
              {book.subtitle}
            </h4>
          )}
          
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-1">
            by {book.authors.join(', ')}
          </p>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-3">
          <div className="flex items-center space-x-2">
            <span className="bg-gray-100 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-xs font-medium">
              {book.publishYear}
            </span>
            {book.editionCount > 1 && (
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full text-xs">
                {book.editionCount} editions
              </span>
            )}
          </div>
          
          {book.hasRating && (
            <div className="flex items-center space-x-1">
              <span className="text-yellow-500">★</span>
              <span>{book.ratingsAverage.toFixed(1)}</span>
              <span className="text-gray-400">({book.ratingsCount})</span>
            </div>
          )}
        </div>

        {/* Subjects/Topics */}
        {book.subject && book.subject.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {book.subject.slice(0, 3).map((subject, index) => (
              <span
                key={index}
                className="bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs px-2 py-1 rounded-full border border-primary-200 dark:border-primary-700 hover:bg-primary-100 dark:hover:bg-primary-800/50 transition-colors duration-200"
              >
                {subject}
              </span>
            ))}
            {book.subject.length > 3 && (
              <span className="text-xs text-gray-400 dark:text-gray-500 px-2 py-1">
                +{book.subject.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span className="truncate mr-2" title={book.publisher}>
              {book.publisher}
            </span>
            <div className="flex items-center space-x-2 flex-shrink-0">
              {book.pageCount && (
                <span className="bg-gray-100 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs">
                  {book.pageCount}p
                </span>
              )}
              {book.language && book.language !== 'en' && (
                <span className="bg-gray-100 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs uppercase">
                  {book.language}
                </span>
              )}
            </div>
          </div>
          
          {/* Popularity indicators */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-1">
              {book.isPopular && (
                <span className="text-xs text-orange-600 font-medium flex items-center">
                  🔥 Popular
                </span>
              )}
              {book.isRecent && (
                <span className="text-xs text-green-600 font-medium flex items-center">
                  ✨ Recent
                </span>
              )}
            </div>
            
            {book.primaryIsbn && (
              <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                ISBN: {book.primaryIsbn.slice(-4)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;