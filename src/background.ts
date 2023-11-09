import features, { getFeatureStorageValue, type FeatureKey } from "./features";
import OpenOptionsReason from "./options/OpenOptionsReason";

let openOptionsReason: OpenOptionsReason | null = null;

function getFeatureFileName(
  file: string | boolean | undefined,
  extension: string,
  feature: string
): string | null {
  if (typeof file === "string") {
    return file;
  } else if (file === true) {
    return `${feature}/${feature}.${extension}`;
  }
  return null;
}

chrome.action.onClicked.addListener(() => {
  chrome.runtime.openOptionsPage();
});

chrome.runtime.onInstalled.addListener((details) => {
  const newFeatureVersions: number[] = [];

  if (details.reason == "install") {
    openOptionsReason = OpenOptionsReason.install;
    chrome.runtime.openOptionsPage();
  } else if (details.reason == "update") {
    const currentVersion = parseFloat(chrome.runtime.getManifest().version);
    const previousVersion = details.previousVersion
      ? parseFloat(details.previousVersion)
      : -1;

    if (
      newFeatureVersions.some((v) => currentVersion >= v && previousVersion < v)
    ) {
      openOptionsReason = OpenOptionsReason.update;
      chrome.runtime.openOptionsPage();
    }
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  sendResponse(openOptionsReason);
  openOptionsReason = null;
});

chrome.webNavigation.onCommitted.addListener(
  async function (navigation) {
    const currentTab = {
      frameIds: [navigation.frameId],
      tabId: navigation.tabId,
    };

    const storageValues = await chrome.storage.local.get(Object.keys(features));

    let cssFiles = [];
    let jsFilesIsolated = [];
    let jsFilesMain = [];
    for (const feature of Object.keys(features) as FeatureKey[]) {
      if (getFeatureStorageValue<unknown>(feature, storageValues).isEnabled) {
        cssFiles.push(
          getFeatureFileName(features[feature].cssFile, "css", feature)
        );
        jsFilesMain.push(
          getFeatureFileName(features[feature].jsFileMain, "js", feature)
        );
        jsFilesIsolated.push(
          getFeatureFileName(features[feature].jsFileIsolated, "js", feature)
        );
      }
    }

    jsFilesIsolated = jsFilesIsolated.filter((f) => f !== null) as string[];
    if (jsFilesIsolated.length > 0) {
      chrome.scripting.executeScript({
        files: jsFilesIsolated,
        target: currentTab,
        world: "ISOLATED",
      });
    }

    jsFilesMain = jsFilesMain.filter((f) => f !== null) as string[];
    if (jsFilesMain.length > 0) {
      chrome.scripting.executeScript({
        files: jsFilesMain,
        target: currentTab,
        world: "MAIN",
      });
    }

    cssFiles = cssFiles.filter((f) => f !== null) as string[];
    if (cssFiles.length > 0) {
      chrome.scripting.insertCSS({ files: cssFiles, target: currentTab });
    }
  },
  { url: [{ hostSuffix: "atlassian.net" }] }
);
