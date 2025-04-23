// vite.config.ts
import { defineConfig } from "file:///Users/vincentgrassi/WebstormProjects/team-a/.yarn/__virtual__/vite-virtual-631674d411/3/.yarn/berry/cache/vite-npm-6.2.3-3b400d2412-10c0.zip/node_modules/vite/dist/node/index.js";
import react from "file:///Users/vincentgrassi/WebstormProjects/team-a/.yarn/__virtual__/@vitejs-plugin-react-swc-virtual-3e8bccf326/3/.yarn/berry/cache/@vitejs-plugin-react-swc-npm-3.8.1-68d4bcd3e1-10c0.zip/node_modules/@vitejs/plugin-react-swc/index.mjs";
import eslint from "file:///Users/vincentgrassi/WebstormProjects/team-a/.yarn/__virtual__/vite-plugin-eslint-virtual-1f4e08d8c3/3/.yarn/berry/cache/vite-plugin-eslint-npm-1.8.1-844ad445f5-10c0.zip/node_modules/vite-plugin-eslint/dist/index.mjs";
import tailwindcss from "file:///Users/vincentgrassi/WebstormProjects/team-a/.yarn/__virtual__/@tailwindcss-vite-virtual-3619a7e21f/3/.yarn/berry/cache/@tailwindcss-vite-npm-4.0.17-074c9bb3f2-10c0.zip/node_modules/@tailwindcss/vite/dist/index.mjs";
import * as process from "process";
var vite_config_default = defineConfig({
  resolve: {
    preserveSymlinks: true
  },
  server: {
    host: "localhost",
    port: parseInt(process.env.FRONTEND_PORT),
    proxy: {
      "/api": process.env.BACKEND_URL
    },
    watch: {
      usePolling: true
    }
  },
  build: {
    outDir: "build"
  },
  cacheDir: ".vite",
  plugins: [
    tailwindcss(),
    react(),
    eslint({
      exclude: ["**/node_modules/**", "**/.*/**", "**/.vite/**"],
      failOnWarning: false,
      failOnError: false
    })
  ]
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlUm9vdCI6ICIvVXNlcnMvdmluY2VudGdyYXNzaS9XZWJzdG9ybVByb2plY3RzL3RlYW0tYS9hcHBzL2Zyb250ZW5kLyIsCiAgInNvdXJjZXNDb250ZW50IjogWyJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiL1VzZXJzL3ZpbmNlbnRncmFzc2kvV2Vic3Rvcm1Qcm9qZWN0cy90ZWFtLWEvYXBwcy9mcm9udGVuZFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL1VzZXJzL3ZpbmNlbnRncmFzc2kvV2Vic3Rvcm1Qcm9qZWN0cy90ZWFtLWEvYXBwcy9mcm9udGVuZC92aXRlLmNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMvdmluY2VudGdyYXNzaS9XZWJzdG9ybVByb2plY3RzL3RlYW0tYS9hcHBzL2Zyb250ZW5kL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSc7XG5pbXBvcnQgcmVhY3QgZnJvbSAnQHZpdGVqcy9wbHVnaW4tcmVhY3Qtc3djJztcbmltcG9ydCBlc2xpbnQgZnJvbSAndml0ZS1wbHVnaW4tZXNsaW50JztcbmltcG9ydCB0YWlsd2luZGNzcyBmcm9tICdAdGFpbHdpbmRjc3Mvdml0ZSc7XG5pbXBvcnQgKiBhcyBwcm9jZXNzIGZyb20gJ3Byb2Nlc3MnO1xuXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgICByZXNvbHZlOiB7XG4gICAgICAgIHByZXNlcnZlU3ltbGlua3M6IHRydWUsXG4gICAgfSxcbiAgICBzZXJ2ZXI6IHtcbiAgICAgICAgaG9zdDogJ2xvY2FsaG9zdCcsXG4gICAgICAgIHBvcnQ6IHBhcnNlSW50KHByb2Nlc3MuZW52LkZST05URU5EX1BPUlQpLFxuICAgICAgICBwcm94eToge1xuICAgICAgICAgICAgJy9hcGknOiBwcm9jZXNzLmVudi5CQUNLRU5EX1VSTFxuICAgICAgICB9LFxuICAgICAgICB3YXRjaDoge1xuICAgICAgICAgICAgdXNlUG9sbGluZzogdHJ1ZSxcbiAgICAgICAgfSxcbiAgICB9LFxuICAgIGJ1aWxkOiB7XG4gICAgICAgIG91dERpcjogJ2J1aWxkJyxcbiAgICB9LFxuICAgIGNhY2hlRGlyOiAnLnZpdGUnLFxuICAgIHBsdWdpbnM6IFtcbiAgICAgICAgdGFpbHdpbmRjc3MoKSxcbiAgICAgICAgcmVhY3QoKSxcbiAgICAgICAgZXNsaW50KHtcbiAgICAgICAgICAgIGV4Y2x1ZGU6IFsnKiovbm9kZV9tb2R1bGVzLyoqJywgJyoqLy4qLyoqJywgJyoqLy52aXRlLyoqJ10sXG4gICAgICAgICAgICBmYWlsT25XYXJuaW5nOiBmYWxzZSxcbiAgICAgICAgICAgIGZhaWxPbkVycm9yOiBmYWxzZSxcbiAgICAgICAgfSksXG4gICAgXSxcbn0pO1xuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFnVyxTQUFTLG9CQUFvQjtBQUM3WCxPQUFPLFdBQVc7QUFDbEIsT0FBTyxZQUFZO0FBQ25CLE9BQU8saUJBQWlCO0FBQ3hCLFlBQVksYUFBYTtBQUd6QixJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUN4QixTQUFTO0FBQUEsSUFDTCxrQkFBa0I7QUFBQSxFQUN0QjtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ0osTUFBTTtBQUFBLElBQ04sTUFBTSxTQUFpQixZQUFJLGFBQWE7QUFBQSxJQUN4QyxPQUFPO0FBQUEsTUFDSCxRQUFnQixZQUFJO0FBQUEsSUFDeEI7QUFBQSxJQUNBLE9BQU87QUFBQSxNQUNILFlBQVk7QUFBQSxJQUNoQjtBQUFBLEVBQ0o7QUFBQSxFQUNBLE9BQU87QUFBQSxJQUNILFFBQVE7QUFBQSxFQUNaO0FBQUEsRUFDQSxVQUFVO0FBQUEsRUFDVixTQUFTO0FBQUEsSUFDTCxZQUFZO0FBQUEsSUFDWixNQUFNO0FBQUEsSUFDTixPQUFPO0FBQUEsTUFDSCxTQUFTLENBQUMsc0JBQXNCLFlBQVksYUFBYTtBQUFBLE1BQ3pELGVBQWU7QUFBQSxNQUNmLGFBQWE7QUFBQSxJQUNqQixDQUFDO0FBQUEsRUFDTDtBQUNKLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
