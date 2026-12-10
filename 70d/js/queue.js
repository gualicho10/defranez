// Cola FIFO persistente para subidas sin señal. store: {get():Promise<array>, set(array)}.
export function createQueue(store, sender) {
  let running = null;
  const read = async () => (await store.get()) || [];
  async function drainOnce() {
    let items = await read(); let sent = 0, dropped = 0;
    while (items.length) {
      try { await sender(items[0]); sent++; }
      catch (e) { if (!e?.permanent) break; dropped++; }
      items = items.slice(1);
      await store.set(items);
    }
    return { sent, dropped, left: items.length };
  }
  return {
    async enqueue(item) { await store.set([...(await read()), item]); },
    async size() { return (await read()).length; },
    drain() { return (running ||= drainOnce().finally(() => { running = null; })); },
  };
}
