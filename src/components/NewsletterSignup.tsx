import { FormEvent, JSX, useState } from 'react';
import {
  Field,
  RichText,
  RichTextField,
  Text,
  withDatasourceCheck,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { useLabel } from 'hooks/useLabel';
import { ComponentProps } from 'lib/component-props';
import Button from 'ui/Button';
import Container from 'ui/Container';

type NewsletterSignupProps = ComponentProps & {
  fields: {
    heading: Field<string>;
    subheading: Field<string>;
    inputPlaceholder: Field<string>;
    buttonText: Field<string>;
    disclaimerText: RichTextField;
  };
};

const NewsletterSignup = ({ fields }: NewsletterSignupProps): JSX.Element => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const label = useLabel();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: send the address to the newsletter service once one is available.
    // The browser has already validated the email format at this point.
    event.currentTarget.reset();
    setIsSubmitted(true);
  };

  return (
    <section className="border-line bg-surface-alt border-t">
      <Container className="grid gap-6 py-8 md:grid-cols-2 md:gap-8">
        <div>
          <Text
            field={fields.heading}
            tag="h2"
            className="text-xl font-bold tracking-tight sm:text-2xl"
          />
          <Text field={fields.subheading} tag="p" className="mt-2 max-w-md" />
        </div>

        <div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              aria-label={fields.inputPlaceholder?.value}
              placeholder={fields.inputPlaceholder?.value}
              onChange={() => setIsSubmitted(false)}
              className="border-line placeholder:text-muted min-w-0 flex-1 rounded-md border bg-white px-3 py-2.5"
            />
            <Button type="submit">
              <Text field={fields.buttonText} />
            </Button>
          </form>
          <p role="status" className="text-sm font-medium text-green-800 not-empty:mt-2">
            {isSubmitted && label('newsletter-success')}
          </p>
          <RichText
            field={fields.disclaimerText}
            className="text-muted [&_a]:text-brand-600 mt-2 text-sm [&_a]:underline"
          />
        </div>
      </Container>
    </section>
  );
};

export default withDatasourceCheck()<NewsletterSignupProps>(NewsletterSignup);
