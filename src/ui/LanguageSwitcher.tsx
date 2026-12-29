import { Fragment, JSX } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useLabel } from 'hooks/useLabel';

const LanguageSwitcher = (): JSX.Element | null => {
  const { locale: currentLocale, locales = [], asPath } = useRouter();
  const label = useLabel();

  if (locales.length < 2) return null;

  return (
    <nav aria-label={label('language')} className="text-muted flex items-center gap-1 text-sm">
      {locales.map((locale, index) => (
        <Fragment key={locale}>
          {index > 0 && <span aria-hidden="true">/</span>}
          <Link
            href={asPath}
            locale={locale}
            hrefLang={locale}
            aria-current={locale === currentLocale ? 'true' : undefined}
            className="hover:text-brand-600 aria-[current]:text-ink px-0.5 uppercase aria-[current]:font-bold"
          >
            {locale}
          </Link>
        </Fragment>
      ))}
    </nav>
  );
};

export default LanguageSwitcher;
