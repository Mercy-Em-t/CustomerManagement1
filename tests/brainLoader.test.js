const BrainLoader = require('../src/brain/brainLoader');

describe('BrainLoader', () => {
  let loader;

  beforeEach(() => {
    loader = new BrainLoader();
  });

  test('should load a valid brain config', async () => {
    const brain = await loader.loadBrain('demo_store');
    expect(brain).toBeDefined();
    expect(brain.identity.role).toBeDefined();
  });

  test('should cache brain after first load', async () => {
    const brain1 = await loader.loadBrain('demo_store');
    const brain2 = await loader.loadBrain('demo_store');
    expect(brain1).toBe(brain2);
  });

  test('should throw error for non-existent brain', async () => {
    await expect(loader.loadBrain('nonexistent_brain')).rejects.toThrow();
  });

  test('should validate brain schema', () => {
    const invalidBrain = { identity: { role: 'test' } };
    expect(() => loader.validateBrain(invalidBrain)).toThrow(Error);
  });

  test('should clear cache', async () => {
    await loader.loadBrain('demo_store');
    loader.clearCache('demo_store');
    const brain = await loader.loadBrain('demo_store');
    expect(brain).toBeDefined();
    expect(brain.identity.role).toBeDefined();
  });
});
