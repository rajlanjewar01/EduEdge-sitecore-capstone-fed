import { Manifest, mergeFs, MergeFsResult } from '@sitecore-jss/sitecore-jss-dev-tools';
import fs from 'fs';

export default function addDictionaryToManifest(
  manifest: Manifest
): Promise<void> | void | undefined {
  const startPath = './data/dictionary';

  if (!fs.existsSync(startPath)) return;

  return mergeFs(startPath)
    .then((result) => mergeDictionaryFiles(result, manifest.language))
    .then((mergedDictionary) => convertToManifestDictionary(mergedDictionary))
    .then((dictionary) => manifest.addDictionary(...dictionary));
}

function convertToManifestDictionary(mergedDictionary: { [key: string]: string }) {
  return Object.keys(mergedDictionary).map((key) => ({
    key,
    value: mergedDictionary[key],
  }));
}

function mergeDictionaryFiles(data: MergeFsResult, language: string) {
  let dictionaryResult = {};

  const dictionaryFilePattern = new RegExp(`^${language}\\.(yaml|yml|json)$`, 'i');
  const dictionaryFileData = data.files.find((f) => dictionaryFilePattern.test(f.filename));

  if (dictionaryFileData && dictionaryFileData.contents) {
    dictionaryResult = dictionaryFileData.contents;
  }

  return dictionaryResult;
}
