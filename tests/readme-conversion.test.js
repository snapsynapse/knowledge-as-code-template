'use strict';

// Keeps the README's before/after example and trial honest: the excerpts must match
// the source and the build, and the documented commands and one-line edit must work.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const test = require('node:test');

const ROOT = path.join(__dirname, '..');
const SOURCE = 'data/examples/requirements/access-control.md';
const PAGE = 'docs/primary/access-control/index.html';
const API = 'docs/api/v1/primaries.json';
const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');

function section(heading) {
    const start = readme.indexOf(`## ${heading}\n`);
    assert.notEqual(start, -1, `README section is missing: ${heading}`);
    const end = readme.indexOf('\n## ', start + 1);
    return readme.slice(start, end === -1 ? undefined : end);
}

function runNode(args, cwd) {
    const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('KAC_')));
    const result = spawnSync(process.execPath, args, { cwd, env, encoding: 'utf8' });
    assert.equal(result.status, 0, `node ${args.join(' ')}: ${result.stdout}${result.stderr}`);
}

function apiItem(project) {
    const data = JSON.parse(fs.readFileSync(path.join(project, API), 'utf8'));
    return data.items.find(item => item.id === 'access-control');
}

test('README conversion example and trial match the supported initializer and build', t => {
    const conversion = readme.slice(readme.indexOf('## One file in, two views out'), readme.indexOf('\n## Try it\n'));
    const excerpt = conversion.match(/```markdown\n([\s\S]*?)\n```/)?.[1];
    const documentedItem = JSON.parse(conversion.match(/```json\n([\s\S]*?)\n```/)?.[1]);
    assert.ok(excerpt, 'README source excerpt is missing');
    assert.ok(fs.readFileSync(path.join(ROOT, SOURCE), 'utf8').startsWith(excerpt), 'README excerpt differs from its source file');

    const blocks = [...section('Try it').matchAll(/^Literal\n```bash\n([\s\S]*?)\n```/gm)].map(match => match[1].split('\n'));
    assert.deepEqual(blocks, [
        [
            'git clone https://github.com/snapsynapse/knowledge-as-code-template.git kac-trial-generator',
            'cd kac-trial-generator',
            'node scripts/init.js ../kac-trial-reference --defaults',
            'cd ../kac-trial-reference',
            'node scripts/validate.js',
            'node scripts/build.js',
            'node scripts/check-links.js'
        ],
        ['node scripts/validate.js', 'node scripts/build.js', 'node scripts/check-links.js']
    ]);

    const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'kac-readme-trial-'));
    t.after(() => fs.rmSync(sandbox, { recursive: true, force: true }));
    const project = path.join(sandbox, 'kac-trial-reference');
    const runBlock = block => block.filter(line => /^node scripts\/(?!init)/.test(line))
        .forEach(line => runNode(line.split(' ').slice(1), project));

    runNode(['scripts/init.js', project, '--defaults'], ROOT);
    runBlock(blocks[0]);
    assert.deepEqual(apiItem(project), documentedItem);
    assert.ok(fs.readFileSync(path.join(project, PAGE), 'utf8').includes('<h2>Access Control</h2>'));

    const source = path.join(project, SOURCE);
    const before = fs.readFileSync(source, 'utf8');
    fs.writeFileSync(source, before.replace(/^name: Access Control$/m, 'name: Access Control Trial'));
    assert.notEqual(fs.readFileSync(source, 'utf8'), before);
    runBlock(blocks[1]);
    assert.deepEqual(apiItem(project), { ...documentedItem, name: 'Access Control Trial' });
    assert.ok(fs.readFileSync(path.join(project, PAGE), 'utf8').includes('<h2>Access Control Trial</h2>'));
});
