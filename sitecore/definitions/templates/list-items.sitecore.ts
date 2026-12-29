import { CommonFieldTypes, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

export default function addListItemTemplates(manifest: Manifest): void {
  manifest.addTemplate(
    {
      name: 'NavigationLink',
      fields: [{ name: 'link', type: CommonFieldTypes.GeneralLink }],
    },
    {
      name: 'FeatureItem',
      fields: [
        { name: 'title', type: CommonFieldTypes.SingleLineText },
        { name: 'icon', type: CommonFieldTypes.Image },
      ],
    },
    {
      name: 'ResourceTag',
      fields: [{ name: 'name', type: CommonFieldTypes.SingleLineText }],
    },
    {
      name: 'LearningResource',
      fields: [
        { name: 'id', type: CommonFieldTypes.SingleLineText },
        { name: 'title', type: CommonFieldTypes.SingleLineText },
        { name: 'rating', type: CommonFieldTypes.SingleLineText },
        { name: 'tags', type: CommonFieldTypes.ContentList },
        { name: 'authorName', type: CommonFieldTypes.SingleLineText },
        { name: 'ctaLink', type: CommonFieldTypes.GeneralLink },
        { name: 'isFeatured', type: CommonFieldTypes.Checkbox },
      ],
    },
    {
      name: 'FooterLink',
      fields: [{ name: 'link', type: CommonFieldTypes.GeneralLink }],
    },
    {
      name: 'FooterColumn',
      fields: [
        { name: 'heading', type: CommonFieldTypes.SingleLineText },
        { name: 'links', type: CommonFieldTypes.ContentList },
      ],
    }
  );
}
