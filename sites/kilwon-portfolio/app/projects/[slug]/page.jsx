import InlineEmphasis from '../../../components/inline-emphasis.mjs';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, projectEvidenceNotice } from '../../../content/projects.mjs';
import ProjectVisual from '../../../components/project-visual';
import ProjectCases from '../../../components/project-cases';
import ProjectStack from '../../../components/project-stack.mjs';
import ProjectResponsibilities from '../../../components/project-responsibilities.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <div className="project-detail wrap">
      <Link className="detail-back" href="/projects/">전체 프로젝트 목록으로</Link>
      <header className="detail-hero">
        <div>
          <p className="detail-category">{project.category}</p>
          <div className="detail-title-row">
            <h1>{project.name}</h1>
            {project.serviceUrl && <a className="project-service-link" href={project.serviceUrl} target="_blank" rel="noopener noreferrer"
              aria-label={`${project.name} 접속하기 (새 탭)`}>{project.name} 접속하기 <span aria-hidden="true">↗</span></a>}
          </div>
          <p className="detail-subtitle">{project.subtitle}</p>
          <p className="project-context">{project.projectContext} / {project.period}</p>
          <ProjectResponsibilities project={project} />
          <ul className="project-highlights detail-highlights" aria-label="주요 성과와 설계">
            {project.highlights.map(highlight => <li key={highlight}><InlineEmphasis>{highlight}</InlineEmphasis></li>)}
          </ul>
          <p className="detail-context">{['수상', '개인 프로젝트'].includes(project.group) ? projectEvidenceNotice : '재직 중 수행한 업무와 구현 경험을 정리한 회사 프로젝트입니다.'}</p>
          <ProjectStack stack={project.stack} />
          <div className="detail-links">
            {project.url ? <a className={project.serviceUrl ? 'text-link' : 'button primary'} href={project.url} target="_blank" rel="noopener noreferrer">{project.repositoryLabel || 'GitHub에서 코드 보기'}</a>
              : <span className="private-repo">코드 비공개</span>}
            <span>{project.status}</span>
          </div>
          {project.repositoryNote && <p className="detail-context">{project.repositoryNote}</p>}
        </div>
        {project.featured || project.showVisual ? <div className="detail-visual project-open"><ProjectVisual slug={project.slug} interactive /></div> :
          <aside className="decision-panel"><p>핵심 설계</p><strong>{project.decision}</strong><ol>{project.flow.map(step => <li key={step}>{step}</li>)}</ol></aside>}
      </header>
      <ProjectCases key={project.slug} name={project.name} sections={project.sections}
        nextProject={{ slug: nextProject.slug, name: nextProject.name, subtitle: nextProject.subtitle }} />
    </div>
  );
}
