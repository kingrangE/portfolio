import { createElement } from 'react';
import TechnologyIcon from './technology-icon.mjs';

export default function ProjectStack({ stack = [] }) {
  return createElement('ul', {
    className: 'project-stack',
    'aria-label': '주요 기술 스택',
    tabIndex: 0,
  }, stack.map(name => createElement('li', { key: name, className: 'tech-badge' },
    createElement(TechnologyIcon, { name }),
    name,
  )));
}
