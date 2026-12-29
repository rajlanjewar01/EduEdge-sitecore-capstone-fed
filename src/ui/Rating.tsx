import { JSX } from 'react';
import { useLabel } from 'hooks/useLabel';
import { StarIcon } from './icons';

const Rating = ({ rating }: { rating: string }): JSX.Element => {
  const label = useLabel();

  return (
    <p className="flex items-center gap-1 text-sm font-medium">
      <StarIcon className="text-rating size-4" />
      <span aria-hidden="true">{rating}</span>
      <span className="sr-only">{label('rating', { rating })}</span>
    </p>
  );
};

export default Rating;
