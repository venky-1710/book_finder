import { useState, useEffect } from 'react';
import { useTheme } from './contexts/ThemeContext';
import SearchForm from './components/SearchForm';
import BookCard from './components/BookCard';
import BookModal from './components/BookModal';
import BookmarksList from './components/BookmarksList';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import ThemeToggle from './components/ThemeToggle';
import { searchBooks, formatBookData, getTrendingBooks } from './utils/api';
import './App.css';

function App() {
  const { isDark } = useTheme();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [currentView, setCurrentView] = useState('search'); // 'search' or 'bookmarks'
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [currentQuery, setCurrentQuery] = useState('');

  // Load trending books on initial load
  useEffect(() => {
    loadTrendingBooks();
  }, []);

  const loadTrendingBooks = async () => {
    try {
      setLoading(true);
      const trendingBooks = await getTrendingBooks();
      setBooks(trendingBooks);
      setCurrentQuery('Trending Books');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchParams) => {
    try {
      setLoading(true);
      setError(null);
      setSearchPerformed(true);
      setCurrentView('search'); // Ensure we're on search view
      
      const data = await searchBooks(searchParams);
      console.log('Search results:', data);
      
      if (data.docs && data.docs.length > 0) {
        const formattedBooks = data.docs.map(formatBookData);
        setBooks(formattedBooks);
        setCurrentQuery(`"${searchParams.query}" (${searchParams.searchType})`);
      } else {
        setBooks([]);
        setError(`No books found for "${searchParams.query}". Try different keywords, check spelling, or use different search filters.`);
      }
    } catch (err) {
      console.error('Search error:', err);
      setError(err.message);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = (book) => {
    setSelectedBook(book);
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
  };

  const handleRetry = () => {
    if (searchPerformed) {
      // If a search was performed, we'd need to store the last search params
      // For now, just reload trending books
      loadTrendingBooks();
    } else {
      loadTrendingBooks();
    }
    setError(null);
  };

  const switchView = (view) => {
    setCurrentView(view);
    if (view === 'search' && !searchPerformed) {
      loadTrendingBooks();
    }
  };

  return (
    <div className="min-h-screen gradient-bg transition-colors duration-300">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 dark:opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: isDark 
            ? `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            : `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="pt-8 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Theme Toggle */}
            <div className="flex justify-end mb-4">
              <ThemeToggle />
            </div>
            
            <div className="text-center mb-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white dark:text-gray-100 mb-4 animate-fade-in">
                📚 BookFinder
              </h1>
              <p className="text-lg sm:text-xl text-gray-200 dark:text-gray-300 max-w-2xl mx-auto animate-fade-in">
                Discover your next great read with Alex's comprehensive book search platform
              </p>
            </div>

            {/* Navigation */}
            <div className="flex justify-center mb-8">
              <div className="glass-effect rounded-2xl p-2 flex animate-fade-in">
                <button
                  onClick={() => switchView('search')}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    currentView === 'search'
                      ? 'bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 shadow-lg'
                      : 'text-white dark:text-gray-200 hover:bg-white/10 dark:hover:bg-white/5'
                  }`}
                >
                  Search Books
                </button>
                <button
                  onClick={() => switchView('bookmarks')}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    currentView === 'bookmarks'
                      ? 'bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 shadow-lg'
                      : 'text-white dark:text-gray-200 hover:bg-white/10 dark:hover:bg-white/5'
                  }`}
                >
                  My Bookmarks
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          {currentView === 'search' ? (
            <div>
              {/* Search Form */}
              <SearchForm onSearch={handleSearch} isLoading={loading} />

              {/* Results Section */}
              <div className="mt-12">
                {loading && <LoadingSpinner message="Searching for books..." />}
                
                {error && !loading && (
                  <ErrorMessage message={error} onRetry={handleRetry} />
                )}

                {!loading && !error && books.length > 0 && (
                  <div className="animate-fade-in">
                    <div className="mb-6">
                      <div className="glass-effect rounded-xl p-4">
                        <h2 className="text-2xl font-bold text-white dark:text-gray-100 mb-2">
                          Search Results for {currentQuery}
                        </h2>
                        <div className="flex items-center justify-between">
                          <p className="text-gray-300 dark:text-gray-400">
                            Found {books.length} books
                          </p>
                          <div className="flex items-center space-x-2 text-sm text-gray-300 dark:text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Click any book for detailed information</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="book-grid">
                      {books.map((book) => (
                        <BookCard
                          key={book.id}
                          book={book}
                          onClick={handleBookClick}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {!loading && !error && books.length === 0 && searchPerformed && (
                  <div className="text-center py-16">
                    <div className="glass-effect rounded-2xl p-12 max-w-md mx-auto">
                      <svg className="w-16 h-16 text-gray-300 dark:text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <h3 className="text-xl font-semibold text-white dark:text-gray-200 mb-2">No results found</h3>
                      <p className="text-gray-300 dark:text-gray-400 text-sm">
                        Try different keywords, check spelling, or adjust your search filters.
                      </p>
                      <div className="mt-4 text-xs text-gray-400 dark:text-gray-500">
                        <p>💡 Tips:</p>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                          <li>Try broader search terms</li>
                          <li>Check for typos</li>
                          <li>Use different search types</li>
                          <li>Remove year filters</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <BookmarksList onBookClick={handleBookClick} />
          )}
        </main>

        {/* Book Modal */}
        <BookModal
          book={selectedBook}
          isOpen={!!selectedBook}
          onClose={handleCloseModal}
        />

        {/* Footer */}
        <footer className="mt-16 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-gray-300 dark:text-gray-400">
              <p className="mb-2">
                Powered by{' '}
                <a
                  href="https://openlibrary.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-300 dark:text-primary-400 hover:text-white dark:hover:text-gray-200 transition-colors duration-200 underline"
                >
                  Open Library API
                </a>
              </p>
              <p className="text-sm">
                Built for students, researchers, and book lovers everywhere 📖
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;