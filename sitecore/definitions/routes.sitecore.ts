import path from 'path';
import {
  Manifest,
  RouteDefinition,
  CommonFieldTypes,
  mergeFs,
  MergeFsResult,
} from '@sitecore-jss/sitecore-jss-dev-tools';
import { normalizePlaceholders } from './utils/normalize-fields';

export default function addRoutesToManifest(manifest: Manifest): Promise<void> {
  const appTemplateSection = 'Page Metadata';

  manifest.setDefaultRouteType({
    name: 'App Route',
    displayName: 'App Route',
    fields: [
      {
        name: 'pageTitle',
        displayName: 'Page Title',
        section: appTemplateSection,
        type: CommonFieldTypes.SingleLineText,
      },
    ],
    insertOptions: ['App Route'],
  });

  return mergeFs('./data/routes')
    .then((result) => convertToRoutes(result, manifest.language))
    .then((routeData) => {
      manifest.addRoute(routeData);
    });
}

function convertToRoutes(data: MergeFsResult, language: string): RouteDefinition {
  let routeData;

  const routeFilePattern = new RegExp(`^${language}\\.(yaml|yml|json)$`, 'i');

  const routeFileData = data.files.find((f) => routeFilePattern.test(f.filename));

  if (routeFileData && routeFileData.contents) {
    routeData = routeFileData.contents;

    if (routeData.placeholders) {
      routeData.placeholders = normalizePlaceholders(routeData.placeholders);
    }

    if (!routeData.name) {
      routeData.name = path.basename(path.dirname(routeFileData.path));
      if (routeData.name === 'routes') routeData.name = 'home';
    }
  } else {
    console.warn(
      `Route data file not found: ${data.path}\\${language}.(yaml|yml|json).
The route will not be added to the manifest. Empty folders can cause this warning.`
    );
  }

  if (routeData && data.folders.length > 0) {
    routeData.children = data.folders
      .map((folder) => convertToRoutes(folder, language))
      .filter((route) => route);
  }

  return routeData;
}
