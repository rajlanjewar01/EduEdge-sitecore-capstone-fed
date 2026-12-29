const plugins = require('scripts/temp/generate-component-builder-plugins');
import { PackageDefinition, ComponentFile } from '@sitecore-jss/sitecore-jss-dev-tools';

export interface ComponentBuilderPluginConfig {
  watch?: boolean;
  packages: PackageDefinition[];
  components: ComponentFile[];
}

export interface ComponentBuilderPlugin {
  order: number;
  exec(config: ComponentBuilderPluginConfig): ComponentBuilderPluginConfig;
}

const defaultConfig: ComponentBuilderPluginConfig = {
  watch: process.argv.some((arg) => arg === '--watch'),
  packages: [],
  components: [],
};

(Object.values(plugins) as ComponentBuilderPlugin[])
  .sort((p1, p2) => p1.order - p2.order)
  .reduce((config, plugin) => plugin.exec(config), defaultConfig);
