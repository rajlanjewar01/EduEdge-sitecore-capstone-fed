import { ComponentBuilderPlugin, ComponentBuilderPluginConfig } from '..';

class PackagesPlugin implements ComponentBuilderPlugin {
  order = 0;

  exec(config: ComponentBuilderPluginConfig) {
    config.packages = [];

    return config;
  }
}

export const packagesPlugin = new PackagesPlugin();
