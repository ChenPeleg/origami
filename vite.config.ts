import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    // relative asset URLs: the build works under any base path (TC-4)
    base: './',
    plugins: [react(), tailwindcss()],
    server: {
        port: 3000,
    },
});
