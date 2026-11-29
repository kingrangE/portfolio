import { createElement } from 'react';

const icons = {
  "Python": "python.svg",
  "Java": "java.svg",
  "TypeScript": "typescript.svg",
  "Spring Boot": "spring.svg",
  "FastAPI": "fastapi.svg",
  "PostgreSQL": "postgresql.svg",
  "Redis": "redis.svg",
  "Spark": "apachespark.svg",
  "Airflow": "apacheairflow.svg",
  "Neo4j": "neo4j.svg",
  "Next.js": "nextjs.svg",
  "Ollama": "ollama.svg",
  "Blender": "blender.svg",
  "PyTorch": "pytorch.svg",
  "SQLite": "sqlite.svg",
  "pandas": "pandas.svg",
  "LangGraph": "langgraph.svg",
  "Flet": "flet.svg",
  "ChromaDB": "chromadb.svg",
  "Great Expectations": "great-expectations.svg",
  "OpenAI": "openai.svg",
  "SAP Scripting": "sap.svg",
  "Excel COM": "excel.svg"
};

export default function ProjectStack({ stack = [] }) {
  return createElement('ul', {
    className: 'project-stack',
    'aria-label': '주요 기술 스택',
    tabIndex: 0,
  }, stack.map(name => createElement('li', { key: name, className: 'tech-badge' },
    icons[name] && createElement('img', {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/technologies/${icons[name]}`,
      width: 16, height: 16, alt: '', 'aria-hidden': true,
    }),
    name,
  )));
}
