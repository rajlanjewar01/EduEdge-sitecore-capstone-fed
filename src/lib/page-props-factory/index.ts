import { GetServerSidePropsContext, GetStaticPropsContext } from 'next';
import { debug } from '@sitecore-jss/sitecore-jss-nextjs';
import { SitecorePageProps } from 'lib/page-props';
import * as plugins from 'temp/page-props-factory-plugins';

export const isServerSidePropsContext = function (
  context: GetServerSidePropsContext | GetStaticPropsContext
): context is GetServerSidePropsContext {
  return (<GetServerSidePropsContext>context).req !== undefined;
};

export interface Plugin {
  order: number;
  exec(
    props: SitecorePageProps,
    context: GetServerSidePropsContext | GetStaticPropsContext
  ): Promise<SitecorePageProps>;
}

export class SitecorePagePropsFactory {
  public async create(
    context: GetServerSidePropsContext | GetStaticPropsContext
  ): Promise<SitecorePageProps> {
    const startTimestamp = Date.now();
    debug.common('page-props-factory start');

    const extendedProps = await (Object.values(plugins) as Plugin[])
      .sort((p1, p2) => p1.order - p2.order)
      .reduce(async (result, plugin) => {
        const props = await result;
        const newProps = await plugin.exec(props, context);
        return newProps;
      }, Promise.resolve({} as SitecorePageProps));

    debug.common('page-props-factory end in %dms', Date.now() - startTimestamp);

    return extendedProps;
  }
}

export const sitecorePagePropsFactory = new SitecorePagePropsFactory();
