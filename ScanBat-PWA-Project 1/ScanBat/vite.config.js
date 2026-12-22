import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { target: ['es2018','safari14','chrome87'] } });
