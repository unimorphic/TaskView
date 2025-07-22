import { defineWxtModule } from "wxt/modules";
import { globSync } from "glob";
import path from "path";

export default defineWxtModule({
  setup(wxt) {
    wxt.hook("entrypoints:found", (wxt, entrypointInfos) => {
      const cssPaths = globSync("./src/entrypoints/*/*.css");

      entrypointInfos.push(
        ...cssPaths.map((filePath) => ({
          inputPath: filePath,
          name: path.basename(filePath, ".css") + "_styles",
          type: "unlisted-style" as const,
        }))
      );
    });
  },
});
