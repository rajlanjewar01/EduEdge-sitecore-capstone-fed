import { JSX, useState } from 'react';
import { useRouter } from 'next/router';
import { Field, Text, withDatasourceCheck } from '@sitecore-jss/sitecore-jss-nextjs';
import { useBookmarks } from 'hooks/useBookmarks';
import { useLabel } from 'hooks/useLabel';
import { ALL_CATEGORIES, LearningResource, filterResources } from 'lib/catalog';
import { ComponentProps } from 'lib/component-props';
import { getListItems, isParamEnabled } from 'lib/sitecore-fields';
import CategoryFilter from 'ui/CategoryFilter';
import Container from 'ui/Container';
import ResourceCard from 'ui/ResourceCard';
import SearchInput from 'ui/SearchInput';

type InteractiveResourceCatalogProps = ComponentProps & {
  fields: {
    sectionTitle: Field<string>;
    searchPlaceholderText: Field<string>;
    resources: LearningResource[];
  };
};

const InteractiveResourceCatalog = ({
  fields,
  params,
}: InteractiveResourceCatalogProps): JSX.Element => {
  const router = useRouter();
  const label = useLabel();
  const { bookmarks, toggleBookmark } = useBookmarks();

  const urlQuery = typeof router.query.q === 'string' ? router.query.q : '';
  const [appliedUrlQuery, setAppliedUrlQuery] = useState(urlQuery);
  const [query, setQuery] = useState(urlQuery);
  const [category, setCategory] = useState(params?.defaultCategory || ALL_CATEGORIES);

  if (urlQuery !== appliedUrlQuery) {
    setAppliedUrlQuery(urlQuery);
    setQuery(urlQuery);
    setCategory(ALL_CATEGORIES);
  }

  const canFilter = isParamEnabled(params?.enableFiltering);
  const canBookmark = isParamEnabled(params?.enableBookmarking);

  const resources = getListItems(fields.resources);
  const visibleResources = canFilter ? filterResources(resources, query, category) : resources;
  const count = visibleResources.length;

  return (
    <section id="catalog" className="scroll-mt-4">
      <Container className="pb-14 lg:pb-20">
        <div className="border-line shadow-card rounded-lg border bg-white p-4 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <Text
              field={fields.sectionTitle}
              tag="h2"
              className="text-xl font-bold tracking-tight sm:text-2xl"
            />
            <p role="status" className="text-muted text-sm">
              {label(count === 1 ? 'catalog-results-one' : 'catalog-results-other', { count })}
            </p>
          </div>

          {canFilter && (
            <div className="mt-4 space-y-2">
              <SearchInput
                label={fields.searchPlaceholderText?.value}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <CategoryFilter selected={category} onSelect={setCategory} />
            </div>
          )}

          {count > 0 ? (
            <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibleResources.map((resource) => {
                const id = resource.fields.id.value;

                return (
                  <li key={id}>
                    <ResourceCard
                      resource={resource}
                      isBookmarked={canBookmark && bookmarks.includes(id)}
                      onToggleBookmark={canBookmark ? () => toggleBookmark(id) : undefined}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-muted py-16 text-center">{label('catalog-empty')}</p>
          )}
        </div>
      </Container>
    </section>
  );
};

export default withDatasourceCheck()<InteractiveResourceCatalogProps>(InteractiveResourceCatalog);
