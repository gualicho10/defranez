// Cola FIFO persistente para subidas sin señal. store: {get():Promise<array>, set(array)}.
export function createQueue(store, sender) {
  let running = null;
  const read = async () => (await store.get()) || [];
  async function drainOnce() {
    let items = await read(); let sent = 0;
    while (items.length) {
      try { await sender(items[0]); } catch { break; }
      items = items.slice(1); sent++;
      await store.set(items);
    }
    return { sent, left: items.length };
  }
  return {
    async enqueue(item) { await store.set([...(await read()), item]); },
    async size() { return (await read()).length; },
    drain() { return (running ||= drainOnce().finally(() => { running = null; })); },
  };
}
