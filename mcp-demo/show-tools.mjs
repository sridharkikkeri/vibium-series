// Prints the Vibium tools Claude calls, then Claude's answer.
import readline from 'node:readline';
for await (const line of readline.createInterface({ input: process.stdin })) {
  let e; try { e = JSON.parse(line); } catch { continue; }
  for (const c of e.message?.content ?? []) {
    if (e.type === 'assistant' && c.type === 'tool_use' && c.name.startsWith('mcp__vibium__')) {
      const [first] = Object.values(c.input ?? {});
      console.log(`> ${c.name.replace('mcp__vibium__', '')} ${typeof first === 'string' ? first.slice(0, 50) : ''}`);
    }
  }
  if (e.type === 'result') { console.log(`\n${e.result}`); process.exitCode = e.is_error ? 1 : 0; }
}
