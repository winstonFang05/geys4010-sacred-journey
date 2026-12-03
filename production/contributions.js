const fieldKey = /^entry\.\d+$/;

export function contributionFormLink(config, story) {
  const { contributionFormUrl, contributionFormFields = {} } = config;
  let url;
  try { url = new URL(contributionFormUrl); }
  catch { return ''; }
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return '';
  if (url.hostname === 'forms.gle' && /^\/[\w-]+\/?$/.test(url.pathname)) return url.href;
  if (url.hostname !== 'docs.google.com' || !/^\/forms\/d\/(?:e\/)?[\w-]+\/viewform\/?$/.test(url.pathname)) return '';

  if (story) {
    const { type, existingPlace } = contributionFormFields;
    if (fieldKey.test(type)) url.searchParams.set(type, '补充现有地点资料');
    if (fieldKey.test(existingPlace)) url.searchParams.set(existingPlace, story.zh.title);
    if (fieldKey.test(type) || fieldKey.test(existingPlace)) url.searchParams.set('usp', 'pp_url');
  }
  return url.href;
}

export function makeLeadDraft(fields, story, language, siteOrigin) {
  const isMatchingPlace = fields.type === 'addition'
    && story && [story[language].title, story.zh.title, story.en.title].includes(fields.place.trim());
  return {
    ...fields,
    ...(isMatchingPlace && {
      storyId: story.id,
      storyUrl: new URL(`#story/${encodeURIComponent(story.id)}`, siteOrigin.replace(/\/?$/, '/')).href,
    }),
    status: 'local-draft-not-submitted',
    createdAt: new Date().toISOString(),
  };
}
