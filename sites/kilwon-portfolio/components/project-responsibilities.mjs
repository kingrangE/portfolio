import { createElement } from 'react';

export default function ProjectResponsibilities({ project }) {
  if (project.hideRole) return null;
  if (!project.roleHistory) {
    return createElement('p', { className: 'project-role' }, `담당: ${project.role}`);
  }

  return createElement('div', { className: 'project-responsibilities' },
    project.teamComposition && createElement('p', { className: 'project-team' }, `팀 구성: ${project.teamComposition}`),
    project.roleHistory.map(({ label, text }) => createElement('p', { key: label, className: 'project-role' },
      createElement('strong', null, `${label}: `), text,
    )),
  );
}
