import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

export default function HeroBanner(manifest: Manifest): void {
  manifest.addComponent({
    name: 'HeroBanner',
    templateName: 'HeroBanner',
    icon: SitecoreIcon.DocumentTag,
    fields: [
      { name: 'heading', type: CommonFieldTypes.SingleLineText },
      { name: 'body', type: CommonFieldTypes.RichText },
      { name: 'primaryCta', type: CommonFieldTypes.GeneralLink },
      { name: 'secondaryCta', type: CommonFieldTypes.GeneralLink },
      { name: 'heroImage', type: CommonFieldTypes.Image },
    ],
  });
}
