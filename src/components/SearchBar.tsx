import React from 'react';
import '../styles/branding/SearchBar.scss';

type SearchBarProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
};

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, placeholder }) => (
  <div className="blinkit-searchbar">
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder || 'Search...'}
    />
    <span className="icon">🔍</span>
  </div>
);

export default SearchBar;
