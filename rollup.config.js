import commonjs from "@rollup/plugin-commonjs";
import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";
import analyze from 'rollup-plugin-analyzer';
import dts from "rollup-plugin-dts";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import postcss from "rollup-plugin-postcss";

const packageJson = require("./package.json");

export default [
  {
    input: "src/index.ts",
    output: [
      {
        file: packageJson.main,
        format: "cjs",
        sourcemap: true,
      },
      {
        file: packageJson.module,
        format: "esm",
        sourcemap: true,
      },
    ],
    plugins: [
      peerDepsExternal(),
      resolve({
        ignoreGlobal: false,
        include: ['node_modules/**'],
        skip: ['react', 'react-dom'],
      }),
      commonjs(),
      typescript({ 
        tsconfig: "./tsconfig.build.json",
       }),
      postcss({
        extract: true, 
        minimize: true,
      }),
      // The components use hooks and context, so mark this bundle as a client
      // module for React Server Components (e.g. the Next.js App Router).
      // Added as a terser preamble: an output banner would be minified away.
      terser({ format: { preamble: '"use client";' } }),
      analyze({
        summaryOnly: true,
      })
    ],
  },
  {
    // Server-only entry point (react-google-reviews/server): no React, no CSS,
    // and no "use client" directive.
    input: "src/server.ts",
    output: [
      {
        file: "dist/cjs/server.js",
        format: "cjs",
        sourcemap: true,
      },
      {
        file: "dist/esm/server.js",
        format: "esm",
        sourcemap: true,
      },
    ],
    plugins: [
      typescript({
        tsconfig: "./tsconfig.build.json",
        // Declarations are already emitted by the main build above.
        declaration: false,
        declarationDir: undefined,
      }),
      terser(),
    ],
  },
  {
    input: "dist/esm/types/server.d.ts",
    output: [{ file: "dist/server.d.ts", format: "esm" }],
    plugins: [dts.default()],
  },
  {
    input: "dist/esm/types/index.d.ts",
    output: [{ file: "dist/index.d.ts", format: "esm" }],
    plugins: [dts.default()],
    external: [/\.css$/],
  },
  {
    input: "src/css/index.css",
    output: [{ file: "dist/index.css", format: "es" }],
    plugins: [
      postcss({
        extract: true,
        minimize: true,
      }),
    ],
  },
];
