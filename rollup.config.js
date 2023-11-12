import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";
import { exec } from "child_process";
import { readdirSync } from "fs";
import { parse } from "path";
import copy from "rollup-plugin-copy";
import del from "rollup-plugin-delete";
import scss from "rollup-plugin-scss";
import svelte from "rollup-plugin-svelte";
import svelteConfig from "./svelte.config.js";

function getInputOutputFile(inputInfo) {
  return (
    outputDir + "/" + inputInfo.outputDir + parse(inputInfo.input).name + ".js"
  );
}

function switchScssExtentionWithTs(inputInfo) {
  return (
    inputInfo.input.substring(0, inputInfo.input.length - ".scss".length) +
    ".ts"
  );
}

export function readAllFiles(folder, filter) {
  let files = [];
  const children = readdirSync(folder, { withFileTypes: true });
  for (const child of children) {
    const childName = folder + "/" + child.name;
    if (child.isDirectory()) {
      files = files.concat(readAllFiles(childName, filter));
    } else if (!filter || filter(childName)) {
      files.push(childName);
    }
  }

  return files;
}

const outputDir = "dist";

const inputs = [
  { input: "src/background.ts", outputDir: "" },
  {
    input: "src/condensedView/condensedView.scss",
    outputDir: "condensedView/",
  },
  {
    input: "src/inputImprovements/inputImprovements.scss",
    outputDir: "inputImprovements/",
  },
  {
    input: "src/inputImprovements/inputImprovements.ts",
    outputDir: "inputImprovements/",
  },
  {
    input: "src/issueDetailsVerticalLayout/issueDetailsVerticalLayout.scss",
    outputDir: "issueDetailsVerticalLayout/",
  },
  {
    input: "src/issueDetailsVerticalLayout/issueDetailsVerticalLayout.ts",
    outputDir: "issueDetailsVerticalLayout/",
  },
  { input: "src/options/options.ts", outputDir: "options/" },
  {
    input: "src/removeIssueSectionHeaders/removeIssueSectionHeaders.scss",
    outputDir: "removeIssueSectionHeaders/",
  },
  {
    input: "src/removeNestedScrollbars/removeNestedScrollbars.scss",
    outputDir: "removeNestedScrollbars/",
  },
];

const staticFiles = ["src/*/*.html", "src/*/images/*", "static/*"];

const firstRunPlugins = [del({ runOnce: true, targets: outputDir + "/*" })];

const lastRunPlugins = [
  {
    name: "smui-theme",
    buildEnd() {
      function onOutput(ex, output, error) {
        if (output) {
          console.log(output);
        }
        if (error) {
          console.log(error);
        }
      }

      exec(
        '"node_modules/.bin/smui-theme" compile dist/smui.css -i src/theme',
        onOutput
      );
      exec(
        '"node_modules/.bin/smui-theme" compile dist/smui-dark.css -i src/theme/dark',
        onOutput
      );
    },
  },
  {
    name: "watch-additional-files",
    buildStart() {
      for (const file of readAllFiles("static")) {
        this.addWatchFile(file);
      }
      for (const file of readAllFiles("src/theme")) {
        this.addWatchFile(file);
      }
      for (const file of readAllFiles("src", (f) => f.endsWith(".html"))) {
        this.addWatchFile(file);
      }
    },
  },
  copy({
    flatten: false,
    targets: staticFiles.map((file) => ({ src: file, dest: outputDir })),
  }),
  del({
    hook: "writeBundle",
    targets: inputs
      .filter(
        (inputInfo) =>
          inputInfo.input.endsWith(".scss") &&
          !inputs.some((i) => i.input === switchScssExtentionWithTs(inputInfo))
      )
      .map((inputInfo) => getInputOutputFile(inputInfo)),
  }),
];

export default inputs.map((inputInfo, index) => {
  let plugins = [
    scss({
      fileName: parse(inputInfo.input).name + ".css",
      outputStyle: "compressed",
    }),
    svelte({ preprocess: svelteConfig.preprocess }),
    nodeResolve({ browser: true }),
    terser(),
    typescript(),
  ];
  if (index === 0) {
    plugins = firstRunPlugins.concat(plugins);
  }
  if (index === inputs.length - 1) {
    plugins = plugins.concat(lastRunPlugins);
  }

  return {
    input: inputInfo.input,
    output: {
      file: getInputOutputFile(inputInfo),
      format: "iife",
    },
    plugins: plugins,
  };
});
