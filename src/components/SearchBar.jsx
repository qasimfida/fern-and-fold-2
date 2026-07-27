import { useState, useEffect } from 'react';

export default function SearchBar({ value, onChange, placeholder = 'Search the collection…' }) {
  const [localValue, setLocalValue] = useState(value);

  // keep local input in sync if the parent resets the search term (e.g. on clear)
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = (e) => {
    setLocalValue(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="relative flex-1 min-w-[240px] max-w-[420px] flex items-center">
      <svg
        className="absolute left-3.5 text-ink-soft pointer-events-none"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label="Search products"
        className="w-full border border-line bg-bone rounded-full py-[11px] px-10 text-sm text-ink placeholder:text-ink-soft"
      />
      {localValue && (
        <button
          type="button"
          className="absolute right-2.5 bg-transparent border-none text-lg text-ink-soft leading-none p-1"
          onClick={() => {
            setLocalValue('');
            onChange('');
          }}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}
