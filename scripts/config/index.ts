const plugins = require('scripts/temp/config-plugins');
import { JssConfig } from 'lib/config';

export interface ConfigPlugin {
  order: number;
  exec(config: JssConfig): Promise<JssConfig>;
}

export class JssConfigFactory {
  public async create(defaultConfig: JssConfig = {}): Promise<JssConfig> {
    return (Object.values(plugins) as ConfigPlugin[])
      .sort((p1, p2) => p1.order - p2.order)
      .reduce(
        (promise, plugin) => promise.then((config) => plugin.exec(config)),
        Promise.resolve(defaultConfig)
      );
  }
}

export const jssConfigFactory = new JssConfigFactory();
