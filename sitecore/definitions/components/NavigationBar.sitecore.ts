import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

export default function NavigationBar(manifest: Manifest): void {
  manifest.addComponent({
    name: 'NavigationBar',
    templateName: 'NavigationBar',
    icon: SitecoreIcon.DocumentTag,
    fields: [
      { name: 'logoText', type: CommonFieldTypes.SingleLineText },
      { name: 'logoImage', type: CommonFieldTypes.Image },
      { name: 'navLinks', type: CommonFieldTypes.ContentList },
      { name: 'allowLanguageSwitching', type: CommonFieldTypes.Checkbox },
      { name: 'searchPlaceholder', type: CommonFieldTypes.SingleLineText },
    ],
  });
}
