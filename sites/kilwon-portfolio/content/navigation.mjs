export const floatingLinks = [
  { id: 'main', label: '소개', href: '/#main' },
  { id: 'projects', label: '프로젝트', href: '/#projects' },
  { id: 'tech-stack', label: '기술 스택', href: '/#tech-stack' },
  { id: 'experience', label: '경험', href: '/#experience' },
  { id: 'catalog', label: '전체 보기', href: '/projects/' },
];

export function sectionAtPosition(positions, boundary) {
  let active = 'main';
  for (const section of positions) {
    if (section.top <= boundary) active = section.id;
  }
  return active;
}
