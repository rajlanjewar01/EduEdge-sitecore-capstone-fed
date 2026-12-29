import fs from 'fs';
import path from 'path';
import { createDefaultDisconnectedServer } from '@sitecore-jss/sitecore-jss-dev-tools';
import config from '../src/temp/config';

const touchToReloadFilePath = 'src/temp/config.js';

const serverOptions = {
  appRoot: path.join(__dirname, '..'),
  appName: config.sitecoreSiteName,
  requireArg: null,
  watchPaths: ['./data'],
  language: config.defaultLanguage,
  port: Number(process.env.PROXY_PORT) || 3042,
  onManifestUpdated: () => {
    if (fs.existsSync(touchToReloadFilePath)) {
      const currentFileContents = fs.readFileSync(touchToReloadFilePath, 'utf8');
      const newFileContents = `${currentFileContents}\n// reloadnow`;
      fs.writeFileSync(touchToReloadFilePath, newFileContents, 'utf8');

      console.log('Manifest data updated. Reloading the browser.');
    } else {
      console.log('Manifest data updated. Refresh the browser to see latest content!');
    }
  },
};

createDefaultDisconnectedServer(serverOptions);
