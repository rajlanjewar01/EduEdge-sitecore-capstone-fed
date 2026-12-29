import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

export default function FeatureGrid(manifest: Manifest): void {
  manifest.addComponent({
    name: 'FeatureGrid',
    templateName: 'FeatureGrid',
    icon: SitecoreIcon.DocumentTag,
    fields: [{ name: 'features', type: CommonFieldTypes.ContentList }],
    params: ['columns', 'theme'],
  });
}
