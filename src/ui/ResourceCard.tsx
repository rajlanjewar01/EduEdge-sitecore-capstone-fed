import { JSX } from 'react';
import { Link as JssLink, Text } from '@sitecore-jss/sitecore-jss-nextjs';
import { LearningResource, getTagNames, getTopicIcon } from 'lib/catalog';
import { buttonStyles } from './Button';
import FavoriteButton from './FavoriteButton';
import Rating from './Rating';
import Tag from './Tag';

type ResourceCardProps = {
  resource: LearningResource;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
};

const ResourceCard = ({
  resource,
  isBookmarked = false,
  onToggleBookmark,
}: ResourceCardProps): JSX.Element => {
  const { title, rating, authorName, ctaLink, isFeatured } = resource.fields;
  const tags = getTagNames(resource);

  return (
    <article className="border-line shadow-card flex h-full flex-col rounded-lg border bg-white p-4">
      <div className="flex items-center gap-3">
        <img src={getTopicIcon(tags)} alt="" width={26} height={26} />
        {rating?.value && <Rating rating={rating.value} />}
        {onToggleBookmark && (
          <div className="ml-auto">
            <FavoriteButton
              title={title.value}
              isFavorite={isBookmarked}
              showCaption={isFeatured?.value && !isBookmarked}
              onToggle={onToggleBookmark}
            />
          </div>
        )}
      </div>

      <Text field={title} tag="h3" className="mt-3 leading-snug font-semibold" />

      <ul className="mt-2.5 mb-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted flex items-center gap-2 text-sm">
          <img src="/images/avatar.svg" alt="" width={26} height={26} />
          <Text field={authorName} />
        </p>
        <JssLink
          field={ctaLink}
          showLinkTextWithChildrenPresent
          className={buttonStyles({ variant: isBookmarked ? 'primary' : 'outline', size: 'sm' })}
        >
          <span className="sr-only">: {title.value}</span>
        </JssLink>
      </div>
    </article>
  );
};

export default ResourceCard;
