import { JSX } from 'react';
import Head from 'next/head';
import { Placeholder, LayoutServiceData, Field, HTMLLink } from '@sitecore-jss/sitecore-jss-nextjs';
import { useLabel } from 'hooks/useLabel';
import config from 'temp/config';

const publicUrl = config.publicUrl;

interface LayoutProps {
  layoutData: LayoutServiceData;
  headLinks: HTMLLink[];
}

interface RouteFields {
  [key: string]: unknown;
  pageTitle?: Field;
}

const Layout = ({ layoutData, headLinks }: LayoutProps): JSX.Element => {
  const { route } = layoutData.sitecore;
  const label = useLabel();

  const fields = route?.fields as RouteFields | undefined;

  return (
    <>
      <Head>
        <title>{fields?.pageTitle?.value?.toString() || 'Page'}</title>
        <link rel="icon" type="image/svg+xml" href={`${publicUrl}/favicon.svg`} />
        {headLinks.map((headLink) => (
          <link rel={headLink.rel} key={headLink.href} href={headLink.href} />
        ))}
      </Head>

      {route && (
        <div className="flex min-h-screen flex-col">
          <a
            href="#main-content"
            className="text-brand-600 sr-only rounded bg-white px-4 py-2 font-semibold focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10"
          >
            {label('skip-to-content')}
          </a>
          <Placeholder name="jss-header" rendering={route} />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <Placeholder name="jss-main" rendering={route} />
          </main>
          <Placeholder name="jss-footer" rendering={route} />
        </div>
      )}
    </>
  );
};

export default Layout;
