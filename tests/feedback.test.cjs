const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readReport, triageFeedback } = require('../scripts/feedback-intake.cjs');

const repo = { owner: 'example', repo: 'game' };
const report = {
  title: '[Manager Fotbal] Salvare',
  number: 30,
  user: { id: 8 },
  body: '<!-- mf-feedback-v1:20261204121212001-ab12:save:2.9.17-preview1-mf015 -->\n\n    @someone',
};

function githubFixture(recent = []) {
  const calls = [], comments = [];
  const github = {
    rest: {
      issues: {
        listForRepo: async () => ({ data: recent }),
        listComments: async () => ({ data: comments }),
        addLabels: async arg => calls.push(['labels', arg]),
        createComment: async arg => {
          calls.push(['comment', arg]);
          comments.push({ user: { login: 'github-actions[bot]' }, body: arg.body });
        },
        update: async arg => calls.push(['close', arg]),
      },
    },
    paginate: async (method, options) => (await method(options)).data,
  };
  return { github, calls };
}

test('recognizes the marker only on the first line of an app report', () => {
  assert.deepEqual(readReport(report), { id: '20261204121212001-ab12', category: 'save', build: '2.9.17-preview1-mf015' });
  assert.equal(readReport({ ...report, body: 'A report\n' + report.body }), null);
  assert.equal(readReport({ ...report, title: 'Regular issue' }), null);
});

test('labels and acknowledges a report once without copying user text into the reply', async () => {
  const { github, calls } = githubFixture([{ ...report, number: 25, user: { id: 9 } }]);
  await triageFeedback(github, repo, report);
  await triageFeedback(github, repo, report);
  assert.deepEqual(calls.map(([action]) => action), ['labels', 'comment', 'labels']);
  assert.deepEqual(calls[0][1].labels, ['bug']);
  assert.match(calls[1][1].body, /reîncercarea salvării/);
  assert.doesNotMatch(calls[1][1].body, /@someone/);
});

test('closes only exact duplicate resubmissions from the same reporter', async () => {
  const { github, calls } = githubFixture([{ ...report, number: 25 }]);
  await triageFeedback(github, repo, report);
  assert.deepEqual(calls.map(([action]) => action), ['labels', 'comment', 'close']);
  assert.deepEqual(calls[0][1].labels, ['bug', 'duplicate']);
  assert.match(calls[1][1].body, /#25/);
  assert.equal(calls[2][1].issue_number, 30);
});
