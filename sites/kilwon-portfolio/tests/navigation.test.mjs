import { test } from 'node:test';
import assert from 'node:assert/strict';
import { floatingLinks, sectionAtPosition } from '../content/navigation.mjs';

const positions = [
  { id: 'main', top: -100 },
  { id: 'projects', top: 650 },
  { id: 'tech-stack', top: 4200 },
  { id: 'experience', top: 5200 },
];

test('current section follows the reading position through long project content', () => {
  assert.equal(sectionAtPosition(positions, 240), 'main');
  assert.equal(sectionAtPosition(positions, 700), 'projects');
  assert.equal(sectionAtPosition(positions, 4000), 'projects');
  assert.equal(sectionAtPosition(positions, 4200), 'tech-stack');
  assert.equal(sectionAtPosition(positions, 5400), 'experience');
  assert.equal(sectionAtPosition([], 240), 'main');
});

test('quick links retain main-page anchors and the project catalog', () => {
  assert.deepEqual(floatingLinks.map(link => link.href), [
    '/#main', '/#projects', '/#tech-stack', '/#experience', '/projects/',
  ]);
  assert.equal(new Set(floatingLinks.map(link => link.id)).size, floatingLinks.length);
});
