import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

export default function GlobalFooter(manifest: Manifest): void {
  manifest.addComponent({
    name: 'GlobalFooter',
    templateName: 'GlobalFooter',
    icon: SitecoreIcon.DocumentTag,
    fields: [{ name: 'columns', type: CommonFieldTypes.ContentList }],
  });
}
