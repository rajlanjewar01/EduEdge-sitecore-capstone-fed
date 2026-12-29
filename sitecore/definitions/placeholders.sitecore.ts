import { Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

export default function addPlaceholdersToManifest(manifest: Manifest): void {
  manifest.addPlaceholder(
    { name: 'jss-header', displayName: 'Header' },
    { name: 'jss-main', displayName: 'Main' },
    { name: 'jss-footer', displayName: 'Footer' }
  );
}
