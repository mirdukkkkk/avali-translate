import { defineConfig } from "vite";
import { resolve } from "path";
import preact from "@preact/preset-vite";
import alias from "@rollup/plugin-alias";

import browserslist from "browserslist";
import { browserslistToTargets } from "lightningcss";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        alias({
            entries: [
                {
                    find: "@stores",
                    replacement: resolve(import.meta.dirname, "/src/stores")
                },
                {
                    find: "@components",
                    replacement: resolve(import.meta.dirname, "/src/components")
                },
                {
                    find: "@pages",
                    replacement: resolve(import.meta.dirname, "/src/pages")
                },
                {
                    find: "@data",
                    replacement: resolve(import.meta.dirname, "/src/data")
                }
            ]
        }),
        preact({ devToolsEnabled: true })
    ],
    css: {
        transformer: "lightningcss",
        lightningcss: {
            targets: browserslistToTargets(browserslist(">= 0.25%"))
        }
    },
    build: {
        cssMinify: "lightningcss"
    }
});
