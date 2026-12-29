import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

export default function NewsletterSignup(manifest: Manifest): void {
  manifest.addComponent({
    name: 'NewsletterSignup',
    templateName: 'NewsletterSignup',
    icon: SitecoreIcon.DocumentTag,
    fields: [
      { name: 'heading', type: CommonFieldTypes.SingleLineText },
      { name: 'subheading', type: CommonFieldTypes.SingleLineText },
      { name: 'inputPlaceholder', type: CommonFieldTypes.SingleLineText },
      { name: 'buttonText', type: CommonFieldTypes.SingleLineText },
      { name: 'disclaimerText', type: CommonFieldTypes.RichText },
    ],
  });
}
