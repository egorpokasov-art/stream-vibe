import {defineConfig, pluginSprite, pluginSsg} from "minista"
import path from 'path'

export default defineConfig({
  plugins: [pluginSsg(), pluginSprite()],
  build: {
    assetsInlineLimit: 0,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src/'),
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/helpers" as *;`
      }
    }
  }
})
