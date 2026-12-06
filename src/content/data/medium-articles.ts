import type { ArticleCoverVariant } from "@/components/articles/ArticleIllustration";

export interface MediumArticle {
  title: string;
  url: string;
  publishedAt: string;
  summary: string;
  tags: string[];
  coverVariant: ArticleCoverVariant;
  featuredOnHome?: boolean;
  relatedProjects?: string[];
}

export const mediumArticles: MediumArticle[] = [
  {
    title: "Vector Database: Architecture, Working, Queries, and Design",
    url: "https://medium.com/@sumeetprince.kumar/vector-database-architecture-working-queries-and-design-bdc1a991af1c",
    publishedAt: "2024-10-20",
    summary:
      "Architecture, ANN indexing (HNSW, FAISS, Annoy), similarity search, metadata filtering, and embedding storage design for high-dimensional retrieval.",
    tags: ["Vector Databases", "AI Engineering", "Architecture"],
    coverVariant: "vector-db",
    featuredOnHome: true,
    relatedProjects: ["enterprise-ai-saas"],
  },
  {
    title: "Docker: A Comprehensive Guide for Developers",
    url: "https://medium.com/@sumeetprince.kumar/docker-a-comprehensive-guide-for-developers-c68f5f7f8dea",
    publishedAt: "2024-10-15",
    summary:
      "Containerization fundamentals, image layers, networking, volumes, and practical workflows for packaging and deploying backend services.",
    tags: ["Docker", "Containers", "Cloud Infrastructure"],
    coverVariant: "docker",
    featuredOnHome: false,
    relatedProjects: ["real-time-video-kyc"],
  },
  {
    title: "Understanding SQL: Query Structure, Database Interaction, and Performance",
    url: "https://medium.com/@sumeetprince.kumar/understanding-sql-query-structure-database-interaction-and-performance-8c28141f30e0",
    publishedAt: "2024-10-14",
    summary:
      "SQL query execution structure, join strategies, indexing impact on query plans, and performance tuning fundamentals.",
    tags: ["SQL", "Databases", "Performance"],
    coverVariant: "sql",
    featuredOnHome: false,
  },
  {
    title: "Understanding Bloom Filters: Architecture, Working Principles, Use Cases, and Implementation",
    url: "https://medium.com/@sumeetprince.kumar/understanding-bloom-filters-architecture-working-principles-use-cases-and-implementation-9b1f4727e453",
    publishedAt: "2024-10-10",
    summary:
      "Space-efficient probabilistic set membership, hash-function trade-offs, false-positive tuning, and real-world database/cache lookup applications.",
    tags: ["Data Structures", "Distributed Systems", "Backend"],
    coverVariant: "bloom-filter",
    featuredOnHome: true,
  },
  {
    title: "Inside PostgreSQL: Exploring Its Architecture, Query Processing, and Data Handling Techniques",
    url: "https://medium.com/@sumeetprince.kumar/inside-postgresql-exploring-its-architecture-query-processing-and-data-handling-techniques-c391fc51f853",
    publishedAt: "2024-10-10",
    summary:
      "Deep dive into PostgreSQL's process and memory architecture, MVCC, query planner/executor stages, and storage internals.",
    tags: ["PostgreSQL", "Databases", "Internals"],
    coverVariant: "postgres",
    featuredOnHome: true,
  },
  {
    title: "ElasticSearch: A Deep Dive into Its Architecture, Working, and Use Cases",
    url: "https://medium.com/@sumeetprince.kumar/elasticsearch-a-deep-dive-into-its-architecture-working-and-use-cases-fcbb7acadc40",
    publishedAt: "2024-10-04",
    summary:
      "Inverted indexes, shards and replicas, distributed indexing/search pipelines, and log analytics with the Elastic Stack.",
    tags: ["Elasticsearch", "Search", "Observability"],
    coverVariant: "elasticsearch",
    featuredOnHome: true,
  },
  {
    title: "Git: Design, Logic, Algorithms, Data Structures, and Commands Explained",
    url: "https://medium.com/@sumeetprince.kumar/git-design-logic-algorithms-data-structures-and-commands-explained-d3c14748f42b",
    publishedAt: "2024-10-02",
    summary:
      "Content-addressable storage, Merkle DAGs, blobs/trees/commits, and how Git's internal data model powers branching and merging.",
    tags: ["Git", "Data Structures", "Developer Tools"],
    coverVariant: "git",
  },
  {
    title: "Machine Learning and Time-Frequency Analysis in Signal Processing: A Deep Dive into Wavelet Analysis",
    url: "https://medium.com/@sumeetprince.kumar/machine-learning-and-time-frequency-analysis-in-signal-processing-a-deep-dive-into-wavelet-05dfa7691576",
    publishedAt: "2024-10-02",
    summary:
      "Combining wavelet transforms with machine learning for detecting transient and localized features in signal processing.",
    tags: ["Machine Learning", "Signal Processing", "Mathematics"],
    coverVariant: "wavelet",
  },
  {
    title: "Analysis of Investments, Portfolio Management, and Time Series Forecasting",
    url: "https://medium.com/@sumeetprince.kumar/analysis-of-investments-portfolio-management-and-time-series-forecasting-e5f1d6a4be2d",
    publishedAt: "2024-07-31",
    summary:
      "Time-series forecasting and statistical portfolio analysis applied to NSE market data.",
    tags: ["Python", "Time Series", "Statistics"],
    coverVariant: "time-series",
  },
  {
    title: "Image Processing and Remote Sensing Using Partial Differential Equations",
    url: "https://medium.com/@sumeetprince.kumar/image-processing-and-remote-sensing-using-partial-differential-equations-e874a2f71e09",
    publishedAt: "2024-07-31",
    summary:
      "Applying PDE-based filtering, OpenCV, and CNN autoencoders for denoising and enhancing remote sensing imagery.",
    tags: ["Python", "Image Processing", "Mathematics"],
    coverVariant: "image-pde",
  },
];
