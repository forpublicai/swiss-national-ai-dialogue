import { registerHooks } from "node:module";
import { dirname, resolve as pathResolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const CSS_SHIM = pathToFileURL(pathResolve(here, "css-shim.ts")).href;
const FONT_SHIM = pathToFileURL(pathResolve(here, "next-font-shim.cjs")).href;

const CSS_RE = /\.(css|scss|sass)(\?.*)?$/;
const FONT_RE = /^next\/font(\/google|\/local)?$/;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (CSS_RE.test(specifier)) {
      return { url: CSS_SHIM, shortCircuit: true };
    }
    if (FONT_RE.test(specifier)) {
      return { url: FONT_SHIM, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});
