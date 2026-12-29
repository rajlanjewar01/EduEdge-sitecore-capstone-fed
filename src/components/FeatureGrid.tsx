import { JSX } from 'react';
import {
  Field,
  Image as JssImage,
  ImageField,
  Text,
  withDatasourceCheck,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';
import { SitecoreItem, getListItems } from 'lib/sitecore-fields';
import Container from 'ui/Container';

type FeatureGridProps = ComponentProps & {
  fields: {
    features: SitecoreItem<{ title: Field<string>; icon: ImageField }>[];
  };
};

/** Tailwind needs complete class names, so supported column counts are listed explicitly. */
const COLUMNS: Record<string, string> = {
  '2': 'sm:grid-cols-2',
  '3': 'sm:grid-cols-3',
  '4': 'sm:grid-cols-2 lg:grid-cols-4',
};

const THEMES: Record<string, { section: string; card: string }> = {
  light: { section: '', card: 'border-line bg-white text-ink' },
  dark: { section: 'bg-navy-900', card: 'border-navy-700 bg-navy-800 text-white' },
};

const FeatureGrid = ({ fields, params }: FeatureGridProps): JSX.Element => {
  const theme = THEMES[params?.theme?.toLowerCase()] ?? THEMES.light;
  const columns = COLUMNS[params?.columns] ?? COLUMNS['3'];

  return (
    <section className={theme.section}>
      <Container className="py-12 lg:py-14">
        <ul className={`grid gap-5 ${columns}`}>
          {getListItems(fields.features).map(({ fields: { title, icon } }, index) => (
            <li
              key={index}
              className={`shadow-card flex flex-col items-center gap-3 rounded-lg border px-4 py-6 text-center ${theme.card}`}
            >
              <JssImage field={icon} className="size-14" />
              <Text field={title} tag="h2" className="text-lg leading-snug font-semibold" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default withDatasourceCheck()<FeatureGridProps>(FeatureGrid);
