import { defineConfig } from "wxt";
import fs from "fs";

export default defineConfig({
  hooks: {
    "build:before": () => {
      if (fs.existsSync("dist")) {
        fs.rmSync("dist", { recursive: true });
      }
    },
  },
  manifest: {
    action: {
      default_icon: {
        "16": "/logos/logo16.png",
        "32": "/logos/logo32.png",
        "48": "/logos/logo48.png",
        "128": "/logos/logo128.png",
      },
    },
    browser_specific_settings: {
      gecko: {
        data_collection_permissions: {
          required: ["none"],
        },
        id: "{73f4bfcd-9009-4c9b-a64a-6b83ade48db6}",
        strict_min_version: "142.0",
      },
    },
    description:
      "Improves Jira Cloud (*.atlassian.net) views to make issue management easier",
    homepage_url: "https://github.com/unimorphic/TaskView",
    host_permissions: ["https://*.atlassian.net/"],
    icons: {
      "16": "/logos/logo16.png",
      "32": "/logos/logo32.png",
      "48": "/logos/logo48.png",
      "128": "/logos/logo128.png",
    },
    name: "Task View",
    permissions: ["scripting", "storage", "webNavigation"],
    version: "1.8",
  },
  modules: ["@wxt-dev/module-svelte"],
  outDir: "dist",
  publicDir: "static",
  srcDir: "src",
  webExt: {
    disabled: true,
  },
});
