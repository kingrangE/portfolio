import { createElement } from 'react';

export default function ProjectStack({ stack = [] }) {
  return createElement('ul', {
    className: 'project-stack',
    'aria-label': '주요 기술 스택',
    tabIndex: 0,
  }, stack.map(name => createElement('li', { key: name, className: 'tech-badge' },
    createElement('svg', {
      width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 1.6, 'aria-hidden': true,
    }, createElement('path', { d: 'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5' })),
    name,
  )));
}
