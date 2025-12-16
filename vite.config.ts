import react from '@vitejs/plugin-react';
import { UserConfig, ConfigEnv } from 'vite';
import { rmSync } from 'node:fs';
import { join } from 'path';
import electron from 'vite-plugin-electron';
import renderer from 'vite-plugin-electron-renderer';
import pkg from './package.json';

const root = join(__dirname);
const srcRoot = join(__dirname, 'src');
rmSync('dist-electron', { recursive: true, force: true });

const buildElectron = (isDev: boolean) => ({
  sourcemap: isDev,
  minify: !isDev,
  outDir: join(root, 'dist-electron'),
  emptyOutDir: false,
  resolve: {
    alias: {
      '/@': srcRoot,
      '@': srcRoot
    }
  },
  rollupOptions: {
    external: [
      ...Object.keys(pkg.dependencies || {}),
      '@prisma/client',
      'prisma',
      '.prisma/client',
      'electron',
      'electron-store',
      /^node:.*/,
      /^\.\/.*$/,
      /^\.\.\/.*$/
    ],
    output: {
      format: 'cjs' as const,
      entryFileNames: '[name].js',
    }
  },
  commonjsOptions: {
    ignoreDynamicRequires: true
  }
});

function plugins(isDev: boolean) {
  return [
    react(),
    {
      name: 'copy-electron-files-first',
      buildStart() {
        const fs = require('fs-extra');
        const electronSrc = join(root, 'electron');
        const electronDist = join(root, 'dist-electron');
        
        fs.ensureDirSync(electronDist);
        
        const foldersToCopy = [
          'usecases',
          'repositories',
          'dtos',
          'utils',
          'helpers',
          'tests',
          'services',
          'core'
        ];
        
        console.log('\n📦 Copiando arquivos do Electron ANTES do build...');
        
        foldersToCopy.forEach(folder => {
          const src = join(electronSrc, folder);
          const dest = join(electronDist, folder);
          
          if (fs.existsSync(src)) {
            fs.copySync(src, dest, { 
              overwrite: true,
              filter: (srcPath: string) => {
                return srcPath.endsWith('.ts') || 
                       srcPath.endsWith('.js') || 
                       fs.statSync(srcPath).isDirectory();
              }
            });
            console.log(`  ✅ ${folder}/`);
          }
        });
        
        console.log('📦 Cópia concluída!\n');
      }
    },
    electron([
      {
        entry: join(root, 'electron/index.js'),
        onstart(options) {
          options.startup();
        },
        vite: {
          build: buildElectron(isDev)
        }
      },
      {
        entry: join(root, 'electron/preload.ts'),
        onstart(options) {
          options.reload();
        },
        vite: {
          build: buildElectron(isDev)
        }
      },
      {
        entry: join(root, 'electron/ipcHandlers.js'),
        vite: {
          build: {
            ...buildElectron(isDev),
            emptyOutDir: false
          }
        }
      }
    ]),
    renderer()
  ];
}

export default ({ command }: ConfigEnv): UserConfig => {
  const isDev = command === 'serve';
  
  return {
    root: srcRoot,
    base: './',
    plugins: plugins(isDev),
    resolve: {
      alias: {
        '/@': srcRoot,
        '@': srcRoot
      }
    },
    build: {
      outDir: join(root, '/dist-vite'),
      emptyOutDir: true,
      sourcemap: isDev,
      // CRÍTICO: Desabilita code splitting completamente
      rollupOptions: {
        external: [
          '@prisma/client',
          'prisma',
          '.prisma/client'
        ],
        output: {
          // Remove COMPLETAMENTE o manualChunks
          manualChunks: undefined,
          // Força tudo em um único arquivo
          inlineDynamicImports: true
        }
      }
    },
    server: {
      port: process.env.PORT === undefined ? 3000 : +process.env.PORT,
      strictPort: true,
      hmr: {
        overlay: true
      }
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
        '@material-tailwind/react'
      ],
      exclude: [
        'electron',
        '@prisma/client',
        'prisma',
        '.prisma/client'
      ],
      esbuildOptions: {
        target: 'esnext'
      }
    },
    clearScreen: false,
    logLevel: isDev ? 'info' : 'warn'
  };
};