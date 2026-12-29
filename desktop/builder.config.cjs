const { name } = require('../app.json').expo;

module.exports = {
  appId: 'com.villageplanner.app',
  productName: name,
  directories: { output: 'release' },
  extraMetadata: { main: 'desktop/main.cjs' },
  // The web build already contains every library, so node_modules stays out of the installer.
  files: ['dist/**', 'desktop/main.cjs', 'app.json', 'assets/icon.png', '!node_modules/**'],
  win: { target: 'nsis', icon: 'assets/icon.png' },
};
