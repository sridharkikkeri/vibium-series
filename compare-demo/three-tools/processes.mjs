// Shows which programs each tool starts, and how Chrome is asked to listen.
import { execFileSync } from 'node:child_process';
import { tools } from './tools.mjs';
for (const [name, t] of Object.entries(tools)) {
  const s = await t.start(); await t.open(s.page, 'http://localhost:3000');
  const rows = execFileSync('ps', ['-axww', '-o', 'pid=,ppid=,command='], { maxBuffer: 1e8 }).toString().split('\n').map((l) => l.trim().match(/^(\d+)\s+(\d+)\s+(.*)$/)).filter(Boolean);
  console.log(`\n== ${name}`);
  const walk = (pid, depth) => { for (const [, p, pp, cmd] of rows) if (+pp === pid && !cmd.startsWith('ps ') && !cmd.includes('--type=')) {
    const exe = cmd.match(/^(.*?)( -|$)/)[1].split('/').at(-1); const flags = cmd.match(/--(remote-debugging-\w+(=\S+)?|port=\S+|enable-automation|headless\S*)/g)?.join(' ') ?? '';
    console.log('  '.repeat(depth) + exe, flags); walk(+p, depth + 1); } };
  walk(process.pid, 1);
  await s.stop();
}
