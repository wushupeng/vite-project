import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import vue from '@vitejs/plugin-vue'
import path from "path";
const srcPath = path.resolve(__dirname, "src");
console.log('------------------------');
console.log(srcPath);
console.log('------------------------');
// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), AutoImport({
    resolvers: [ElementPlusResolver()],
  }),
  Components({
    resolvers: [ElementPlusResolver()],
  })],

  resolve: {
    extensions: ['.js', '.json', '.vue'],
    alias: [{
      find: "@", replacement: srcPath
    }],
  }
})
