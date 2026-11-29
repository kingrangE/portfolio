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
  "Excel COM": "excel.svg",
  "NumPy": "numpy.svg",
  "Hadoop": "hadoop.svg",
  "MariaDB": "mariadb.svg",
  "MongoDB": "mongodb.svg",
  "TensorFlow": "tensorflow.svg",
  "Docker": "docker.svg",
  "GitHub Actions": "githubactions.svg",
  "Prometheus": "prometheus.svg",
  "Grafana": "grafana.svg",
  "Notion": "notion.svg",
  "Confluence": "confluence.svg",
  "Jira": "jira.svg",
  "Slack": "slack.svg",
  "LangChain": "langchain.svg",
  "LangSmith": "langsmith.svg",
  "Iceberg": "iceberg.svg",
  "Apache Airflow": "apacheairflow.svg"
};

export default function TechnologyIcon({ name }) {
  const file = icons[name];
  return file ? createElement('img', {
    className: 'technology-icon',
    src: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/technologies/${file}`,
    width: 16, height: 16, alt: '', 'aria-hidden': true,
  }) : null;
}
