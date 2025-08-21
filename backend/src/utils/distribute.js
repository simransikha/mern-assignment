export const distributeEqually = (items, agents) => {
  const N = Math.min(5, agents.length); // distribute among up to 5 agents
  if (N === 0) throw new Error('No agents available for distribution');

  const selectedAgents = agents.slice(0, N); // pick first 5 by createdAt
  const buckets = selectedAgents.map(a => ({ agent: a, items: [] }));

  items.forEach((item, i) => {
    buckets[i % N].items.push(item); // round-robin
  });

  return buckets; // [{agent, items: [...]}, ...]
};
