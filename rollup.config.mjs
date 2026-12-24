import commonjs from '@rollup/plugin-commonjs'
import typescript from '@rollup/plugin-typescript'
import external from 'rollup-plugin-peer-deps-external'
import resolve from '@rollup/plugin-node-resolve'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('package.json', import.meta.url)))

export default {
  input: 'src/index.ts',
  output: [
    {
      format: 'es',
      file: pkg.module,
      exports: 'named',
      sourcemap: true,
    },
    {
      format: 'cjs',
      file: pkg.main,
      exports: 'named',
      sourcemap: true,
    },
  ],
  plugins: [
    external(),
    resolve({
      dedupe: ['vue'],
      extensions: ['.ts', '.json'],
    }),
    typescript({
      exclude: ['**/__tests__/**'],
      tsconfig: './tsconfig.json',
    }),
    commonjs({
      include: ['node_modules/**'],
    }),
  ],
}
