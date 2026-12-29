import { ComponentBuilderPlugin, ComponentBuilderPluginConfig } from '..';

class ComponentsPlugin implements ComponentBuilderPlugin {
  order = 0;

  exec(config: ComponentBuilderPluginConfig) {
    config.components = [];

    return config;
  }
}

export const componentsPlugin = new ComponentsPlugin();
