import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import tsconfigPaths from 'vite-tsconfig-paths'
import {defineConfig} from 'vitest/config'

// https://vite.dev/config/
export default defineConfig(({command}) => ({
    base: command === 'build' ? '/rick-morty-characters/' : '/',
    plugins: [react(), svgr(), tsconfigPaths()],
    test: {
        environment: 'jsdom',
        setupFiles: ['./src/test/setup.ts'],
    },
}))
