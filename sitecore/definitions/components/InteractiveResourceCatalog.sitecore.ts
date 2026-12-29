import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

export default function InteractiveResourceCatalog(manifest: Manifest): void {
  manifest.addComponent({
    name: 'InteractiveResourceCatalog',
    templateName: 'InteractiveResourceCatalog',
    icon: SitecoreIcon.DocumentTag,
    fields: [
      { name: 'sectionTitle', type: CommonFieldTypes.SingleLineText },
      { name: 'searchPlaceholderText', type: CommonFieldTypes.SingleLineText },
      { name: 'resources', type: CommonFieldTypes.ContentList },
    ],
    params: ['defaultCategory', 'enableFiltering', 'enableBookmarking'],
  });
}
