import { JSX } from 'react';
import {
  Field,
  Link as JssLink,
  LinkField,
  Text,
  withDatasourceCheck,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';
import { SitecoreItem, getListItems } from 'lib/sitecore-fields';
import Container from 'ui/Container';
import SocialLinks from 'ui/SocialLinks';

type FooterColumn = SitecoreItem<{
  heading: Field<string>;
  links: SitecoreItem<{ link: LinkField }>[];
}>;

type GlobalFooterProps = ComponentProps & {
  fields: {
    columns: FooterColumn[];
  };
};

const GlobalFooter = ({ fields }: GlobalFooterProps): JSX.Element => {
  const columns = getListItems(fields.columns);

  return (
    <footer className="bg-navy-900 text-white">
      <Container className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {columns.map(({ fields: { heading, links } }, columnIndex) => (
          <div key={columnIndex}>
            <Text field={heading} tag="h2" className="font-semibold" />
            {columnIndex === columns.length - 1 && (
              <div className="mt-4">
                <SocialLinks />
              </div>
            )}
            <ul className="mt-3 space-y-2 text-sm">
              {getListItems(links).map(({ fields: { link } }, linkIndex) => (
                <li key={linkIndex}>
                  <JssLink
                    field={link}
                    className="text-slate-300 transition-colors hover:text-white hover:underline"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </footer>
  );
};

export default withDatasourceCheck()<GlobalFooterProps>(GlobalFooter);
