const fontLoader = () => ({
  className: "font-stub",
  variable: "--font-stub",
  style: { fontFamily: "stub" },
});

module.exports = new Proxy(
  {},
  {
    get: (_t, k) => (k === "__esModule" ? true : fontLoader),
  },
);
