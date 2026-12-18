const proxy = new Proxy(
  {},
  { get: (_t, k) => (typeof k === "string" ? k : undefined) },
) as Record<string, string>;

export default proxy;
