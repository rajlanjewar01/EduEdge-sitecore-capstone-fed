import { JssConfig } from 'lib/config';
import { ConfigPlugin } from '..';

class ComputedPlugin implements ConfigPlugin {
  order = 10;

  async exec(config: JssConfig) {
    return Object.assign({}, config, {
      graphQLEndpoint:
        config.graphQLEndpoint || `${config.sitecoreApiHost}${config.graphQLEndpointPath}`,
    });
  }
}

export const computedPlugin = new ComputedPlugin();
