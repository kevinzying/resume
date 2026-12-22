const sh = require('shelljs');
const upath = require('upath');

const rootPath = upath.resolve(upath.dirname(__filename), '..');
for (const target of ['index.html', 'css', 'js', 'assets']) {
    sh.rm('-rf', upath.join(rootPath, target));
}
