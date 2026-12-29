import { JssConfig } from 'lib/config';
import { ConfigPlugin } from '..';
import { getPublicUrl } from '@sitecore-jss/sitecore-jss-nextjs/utils';

class FallbackPlugin implements ConfigPlugin {
  order = 100;

  async exec(config: JssConfig) {
    return Object.assign({}, config, {
      defaultLanguage: config.defaultLanguage || 'en',
      layoutServiceConfigurationName: config.layoutServiceConfigurationName || 'default',
      publicUrl: config.publicUrl || getPublicUrl(),
    });
  }
}

export const fallbackPlugin = new FallbackPlugin();
