import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ProjectStack from '../components/project-stack.mjs';

test('technology badges retain readable names, decorative icons and keyboard scrolling', () => {
  const html = renderToStaticMarkup(createElement(ProjectStack, {
    stack: ['Python', 'FastAPI', 'Neo4j'],
  }));
  assert.match(html, /aria-label="주요 기술 스택"/);
  assert.match(html, /tabindex="0"/);
  assert.equal((html.match(/class="tech-badge"/g) || []).length, 3);
  assert.equal((html.match(/aria-hidden="true"/g) || []).length, 3);
  for (const name of ['Python', 'FastAPI', 'Neo4j']) assert.ok(html.includes(name));
});
