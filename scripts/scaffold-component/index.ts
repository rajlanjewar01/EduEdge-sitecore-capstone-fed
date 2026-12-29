import { ModuleType, generatePlugins } from '@sitecore-jss/sitecore-jss-dev-tools';
import generateComponentSrc from 'scripts/templates/component-src';
import chalk from 'chalk';

generatePlugins({
  distPath: 'scripts/temp/scaffold-component-plugins.ts',
  rootPath: 'scripts/scaffold-component/plugins',
  moduleType: ModuleType.ESM,
  silent: true,
});

const plugins = require('scripts/temp/scaffold-component-plugins');

export interface ScaffoldComponentPluginConfig {
  [key: string]: unknown;
  componentName: string;
  componentPath: string;
  componentTemplateGenerator: (componentName: string) => string;
  args: string[];
  nextSteps: string[];
}

export interface ScaffoldComponentPlugin {
  order: number;
  exec(config: ScaffoldComponentPluginConfig): ScaffoldComponentPluginConfig;
}

const nameParamFormat = new RegExp(/^((?:[\w\-]+\/)*)([A-Z][\w-]+)$/);
const componentArg = process.argv[2];
const args = process.argv.slice(3);

if (!componentArg) {
  throw 'Component name was not passed. Usage: jss scaffold <ComponentName>';
}

const regExResult = nameParamFormat.exec(componentArg);

if (regExResult === null) {
  throw `Component name should start with an uppercase letter and contain only letters, numbers,
dashes, or underscores. If specifying a path, it must be relative to src/components`;
}

const defaultConfig: ScaffoldComponentPluginConfig = {
  componentPath: regExResult[1],
  componentName: regExResult[2],
  componentTemplateGenerator: generateComponentSrc,
  args: args,
  nextSteps: [],
};

defaultConfig.nextSteps.push(
  chalk.green(`
Scaffolding of ${defaultConfig.componentName} complete.
Next steps:`)
);

const config = (Object.values(plugins) as ScaffoldComponentPlugin[])
  .sort((p1, p2) => p1.order - p2.order)
  .reduce((config, plugin) => plugin.exec(config), defaultConfig);

console.log(config.nextSteps.join('\n'));
