import { renderToString } from '@vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import AnswerRatingIcon from './AnswerRatingIcon.vue';

describe('AnswerRatingIcon', () => {
  it.each(['experience', 'preference'] as const)('uses the special icons for %s answers', async (kind) => {
    const unsure = await renderToString(h(AnswerRatingIcon, { kind, value: 'unsure' }));
    const seeDetails = await renderToString(h(AnswerRatingIcon, { kind, value: 'seeDetails' }));

    expect(unsure).toContain('M16 24.6h.01');
    expect(seeDetails).toContain('M7 9.5h18M7 16h18M7 22.5h12');
  });

  it('uses the filled heart with a plus for love', async () => {
    const love = await renderToString(h(AnswerRatingIcon, { kind: 'preference', value: 'love' }));

    expect(love).toContain('fill="currentColor"');
    expect(love).toContain('M24.5 4.5v5M22 7h5');
  });
});
