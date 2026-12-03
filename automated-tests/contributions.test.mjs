import assert from 'node:assert/strict';
import test from 'node:test';
import { contributionFormLink, makeLeadDraft } from '../production/contributions.js';

const story = { id: 'tsing-shan-monastery', zh: { title: '青山禪院' }, en: { title: 'Tsing Shan Monastery' } };
const config = {
  contributionFormUrl: 'https://docs.google.com/forms/d/e/demo/viewform',
  contributionFormFields: { type: 'entry.123', existingPlace: 'entry.456' },
};
const siteOrigin = 'https://winstonfang05.github.io/geys4010-sacred-journey';

test('the form opens in general mode or with the selected story prefilled', () => {
  assert.equal(new URL(contributionFormLink(config)).searchParams.get('entry.123'), '新增地點');
  const prefilled = new URL(contributionFormLink(config, story));
  assert.equal(prefilled.searchParams.get('entry.123'), '補充資料');
  assert.equal(prefilled.searchParams.get('entry.456'), story.zh.title);
});

test('unconfigured, edit and untrusted URLs leave the site in draft mode', () => {
  for (const contributionFormUrl of [
    '', 'https://docs.google.com/forms/d/demo/edit',
    'https://docs.google.com.example.net/forms/d/e/demo/viewform',
  ]) {
    assert.equal(contributionFormLink({ ...config, contributionFormUrl }, story), '');
  }
});

test('a local draft keeps its story reference only for a matching addition', () => {
  const fields = { type: 'addition', place: story.zh.title, description: '測試線索', sources: '測試來源' };
  const related = makeLeadDraft(fields, story, 'zh', siteOrigin);
  assert.equal(related.storyId, story.id);
  assert.equal(related.storyUrl, `${siteOrigin}/#story/${story.id}`);
  assert.equal(related.status, 'local-draft-not-submitted');
  assert.equal(makeLeadDraft({ ...fields, type: 'new' }, story, 'zh', siteOrigin).storyId, undefined);
  assert.equal(makeLeadDraft({ ...fields, place: '另一處地點' }, story, 'zh', siteOrigin).storyId, undefined);
});

