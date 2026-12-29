import { InputHTMLAttributes, JSX } from 'react';
import { SearchIcon } from './icons';

type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string;
};

const SearchInput = ({ label, className = '', ...props }: SearchInputProps): JSX.Element => (
  <div className={`relative ${className}`}>
    <SearchIcon className="text-muted pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
    <input
      type="search"
      aria-label={label}
      placeholder={label}
      className="border-line text-ink placeholder:text-muted w-full rounded-md border bg-white py-2 pr-3 pl-9 text-sm"
      {...props}
    />
  </div>
);

export default SearchInput;
