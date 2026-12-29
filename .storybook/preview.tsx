import type { Preview } from '@storybook/nextjs-vite';
import { ComponentFactory, SitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';
import { I18nProvider } from 'next-localization';
import { dictionary, layoutData } from '../src/stories/route-data';
import '@fontsource-variable/public-sans';
import '../src/assets/app.css';

const componentFactory: ComponentFactory = () => null;

const preview: Preview = {
  parameters: {
    nextjs: {
      router: { pathname: '/', asPath: '/', query: {}, locale: 'en', locales: ['en', 'es'] },
    },
  },
  decorators: [
    (Story) => (
      <I18nProvider lngDict={dictionary} locale="en">
        <SitecoreContext componentFactory={componentFactory} layoutData={layoutData}>
          <Story />
        </SitecoreContext>
      </I18nProvider>
    ),
  ],
};

export default preview;
