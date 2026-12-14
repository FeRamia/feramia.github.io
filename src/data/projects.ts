// Proyectos mostrados en la sección "Proyectos".
// Para añadir uno: copia un objeto, rellena los campos y guarda. El orden del array es el orden en la web.
import type { Localized } from './profile';

export type ProjectCategory = 'fullstack' | 'data' | 'ai' | 'automation';

export interface Project {
  title: string;
  description: Localized;
  category: ProjectCategory;
  tags: string[];
  repo?: string;          // URL del repositorio en GitHub (opcional)
  demo?: string;          // URL de la demo en vivo (opcional)
  image?: string;         // ruta en /public, p. ej. '/projects/mi-proyecto.png' (opcional)
  featured?: boolean;     // destacado: ocupa más espacio y aparece primero
}

export const projects: Project[] = [
  {
    title: 'Plataforma de datos de amasadas',
    description: {
      es: 'Producto de datos end-to-end para plantas de hormigón: los sensores publican por MQTT, Kafka transporta los eventos y un lakehouse medallion en Delta Lake los convierte en un modelo en estrella con historial de recetas (SCD2). Los KPIs se sirven con una API FastAPI, un servidor MCP y un agente LangGraph, y el mismo modelo corre en Databricks y Snowflake. Ingesta idempotente: reprocesar Kafka desde el inicio no duplica datos.',
      en: 'End-to-end data product for concrete plants: sensors publish over MQTT, Kafka carries the events and a medallion lakehouse on Delta Lake turns them into a star schema with recipe history (SCD2). KPIs are served through a FastAPI API, an MCP server and a LangGraph agent, and the same model runs on Databricks and Snowflake. Idempotent ingestion: replaying Kafka from the start never duplicates data.',
    },
    category: 'data',
    tags: ['Python', 'Kafka', 'Delta Lake', 'Databricks', 'FastAPI', 'LangGraph'],
    repo: 'https://github.com/FeRamia/amasadas-data-platform',
    featured: true,
  },
  {
    title: 'Simulación Castellón — Analítica',
    description: {
      es: 'Simulación Monte Carlo de una liga de fútbol para estimar la clasificación final y las probabilidades de cada equipo. Motor en Python con DuckDB y visualización de escenarios en Power BI.',
      en: 'Monte Carlo simulation of a football league to estimate the final standings and each team’s odds. Python engine with DuckDB and scenario dashboards in Power BI.',
    },
    category: 'data',
    tags: ['Python', 'DuckDB', 'Monte Carlo', 'Power BI'],
    // repo: 'https://github.com/FeRamia/NOMBRE-DEL-REPO',
    featured: true,
  },
];
