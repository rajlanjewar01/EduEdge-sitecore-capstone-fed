import { GetServerSidePropsContext, GetStaticPropsContext } from 'next';
import { SitecorePageProps } from 'lib/page-props';
import { fetchComponentProps } from 'lib/component-props';
import { Plugin } from '..';

class ComponentPropsPlugin implements Plugin {
  order = 10;

  async exec(props: SitecorePageProps, context: GetServerSidePropsContext | GetStaticPropsContext) {
    if (!props.layoutData.sitecore.route) return props;

    props.componentProps = await fetchComponentProps(props.layoutData, context);

    return props;
  }
}

export const componentPropsPlugin = new ComponentPropsPlugin();
