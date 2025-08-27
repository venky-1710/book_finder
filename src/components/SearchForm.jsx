import { useState } from 'react';
import { validateSearchInput } from '../utils/api';

const SearchForm = ({ onSearch, isLoading }) => {
  const [searchData, setSearchData] = useState({
    query: '',
    searchType: 'title',
    language: 'all',
    yearFrom: '',
    yearTo: '',
    sort: 'relevance'
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate input
    const validation = validateSearchInput(searchData.query, searchData.searchType);
    
    if (!validation.isValid) {
      setValidationError(validation.message);
      return;
    }
    
    setValidationError('');
    onSearch({
      ...searchData,
      query: validation.cleanQuery
    });
  };

  const handleInputChange = (field, value) => {
    // Clear validation error when user starts typing
    if (field === 'query' && validationError) {
      setValidationError('');
    }
    
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const clearForm = () => {
    setSearchData({
      query: '',
      searchType: 'title',
      language: 'all',
      yearFrom: '',
      yearTo: '',
      sort: 'relevance'
    });
    setValidationError('');
  };

  const searchTypes = [
    { value: 'title', label: 'Title' },
    { value: 'author', label: 'Author' },
    { value: 'subject', label: 'Subject' },
    { value: 'isbn', label: 'ISBN' },
    { value: 'publisher', label: 'Publisher' },
    { value: 'general', label: 'General' }
  ];

  const languages = [
    { value: 'all', label: 'All Languages' },
    { value: 'eng', label: 'English' },
    { value: 'spa', label: 'Spanish' },
    { value: 'fre', label: 'French' },
    { value: 'ger', label: 'German' },
    { value: 'ita', label: 'Italian' },
    { value: 'por', label: 'Portuguese' },
    { value: 'rus', label: 'Russian' },
    { value: 'chi', label: 'Chinese' },
    { value: 'jpn', label: 'Japanese' }
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'title', label: 'Title A-Z' },
    { value: 'rating', label: 'Rating' },
    { value: 'new', label: 'Newest First' },
    { value: 'old', label: 'Oldest First' }
  ];

  return (
    <div className="glass-effect rounded-2xl p-6 shadow-xl animate-fade-in">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Main Search Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              value={searchData.query}
              onChange={(e) => handleInputChange('query', e.target.value)}
              placeholder={`Search by ${searchData.searchType}...`}
              className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 search-input bg-white/90 ${
                validationError 
                  ? 'border-red-300 dark:border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-400' 
                  : 'border-gray-200 dark:border-gray-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 dark:focus:ring-primary-400'
              }`}
              disabled={isLoading}
            />
            {validationError && (
              <p className="mt-2 text-sm text-red-300 dark:text-red-400 bg-red-500/20 dark:bg-red-500/30 px-3 py-1 rounded-lg">
                {validationError}
              </p>
            )}
          </div>
          <div className="sm:w-32">
            <select
              value={searchData.searchType}
              onChange={(e) => handleInputChange('searchType', e.target.value)}
              className="w-full px-3 py-3 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 dark:focus:ring-primary-400 transition-all duration-300 bg-white/90 dark:bg-gray-800/90 dark:text-white"
              disabled={isLoading}
            >
              {searchTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={isLoading || !searchData.query.trim() || validationError}
            className="px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold hover:from-primary-600 hover:to-primary-700 focus:ring-2 focus:ring-primary-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl min-w-[120px]"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Searching...</span>
              </div>
            ) : (
              'Search'
            )}
          </button>
        </div>

        {/* Advanced Options Toggle */}
        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-primary-300 dark:text-primary-400 hover:text-white dark:hover:text-gray-200 transition-colors duration-200 text-sm font-medium flex items-center space-x-1"
          >
            <svg className={`w-4 h-4 transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
            <span>{showAdvanced ? 'Hide' : 'Show'} Advanced Options</span>
          </button>
          {(searchData.query || searchData.yearFrom || searchData.yearTo || searchData.language !== 'all') && (
            <button
              type="button"
              onClick={clearForm}
              className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-gray-200 transition-colors duration-200 text-sm underline"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Advanced Options */}
        {showAdvanced && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up bg-white/5 dark:bg-black/10 p-4 rounded-xl">
            <div>
              <label className="block text-sm font-medium text-gray-200 dark:text-gray-300 mb-2">Language</label>
              <select
                value={searchData.language}
                onChange={(e) => handleInputChange('language', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 focus:border-primary-500 focus:ring-1 focus:ring-primary-200 dark:focus:ring-primary-400 transition-all duration-300 bg-white/90 dark:bg-gray-800/90 dark:text-white text-sm"
                disabled={isLoading}
              >
                {languages.map(lang => (
                  <option key={lang.value} value={lang.value}>{lang.label}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-200 dark:text-gray-300 mb-2">From Year</label>
              <input
                type="number"
                value={searchData.yearFrom}
                onChange={(e) => handleInputChange('yearFrom', e.target.value)}
                placeholder="e.g., 2000"
                min="1000"
                max={new Date().getFullYear()}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 focus:border-primary-500 focus:ring-1 focus:ring-primary-200 dark:focus:ring-primary-400 transition-all duration-300 bg-white/90 dark:bg-gray-800/90 dark:text-white text-sm"
                disabled={isLoading}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-200 dark:text-gray-300 mb-2">To Year</label>
              <input
                type="number"
                value={searchData.yearTo}
                onChange={(e) => handleInputChange('yearTo', e.target.value)}
                placeholder="e.g., 2024"
                min="1000"
                max={new Date().getFullYear()}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 focus:border-primary-500 focus:ring-1 focus:ring-primary-200 dark:focus:ring-primary-400 transition-all duration-300 bg-white/90 dark:bg-gray-800/90 dark:text-white text-sm"
                disabled={isLoading}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-200 dark:text-gray-300 mb-2">Sort By</label>
              <select
                value={searchData.sort}
                onChange={(e) => handleInputChange('sort', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 focus:border-primary-500 focus:ring-1 focus:ring-primary-200 dark:focus:ring-primary-400 transition-all duration-300 bg-white/90 dark:bg-gray-800/90 dark:text-white text-sm"
                disabled={isLoading}
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
        )}
        
        {/* Search Tips */}
        <div className="text-xs text-gray-300 dark:text-gray-400 space-y-1">
          <p>💡 <strong>Search Tips:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Use quotes for exact phrases: "machine learning"</li>
            <li>Try different search types for better results</li>
            <li>Use advanced filters to narrow down results</li>
            {searchData.searchType === 'isbn' && (
              <li>ISBN can be 10 or 13 digits (hyphens optional)</li>
            )}
          </ul>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;