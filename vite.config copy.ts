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
    // ← ADICIONE: Plugin para copiar ANTES de tudo
    {
      name: 'copy-electron-files-first',
      buildStart() {
        const fs = require('fs-extra');
        const electronSrc = join(root, 'electron');
        const electronDist = join(root, 'dist-electron');
        
        // Garante que a pasta existe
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
                // Copia .ts, .js e diretórios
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
  if (command === 'serve') {
    return {
      root: srcRoot,
      base: './',
      plugins: plugins(true),
      resolve: {
        alias: {
          '/@': srcRoot,
          '@': srcRoot
        }
      },
      build: {
        outDir: join(root, '/dist-vite'),
        emptyOutDir: true,
        rollupOptions: {
          external: [
            '@prisma/client',
            'prisma',
            '.prisma/client'
          ]
        }
      },
      server: {
        port: process.env.PORT === undefined ? 3000 : +process.env.PORT
      },
      optimizeDeps: {
        exclude: [
          'path',
          'electron',
          '@prisma/client',
          'prisma',
          '.prisma/client'
        ]
      }
    };
  }
  
  return {
    root: srcRoot,
    base: './',
    plugins: plugins(false),
    resolve: {
      alias: {
        '/@': srcRoot,
        '@': srcRoot
      }
    },
    build: {
      outDir: join(root, '/dist-vite'),
      emptyOutDir: true,
      rollupOptions: {
        external: [
          '@prisma/client',
          'prisma',
          '.prisma/client'
        ]
      }
    },
    server: {
      port: process.env.PORT === undefined ? 3000 : +process.env.PORT
    },
    optimizeDeps: {
      exclude: [
        'path',
        'electron',
        '@prisma/client',
        'prisma',
        '.prisma/client'
      ]
    }
  };
};