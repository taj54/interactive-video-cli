import { defineConfig } from "tsup";
import pkg from "./package.json" with { type: "json" };

const generatedAtIST = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'long',
}).format(new Date());

const bannerComment = [
  "/**",
  ` * ${pkg.description}`,
  ` * ${pkg.name} v${pkg.version}`,
  ` * @author: ${pkg.author?.name || 'Unknown'} <${pkg.author?.email || 'Unknown'}>`,
  ` * @license ${pkg.license}`,
  ` * Generated on ${generatedAtIST}`,
  " */",
].join("\n");

export default defineConfig((options) => ({
  entry: ["src/index.ts"],
  format: ["esm"],
  outExtension() {
    return { js: ".js" };
  },
  dts: false,
  watch: options.watch,
  clean: true,
  banner: {
    js: `#!/usr/bin/env node\n${bannerComment}`,
  },
}));