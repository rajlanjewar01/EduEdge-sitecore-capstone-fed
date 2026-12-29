import { JSX } from 'react';
import {
  Field,
  Image as JssImage,
  ImageField,
  Link as JssLink,
  LinkField,
  RichText,
  RichTextField,
  Text,
  withDatasourceCheck,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';
import { buttonStyles } from 'ui/Button';
import Container from 'ui/Container';

type HeroBannerProps = ComponentProps & {
  fields: {
    heading: Field<string>;
    body: RichTextField;
    primaryCta: LinkField;
    secondaryCta: LinkField;
    heroImage: ImageField;
  };
};

const HeroBanner = ({ fields }: HeroBannerProps): JSX.Element => (
  <section className="from-navy-900 via-navy-800 to-navy-700 bg-linear-to-r text-white">
    <Container className="grid items-center gap-10 py-12 md:grid-cols-[3fr_2fr] lg:py-14">
      <div>
        <Text
          field={fields.heading}
          tag="h1"
          className="max-w-xl text-4xl leading-tight font-bold tracking-tight text-balance lg:text-5xl lg:leading-[1.15]"
        />
        <RichText field={fields.body} className="mt-4 text-lg text-slate-100" />
        <div className="mt-7 flex flex-wrap gap-4">
          <JssLink field={fields.primaryCta} className={buttonStyles()} />
          <JssLink field={fields.secondaryCta} className={buttonStyles({ variant: 'inverse' })} />
        </div>
      </div>
      <JssImage field={fields.heroImage} className="mx-auto h-auto w-full max-w-sm md:max-w-none" />
    </Container>
  </section>
);

export default withDatasourceCheck()<HeroBannerProps>(HeroBanner);
