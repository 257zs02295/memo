'use strict';
const pug = require('pug');
const test = require('node:test');
const assert = require('node:assert');

test('メモのタイトルと本文に含まれる HTML タグがエスケープされる', () => {
  const html = pug.renderFile(
    './views/memos.pug',
    {
      memos: [
        {
          id: 1,
          title: '<b>タイトル</b>',
          content: '<script>alert("XSS!");</script>',
          createdBy: 'test_user',
          createdAt: new Date(),
        },
      ],
      user: 'test_user',
    },
  );

  // タイトルの <b> タグがエスケープされていることをチェック
  assert(html.includes('&lt;b&gt;タイトル&lt;/b&gt;'));
  // 本文の <script> タグがエスケープされていることをチェック
  assert(html.includes('&lt;script&gt;alert(&quot;XSS!&quot;);&lt;/script&gt;'));
});
