import { JSX } from 'react';
import { useLabel } from 'hooks/useLabel';
import { HeartIcon } from './icons';

type FavoriteButtonProps = {
  title: string;
  isFavorite: boolean;
  showCaption?: boolean;
  onToggle: () => void;
};

const FavoriteButton = ({
  title,
  isFavorite,
  showCaption = false,
  onToggle,
}: FavoriteButtonProps): JSX.Element => {
  const label = useLabel();

  return (
    <button
      type="button"
      aria-label={`${label('favorite')}: ${title}`}
      aria-pressed={isFavorite}
      onClick={onToggle}
      className={`hover:text-favorite -m-1.5 inline-flex cursor-pointer items-center gap-1.5 rounded p-1.5 text-sm transition-colors ${
        isFavorite ? 'text-favorite' : 'text-muted'
      }`}
    >
      <HeartIcon filled={isFavorite} className="size-5" />
      {showCaption && <span>{label('favorite')}</span>}
    </button>
  );
};

export default FavoriteButton;
