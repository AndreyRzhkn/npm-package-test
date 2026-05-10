import del from "rollup-plugin-delete"
import { nodeResolve } from "@rollup/plugin-node-resolve"
import typescript from "@rollup/plugin-typescript"

export default {
    input: "src/index.ts",
    output: [
        {
            file: "lib/index.cjs",
            format: "cjs",
        },
        {
            file: "lib/index.esm.js",
            format: "esm",
        }
    ],
    plugins: [
        del({ targets: ["lib/**"] }),
        typescript({ tsconfig: "./tsconfig.json", declaration: true, declarationDir: "lib/types" }),
        nodeResolve({ extensions: [".mjs", ".js", ".json", ".node", ".ts"] })
    ]
}