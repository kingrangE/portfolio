import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ProjectResponsibilities from '../components/project-responsibilities.mjs';
import { projects } from '../content/projects.mjs';

test('team roles distinguish original work from current development', () => {
  const render = slug => renderToStaticMarkup(createElement(ProjectResponsibilities, {
    project: projects.find(project => project.slug === slug),
  }));
  const talky = render('talky');
  assert.ok(talky.includes('App 개발 1명 / AI Agent 개발 1명'));
  assert.ok(talky.includes('학술제 AI Agent 담당:'));
  assert.ok(talky.includes('AI Agent 개발'));
  assert.ok(talky.includes('현재 고도화:'));
  assert.doesNotMatch(talky, /본인 1명|팀장|기획|일정 관리/);
  const semo = render('semo');
  assert.ok(semo.includes('웹 2명 / 백엔드 1명 / AI 1명'));
  assert.ok(semo.includes('해커톤 AI 담당:'));
  assert.ok(semo.includes('전 과정 개인 개발'));
  assert.equal(render('orecast'), '');
  assert.ok(render('dcba').includes('담당: Spring Boot'));
});
