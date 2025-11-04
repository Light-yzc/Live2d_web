import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
import { defineConfig, UserConfig, ConfigEnv } from 'vite';
import path from 'path';
import fs from 'fs';
const modelsPath = path.resolve(__dirname, 'Resources')
const modelDirectories = fs.readdirSync(modelsPath).filter(file => {
  return fs.statSync(path.join(modelsPath, file)).isDirectory();
});
console.log('Found models:', modelDirectories); // 添加一个日志，方便在启动 Vite 时确认结果

export default defineConfig((env: ConfigEnv): UserConfig => {
  let common: UserConfig = {
    server: {
      port: 5000,
    },
    root: './',
    base: '/',
    publicDir: './public',
    resolve: {
      extensions: ['.ts', '.js'],
      alias: {
        '@framework': path.resolve(__dirname, './src/Framework/src'),
      }
    },
    build: {
      target: 'modules',
      assetsDir: 'assets',
      outDir: './dist',
      sourcemap: env.mode == 'development' ? true : false,
    },
    define: {
      '__MODEL_DIRS__': JSON.stringify(modelDirectories)
    }
  };
  return common;
});
