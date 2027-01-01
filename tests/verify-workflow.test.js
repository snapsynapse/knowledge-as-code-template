'use strict';

// Runs the weekly workflow's own shell step, so the exit code that opens a drift
// issue is tested as GitHub Actions runs it (bash -e, no pipefail).

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const test = require('node:test');

const ROOT = path.join(__dirname, '..');

function verifierStep() {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/verify.yml'), 'utf8');
    const match = workflow.match(/id: verify\n        run: \|\n((?:          .*\n|\n)+)/);
    assert.ok(match, 'verify.yml must contain the verifier step');
    return match[1].replace(/^ {10}/gm, '');
}

test('weekly schedule is skipped only in the canonical repository', () => {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/verify.yml'), 'utf8');
    const condition = workflow.match(/^  verify:\n(?:    #.*\n)*    if: (.+)$/m)?.[1];
    assert.ok(condition, 'verify job must declare its repository condition');
    const runs = new Function('github', `return ${condition};`);
    const canonical = 'snapsynapse/knowledge-as-code-template';
    assert.equal(runs({ event_name: 'schedule', repository: canonical }), false);
    assert.equal(runs({ event_name: 'workflow_dispatch', repository: canonical }), true);
    assert.equal(runs({ event_name: 'schedule', repository: 'example/reference' }), true);
});

test('weekly workflow reports the verifier exit code, not a pipe or redirect status', t => {
    const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'kac-verify-workflow-'));
    t.after(() => fs.rmSync(sandbox, { recursive: true, force: true }));
    for (const item of ['scripts', 'data', 'project.yml']) {
        fs.cpSync(path.join(ROOT, item), path.join(sandbox, item), { recursive: true });
    }

    const run = (now, extra = {}, expectedStatus = 0) => {
        const output = path.join(sandbox, 'github-output.txt');
        fs.rmSync(output, { force: true });
        const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('KAC_')));
        const result = spawnSync('bash', ['-e', '-c', verifierStep()], {
            cwd: sandbox,
            env: { ...env, KAC_NOW: now, GITHUB_OUTPUT: output, ...extra },
            encoding: 'utf8'
        });
        assert.equal(result.status, expectedStatus, `Unexpected workflow status: ${result.stdout}${result.stderr}`);
        return { code: fs.readFileSync(output, 'utf8').trim(), report: fs.readFileSync(path.join(sandbox, 'verify-output.txt'), 'utf8') };
    };

    assert.equal(run('2026-07-22T00:00:00Z').code, 'exit_code=0');
    assert.equal(run('2026-07-21T23:00:00-06:00').code, 'exit_code=0');
    for (const invalid of ['2027-02-29', '2026-02-30T00:00:00Z', '2026', '']) {
        const rejected = run(invalid, {}, 2);
        assert.equal(rejected.code, 'exit_code=2');
        assert.match(rejected.report, /KAC_NOW/);
    }
    const stale = run('2027-07-22T00:00:00Z');
    assert.equal(stale.code, 'exit_code=1');
    assert.match(stale.report, /REVIEW REQUIRED/);
    const misconfigured = run('2026-07-22T00:00:00Z', { KAC_VERIFY_COMMAND: './missing', KAC_VERIFY_ARGS: 'not json' }, 2);
    assert.equal(misconfigured.code, 'exit_code=2');
});
