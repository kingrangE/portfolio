import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { existsSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import ProjectStack from '../components/project-stack.mjs';
import TechnologyIcon from '../components/technology-icon.mjs';
import { techStack } from '../content/tech-stack.mjs';

test('technology badges retain readable names, decorative icons and keyboard scrolling', () => {
  const html = renderToStaticMarkup(createElement(ProjectStack, {
    stack: ['Python', 'FastAPI', 'Neo4j'],
  }));
  assert.match(html, /aria-label="주요 기술 스택"/);
  assert.match(html, /tabindex="0"/);
  assert.equal((html.match(/class="tech-badge"/g) || []).length, 3);
  assert.equal((html.match(/aria-hidden="true"/g) || []).length, 3);
  for (const name of ['Python', 'FastAPI', 'Neo4j']) assert.ok(html.includes(name));
  for (const file of ['python.svg', 'fastapi.svg', 'neo4j.svg']) {
    assert.ok(html.includes(`/images/technologies/${file}`));
  }
});

test('techniques without a brand logo stay readable without a placeholder icon', () => {
  const html = renderToStaticMarkup(createElement(ProjectStack, { stack: ['LoRA', 'Soft Prompt', 'Transformer'] }));
  assert.doesNotMatch(html, /<img|<svg/);
  for (const name of ['LoRA', 'Soft Prompt', 'Transformer']) assert.ok(html.includes(name));
});

test('all technology logo references point to bundled assets', async () => {
  const { projects } = await import('../content/projects.mjs');
  const html = renderToStaticMarkup(createElement(ProjectStack, { stack: [...new Set(projects.flatMap(project => project.stack))] }));
  for (const [, file] of html.matchAll(/\/images\/technologies\/([^"\s]+)/g)) {
    assert.ok(existsSync(new URL(`../public/images/technologies/${file}`, import.meta.url)), `Missing logo: ${file}`);
  }
});

test('every technology in the main stack has a bundled brand logo', () => {
  for (const { name } of techStack.flatMap(group => group.items)) {
    const html = renderToStaticMarkup(createElement(TechnologyIcon, { name }));
    const file = html.match(/\/images\/technologies\/([^"\s]+)/)?.[1];
    assert.ok(file, `Missing logo mapping: ${name}`);
    assert.ok(existsSync(new URL(`../public/images/technologies/${file}`, import.meta.url)), `Missing logo asset: ${name}`);
  }
  const airflow = renderToStaticMarkup(createElement(TechnologyIcon, { name: 'Apache Airflow' }));
  assert.ok(airflow.includes('/apacheairflow.svg'));
});
