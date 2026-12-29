import { JSX, useId, useState } from 'react';
import Link from 'next/link';
import {
  Field,
  Image as JssImage,
  ImageField,
  Link as JssLink,
  LinkField,
  Text,
  withDatasourceCheck,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { useLabel } from 'hooks/useLabel';
import { ComponentProps } from 'lib/component-props';
import { SitecoreItem, getListItems } from 'lib/sitecore-fields';
import { buttonStyles } from 'ui/Button';
import Container from 'ui/Container';
import { CloseIcon, MenuIcon } from 'ui/icons';
import LanguageSwitcher from 'ui/LanguageSwitcher';
import SiteSearch from 'ui/SiteSearch';

type NavigationBarProps = ComponentProps & {
  fields: {
    logoText: Field<string>;
    logoImage: ImageField;
    navLinks: SitecoreItem<{ link: LinkField }>[];
    allowLanguageSwitching: Field<boolean>;
    searchPlaceholder: Field<string>;
  };
};

const NavigationBar = ({ fields }: NavigationBarProps): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const label = useLabel();

  return (
    <header className="border-line border-b bg-white">
      <Container className="flex flex-wrap items-center justify-between gap-x-7 py-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <JssImage field={fields.logoImage} alt="" className="h-7 w-auto" />
          <Text field={fields.logoText} />
        </Link>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          aria-label={label(isMenuOpen ? 'close-menu' : 'open-menu')}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          className="-mr-2 cursor-pointer rounded p-2 lg:hidden"
        >
          {isMenuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>

        <div
          id={menuId}
          className={`${
            isMenuOpen ? 'flex' : 'hidden'
          } w-full flex-col gap-5 pt-5 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:pt-0`}
        >
          <nav aria-label={label('main-navigation')}>
            <ul className="flex flex-col gap-1 lg:flex-row lg:gap-6">
              {getListItems(fields.navLinks).map(({ fields: { link } }, index) => (
                <li key={index}>
                  <JssLink
                    field={link}
                    className="hover:text-brand-600 block py-2 font-medium transition-colors lg:py-0 lg:text-[0.9375rem]"
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:ml-auto">
            <SiteSearch
              label={fields.searchPlaceholder?.value}
              onSearch={() => setIsMenuOpen(false)}
              className="flex-1 lg:w-48 lg:flex-none"
            />
            <div className="flex items-center justify-between gap-5">
              {fields.allowLanguageSwitching?.value && <LanguageSwitcher />}
              <Link href="/sign-in" className={buttonStyles({ variant: 'outline', size: 'sm' })}>
                {label('sign-in')}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default withDatasourceCheck()<NavigationBarProps>(NavigationBar);
