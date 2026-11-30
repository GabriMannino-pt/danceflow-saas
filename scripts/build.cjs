const { spawnSync } = require('child_process');

process.env.RAYON_NUM_THREADS = '1';
process.env.ROLLDOWN_WORKER_THREADS = '1';
process.env.ROLLDOWN_MAX_BLOCKING_THREADS = '1';
process.env.TOKIO_WORKER_THREADS = '1';

console.log('[build.cjs] Starting tsc -b...');
const tsc = spawnSync(process.execPath, ['./node_modules/typescript/bin/tsc', '-b'], {
  stdio: 'inherit',
});
console.log('[build.cjs] tsc -b exit status:', tsc.status);
if (tsc.status !== 0) {
  process.exit(tsc.status || 1);
}

console.log('[build.cjs] Starting vite build...');
const vite = spawnSync(process.execPath, ['./node_modules/vite/bin/vite.js', 'build'], {
  stdio: 'inherit',
  env: process.env,
});
console.log('[build.cjs] vite build exit status:', vite.status);

process.exit(vite.status || 0);
