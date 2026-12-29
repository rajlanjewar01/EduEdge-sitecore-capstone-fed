import {
  ComponentParams,
  ComponentRendering,
  LayoutServiceData,
  ComponentPropsService,
  ComponentPropsCollection,
  ComponentPropsError,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { GetServerSidePropsContext, GetStaticPropsContext } from 'next';
import { isServerSidePropsContext } from 'lib/page-props-factory';
import { moduleFactory } from 'temp/componentBuilder';

export type ComponentProps = {
  rendering: ComponentRendering;
  params: ComponentParams;
};

export async function fetchComponentProps(
  layoutData: LayoutServiceData,
  context: GetServerSidePropsContext | GetStaticPropsContext
): Promise<ComponentPropsCollection> {
  const service = new ComponentPropsService();

  const componentProps = isServerSidePropsContext(context)
    ? await service.fetchServerSideComponentProps({ layoutData, context, moduleFactory })
    : await service.fetchStaticComponentProps({ layoutData, context, moduleFactory });

  const errors = Object.keys(componentProps)
    .map((id) => {
      const c = componentProps[id] as ComponentPropsError;
      return c?.error
        ? `\nUnable to get component props for ${c.componentName} (${id}): ${c.error}`
        : '';
    })
    .join('');

  if (errors.length) {
    throw new Error(errors);
  }

  return componentProps;
}
