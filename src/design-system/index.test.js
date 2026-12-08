import * as designSystem from '.';

const docs = Object.values(import.meta.glob('./components/*/*.docs.jsx', { eager: true })).map(
  (module) => module.default
);

describe('design system', () => {
  it('documents every exported component', () => {
    const documented = docs.map((doc) => doc.name).sort();
    expect(documented).toEqual(Object.keys(designSystem).sort());
  });

  it.each(docs.map((doc) => [doc.name, doc]))('%s docs are complete', (_name, doc) => {
    expect(doc.summary).toBeTruthy();
    expect(doc.summary).not.toMatch(/TODO/);
    expect(doc.rules.length).toBeGreaterThan(0);
    expect(doc.examples.length).toBeGreaterThan(0);
    for (const example of doc.examples) expect(typeof example.Demo).toBe('function');
  });
});
