import { defaultTools } from './toolsConfig';

// Routes this portal serves, see packages/app/src/App.tsx.
const portalRoutes = [
  '/api-docs',
  '/catalog',
  '/catalog-graph',
  '/docs',
  '/explore',
  '/landing',
  '/pulse-check',
  '/scorecard',
  '/search',
  '/self-service',
  '/showcase',
];

describe('explore tool destinations', () => {
  it('does not point at reserved placeholder domains', () => {
    defaultTools.forEach(tool => {
      expect(tool.url).not.toMatch(/\.example\.(com|org|net)/);
    });
  });

  it('gives every external tool an https destination', () => {
    const external = defaultTools.filter(tool => !tool.isInternal);

    expect(external.length).toBeGreaterThan(0);
    external.forEach(tool => {
      expect(tool.url).toMatch(/^https:\/\//);
    });
  });

  it('points internal tools at a route this portal serves', () => {
    const internal = defaultTools.filter(tool => tool.isInternal);

    expect(internal.length).toBeGreaterThan(0);
    internal.forEach(tool => {
      expect(portalRoutes).toContain(tool.url);
    });
  });
});
