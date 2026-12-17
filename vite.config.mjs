import { loadEnv } from "vite";
import ts from "typescript";
export default {
  root: "client",
  envDir: process.cwd(),
  resolve: { preserveSymlinks: true },
  esbuild: false,
  build: { minify: false, target: "esnext" },
  plugins: [
    {
      name: "ts",
      enforce: "pre",
      transform(code, id) {
        // Use only explicitly named Firebase public settings in the in-process TS build.
        if (id.endsWith("/firebase.ts")) {
          const env = loadEnv("production", process.cwd(), "VITE_FIREBASE_");
          code = code.replace(
            /import\.meta\.env\.(VITE_FIREBASE_[A-Z_]+)/g,
            (_, name) => JSON.stringify(env[name] || ""),
          );
        }
        if (id.includes("/node_modules/") && code.includes("process.env"))
          return code.replaceAll(
            "process.env.NODE_ENV",
            JSON.stringify("production"),
          ).replaceAll("process.env","({})");
        if (/\.tsx?$/.test(id))
          return ts.transpileModule(code, {
            fileName: id,
            compilerOptions: { target: 99, module: 99, jsx: 4 },
          }).outputText;
      },
    },
  ],
};


