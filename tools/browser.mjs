// Local Chrome driver for reproducible play-testing and unedited screenshots.
import { createInterface } from 'node:readline';
const tabs = await (await fetch('http://127.0.0.1:9333/json/list')).json();
const socket = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(resolve => socket.addEventListener('open', resolve, { once:true }));
let serial = 0;
const pending = new Map();
socket.addEventListener('message', event => {
 const data = JSON.parse(event.data);
 if (data.id && pending.has(data.id)) { pending.get(data.id)(data); pending.delete(data.id); }
});
for await (const line of createInterface({ input:process.stdin })) {
 try {
  const command = JSON.parse(line);
  const id = ++serial;
  const result = await new Promise(resolve => { pending.set(id, resolve); socket.send(JSON.stringify({ id, method:command.method, params:command.params || {} })); });
  console.log(JSON.stringify(result));
 } catch (error) { console.log(JSON.stringify({ error:String(error) })); }
}
