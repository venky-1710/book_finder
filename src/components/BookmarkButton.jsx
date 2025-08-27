import { useState, useEffect } from 'react';
import { addBookmark, removeBookmark, isBookmarked } from '../utils/localStorage';

const BookmarkButton = ({ book, size = 'default' }) => {
  const [bookmarked, setBookmarked] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setBookmarked(isBookmarked(book.id));
  }, [book.id]);

  const handleToggleBookmark = (e) => {
    e.stopPropagation();
    setAnimating(true);
    
    if (bookmarked) {
      removeBookmark(book.id);
      setBookmarked(false);
    } else {
      addBookmark(book);
      setBookmarked(true);
    }
    
    setTimeout(() => setAnimating(false), 300);
  };

  const sizeClasses = {
    small: 'w-6 h-6 p-1',
    default: 'w-8 h-8 p-1.5',
    large: 'w-10 h-10 p-2'
  };

  const iconSizes = {
    small: 'w-4 h-4',
    default: 'w-5 h-5',
    large: 'w-6 h-6'
  };

  return (
    <button
      onClick={handleToggleBookmark}
      className={`
        ${sizeClasses[size]}
        rounded-full transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary-200
        ${bookmarked 
          ? 'bg-red-500 text-white shadow-lg hover:bg-red-600' 
          : 'bg-white/90 text-gray-600 shadow-md hover:bg-white hover:text-red-500'
        }
        ${animating ? 'animate-pulse scale-125' : ''}
      `}
      title={bookmarked ? 'Remove from bookmarks' : 'Add to bookmarks'}
    >
      <svg
        className={`${iconSizes[size]} transition-all duration-200 ${animating ? 'animate-bounce' : ''}`}
        fill={bookmarked ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={bookmarked ? 0 : 2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
        />
      </svg>
    </button>
  );
};

export default BookmarkButton;