import { FormEvent, JSX } from 'react';
import { useRouter } from 'next/router';
import SearchInput from './SearchInput';

type SiteSearchProps = {
  label: string;
  className?: string;
  onSearch?: () => void;
};

const SiteSearch = ({ label, className, onSearch }: SiteSearchProps): JSX.Element => {
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get('q') ?? '').trim();

    router.push({ pathname: '/', query: query ? { q: query } : {}, hash: 'catalog' });
    onSearch?.();
  };

  return (
    <form role="search" action="/" onSubmit={handleSubmit} className={className}>
      <SearchInput name="q" label={label} />
    </form>
  );
};

export default SiteSearch;
