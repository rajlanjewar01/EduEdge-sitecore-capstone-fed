import { ParsedUrlQuery } from 'querystring';
import * as plugins from 'temp/extract-path-plugins';

export interface Plugin {
  exec(path: string): string;
}

export class PathExtractor {
  public extract(params: ParsedUrlQuery | undefined): string {
    if (params === undefined) {
      return '/';
    }
    let path = Array.isArray(params.path) ? params.path.join('/') : params.path ?? '/';

    if (!path.startsWith('/')) {
      path = '/' + path;
    }

    const extractedPath = (Object.values(plugins) as Plugin[]).reduce(
      (resultPath, plugin) => plugin.exec(resultPath),
      path
    );

    return extractedPath;
  }
}

export const pathExtractor = new PathExtractor();
