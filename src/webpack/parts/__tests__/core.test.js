const path = require('path');

beforeEach(() => {
  jest.resetModules();
  global.packerUserConfig = {};
});

afterEach(() => {
  global.packerUserConfig = null;
});

describe('core webpack part resolve aliases', () => {
  test('defaults Styles and Scripts to src/styles and src/scripts', () => {
    const core = require('../core');

    expect(core.resolve.alias.Styles).toBe(
      path.join(process.cwd(), 'src', 'styles')
    );
    expect(core.resolve.alias.Scripts).toBe(
      path.join(process.cwd(), 'src', 'scripts')
    );
  });

  test('uses theme.src.styles from the user config', () => {
    const stylesDir = path.join(process.cwd(), 'src/different');
    global.packerUserConfig = {'theme.src.styles': stylesDir};

    const core = require('../core');

    expect(core.resolve.alias.Styles).toBe(stylesDir);
  });

  test('follows an overridden theme.src.root', () => {
    const root = path.join(process.cwd(), 'theme');
    global.packerUserConfig = {'theme.src.root': root};

    const core = require('../core');

    expect(core.resolve.alias.Styles).toBe(path.join(root, 'styles'));
    expect(core.resolve.alias.Scripts).toBe(path.join(root, 'scripts'));
  });
});
