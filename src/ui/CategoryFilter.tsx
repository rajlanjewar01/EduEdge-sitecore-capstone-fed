import { JSX } from 'react';
import { useLabel } from 'hooks/useLabel';
import { ALL_CATEGORIES, CATEGORIES } from 'lib/catalog';

type CategoryFilterProps = {
  selected: string;
  onSelect: (category: string) => void;
};

const CategoryFilter = ({ selected, onSelect }: CategoryFilterProps): JSX.Element => {
  const label = useLabel();

  return (
    <div
      role="group"
      aria-label={label('category-filter-label')}
      className="border-line flex overflow-x-auto border-b"
    >
      {CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={category === selected}
          onClick={() => onSelect(category)}
          className={`shrink-0 cursor-pointer border-b-2 px-3 py-2.5 text-sm transition-colors -outline-offset-2 ${
            category === selected
              ? 'border-brand-500 text-brand-600 font-semibold'
              : 'text-muted hover:text-ink border-transparent'
          }`}
        >
          {category === ALL_CATEGORIES ? label('category-all') : category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
