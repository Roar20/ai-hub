import { Injectable } from '@angular/core';
import { AiService } from '../models/service.model';

@Injectable({ providedIn: 'root' })
export class ServicesDataService {
  readonly services: AiService[] = [
    {
      id: 'llmaas',
      acronym: 'LLMaaS',
      name: 'Large Language Model as a Service',
      tagline: 'Enterprise-grade LLM access across multiple AI providers',
      description:
        'A secure, enterprise-ready service that enables teams to harness the power of advanced generative AI models from leading providers including OpenAI, Anthropic, AWS, and more. Choose from general-purpose, cost-efficient, or reasoning models across major cloud platforms.',
      category: 'Generation',
      capabilities: ['Understanding', 'Generating', 'Transforming'],
      tags: ['Chatbots', 'Conversational AI', 'LLM'],
      features: [
        { name: 'Model Provider Abstraction', desc: 'Single API interface to choose from a variety of approved models hosted across major cloud providers.' },
        { name: 'Advanced Prompting', desc: 'Cataloguing, adaptive and meta prompting with embedded responsible AI policies.' },
        { name: 'Model Configuration & Tuning', desc: 'Fine-tune behavior using parameters like temperature, top_p, and max_tokens.' },
        { name: 'PII Detection & Content Safety', desc: 'Automatically detect and redact sensitive information within prompts and model outputs.' },
        { name: 'Responsible AI Filtering', desc: 'Embedded RAI capabilities ensuring ethical and safe usage of generative AI capabilities.' },
      ],
      useCases: [
        'Content Generation: Produce content for marketing, legal, and R&D functions.',
        'Summarization & Insight Extraction: Condense long documents into actionable read-outs.',
        'Labeling & Annotation: Generate high-quality labels for text, entities, or intent.',
        'Reasoning & Decision Support: Break down complex problems for analytical tasks.',
      ],
      color: '#0066CC',
      icon: '🤖',
    },
    {
      id: 'qaaas',
      acronym: 'QAaaS',
      name: 'Question Answering as a Service',
      tagline: 'Intelligent domain-specific Q&A powered by RAG',
      description:
        'Uses Retrieval-Augmented Generation (RAG) and microservices to deliver intelligent, domain-specific answers integrated with enterprise tools. Ideal for building knowledge bases and internal chatbots grounded in your own data.',
      category: 'Understanding',
      capabilities: ['Understanding', 'Generating'],
      tags: ['Q&A', 'RAG', 'ContextAware'],
      features: [
        { name: 'RAG Architecture', desc: 'Combines retrieval and generation for accurate, grounded answers.' },
        { name: 'Domain-Specific Knowledge', desc: 'Integrates with enterprise data sources and internal knowledge bases.' },
        { name: 'Microservices Integration', desc: 'Connects seamlessly with existing enterprise tools and workflows.' },
        { name: 'Context-Aware Responses', desc: 'Maintains conversation context for multi-turn question answering.' },
      ],
      useCases: [
        'Internal knowledge base Q&A for employees and teams.',
        'Customer-facing intelligent FAQ and support systems.',
        'Policy and compliance document queries.',
        'Technical documentation search and retrieval.',
      ],
      color: '#0052A3',
      icon: '💬',
    },
    {
      id: 'sumaas',
      acronym: 'SUMaaS',
      name: 'Summarization as a Service',
      tagline: 'Enterprise-grade summarization with four advanced techniques',
      description:
        'Offers enterprise-grade summarization capabilities using four advanced techniques: Stuffing, Refine, Map Reduce, and RAPTOR. Reduces information overload and improves decision-making speed across documents, folders, and large content repositories.',
      category: 'Understanding',
      capabilities: ['Understanding', 'Transforming'],
      tags: ['Summarization', 'Document Processing'],
      features: [
        { name: 'Multiple Summarization Strategies', desc: 'Choose from Stuffing, Refine, Map Reduce, or RAPTOR based on content type and goals.' },
        { name: 'Abstractive & Extractive Modes', desc: 'Standardized summarization modules supporting both abstractive and extraction-aware approaches.' },
        { name: 'Folder-Level Summarization', desc: 'Summarize entire folders of logically similar documents for consistency.' },
        { name: 'Enterprise Integration', desc: 'Integrates into existing ecosystems with embedded security and governance.' },
      ],
      useCases: [
        'Executive Insight Generation: Quick summaries of presentations and reports.',
        'Document digests across large repositories of research papers and filings.',
        'Knowledge Condensation: On-demand high-quality summaries across large datasets.',
        'Meeting notes and transcript summarization.',
      ],
      color: '#004F9F',
      icon: '📄',
    },
    {
      id: 'mgaas',
      acronym: 'MGaaS',
      name: 'Media Generation as a Service',
      tagline: 'Brand-compliant visuals from text — vendor-agnostic',
      description:
        'Leverages generative AI to create scalable, brand-compliant visuals from text inputs with a modular, vendor-agnostic architecture. Powers creative automation and on-demand content generation at enterprise scale.',
      category: 'Generation',
      capabilities: ['Generating', 'Transforming'],
      tags: ['AI Media Creation', 'Creative Automation', 'Dynamic Content'],
      features: [
        { name: 'Text-to-Image Generation', desc: 'Generate brand-consistent visuals from natural language prompts.' },
        { name: 'Vendor-Agnostic Architecture', desc: 'Modular design supports multiple image generation providers.' },
        { name: 'Brand Compliance Controls', desc: 'Embedded guardrails to ensure outputs meet organizational brand guidelines.' },
        { name: 'On-Demand Scaling', desc: 'Generate assets at scale without manual design effort.' },
      ],
      useCases: [
        'Marketing creative asset generation at scale.',
        'On-demand product imagery for digital commerce.',
        'Dynamic content creation for campaigns and presentations.',
        'Automated visual storytelling for reports.',
      ],
      color: '#D32011',
      icon: '🎨',
    },
    {
      id: 'raas',
      acronym: 'RaaS',
      name: 'Reporting as a Service',
      tagline: 'Raw data into narrative reports via intelligent agents',
      description:
        'Transforms raw data into narrative reports using intelligent agents and secure, token-managed workflows. Supports real-time data analysis, text-to-SQL conversion, and role-based task execution for scalable, personalized reporting.',
      category: 'Analytics',
      capabilities: ['Understanding', 'Generating', 'Transforming'],
      tags: ['Narrative Reports', 'Self-Service Analytics', 'BI'],
      features: [
        { name: 'Agent-Based Architecture', desc: 'File Analyst and Supervisor Agent orchestrate document parsing and report generation.' },
        { name: 'Text-to-SQL Conversion', desc: 'Natural language queries converted to SQL — democratizing data access for non-technical users.' },
        { name: 'Workflow Orchestration', desc: 'Manages complex multi-agent workflows with branching logic and conditional execution.' },
        { name: 'Role-Based Access Control', desc: 'Metadata tagging and RBAC ensures users access only data relevant to their role.' },
        { name: 'Token Management', desc: 'Real-time token validation with long-term durability for usage tracking and quota enforcement.' },
      ],
      useCases: [
        'Automated reporting: Generate weekly or monthly performance reports.',
        'Business intelligence: Analyze KPIs and generate insights for leadership.',
        'Data storytelling: Create narratives from dashboards for stakeholders.',
        'Self-service analytics for non-technical business users.',
      ],
      color: '#00875A',
      icon: '📊',
    },
    {
      id: 'taas',
      acronym: 'TaaS',
      name: 'Translation as a Service',
      tagline: 'Customizable, dictionary-aware multilingual translation',
      description:
        'Provides customizable, dictionary-aware translation services for multilingual content creation. Supports project-specific dictionaries, exclusion rules, and fine-tuned translation parameters for accurate, brand-consistent outputs at enterprise scale.',
      category: 'Transformation',
      capabilities: ['Transforming'],
      tags: ['Translation', 'Multilingual', 'Localization'],
      features: [
        { name: 'Dictionary Management', desc: 'Create, retrieve, update, and delete project-level dictionaries for consistent terminology.' },
        { name: 'Customizable Parameters', desc: 'Fine-tune translation behavior using temperature, generation model, and seed.' },
        { name: 'Exclusion Rules', desc: 'Specify words or phrases that should not be translated — brand names, legal terms, etc.' },
        { name: 'Project-Level Configuration', desc: 'Manage dictionaries and settings at the project level with audit trail support.' },
        { name: 'Secure & Scalable API', desc: 'Versioned APIs integrating with CMS and localization platforms.' },
      ],
      useCases: [
        'Multilingual content creation: Translate product descriptions for global markets.',
        'Localization: Adapt UIs and documentation for different regions.',
        'Internal communications: Translate HR or compliance announcements.',
        'Software localization for international product releases.',
      ],
      color: '#8B5CF6',
      icon: '🌐',
    },
    {
      id: 'eeaas',
      acronym: 'EEaaS',
      name: 'Entity Extraction as a Service',
      tagline: 'Structured data extraction from unstructured text',
      description:
        'Enables structured data extraction from unstructured text using pre-curated templates or custom entity definitions. Supports example-driven extraction and flexible workflows for compliance, analytics, and automation use cases.',
      category: 'Understanding',
      capabilities: ['Understanding', 'Transforming'],
      tags: ['Information Extraction', 'NLP', 'Compliance'],
      features: [
        { name: 'Pre-Curated Templates', desc: 'Ready-to-use templates for common entity types like names, dates, and locations.' },
        { name: 'Custom Entity Lists', desc: 'Define your own entities such as product names, SKUs, or legal terms.' },
        { name: 'Example-Driven Extraction', desc: 'Improve accuracy by providing examples for each entity type.' },
        { name: 'Flexible Input Parameters', desc: 'Supports text, entity lists, and examples in a single request.' },
        { name: 'Structured Output', desc: 'Extracted entities returned in machine-readable format for automation and analytics.' },
      ],
      useCases: [
        'Information extraction: Pull key terms from legal or vendor contracts.',
        'Data labeling: Annotate customer reviews or survey responses.',
        'Compliance monitoring: Detect sensitive data in internal communications.',
        'Automated data entry from unstructured documents.',
      ],
      color: '#F59E0B',
      icon: '🔍',
    },
    {
      id: 'agentas',
      acronym: 'AgentAS',
      name: 'Agent as a Service',
      tagline: 'FastAPI gateway for multi-agent AI orchestration',
      description:
        'A unified service layer for creating, managing, and orchestrating AI agents and multi-agent workflows. Offers enterprise-ready tooling including vector search, function calling, grounding, RAI safety, and distributed multi-agent processing.',
      category: 'Agents',
      capabilities: ['Understanding', 'Generating', 'Transforming'],
      tags: ['Agents', 'Orchestration', 'Function Calling'],
      features: [
        { name: 'Agent Lifecycle Management', desc: 'Create, update, list, retrieve, and delete AI agents with full lifecycle control.' },
        { name: 'Vector Store & File Search (RAG)', desc: 'Built-in vector store with file uploads, chunking, embeddings, and retrieval.' },
        { name: 'Function Calling', desc: 'Supports requires_action workflows for predictable, governed agent behavior.' },
        { name: 'Multi-Agent Orchestration', desc: 'Complex workflows using supervisor, structured, network, or swarm-based agent patterns.' },
        { name: 'Tracing & RAI Checks', desc: 'All requests pass through RAI validations, tracing, and governance policies.' },
        { name: 'Credential & Secret Management', desc: 'Securely accesses credentials via Key Vault for isolation and compliance.' },
      ],
      useCases: [
        'Enterprise AI Agents: Build reusable task-oriented agents for reasoning and analysis.',
        'Document Q&A & Knowledge Workflows: Vector-backed retrieval for policy navigation.',
        'Function-Calling Automations: Orchestrate backend APIs and structured data flows.',
        'Multi-Agent Systems: Implement supervisor-agent patterns and branching analysis.',
      ],
      color: '#06B6D4',
      icon: '🤝',
    },
    {
      id: 'deepresearch',
      acronym: 'DeepResearch',
      name: 'Asynchronous AI Research & Summarization',
      tagline: 'Multi-step AI research with cited markdown summaries',
      description:
        'An asynchronous, enterprise-grade AI research service that performs multi-step deep research using trusted sources — web, academic repositories, and internal RAG datasets — producing high-quality markdown summaries with embedded citations via a LangGraph-based workflow.',
      category: 'Research',
      capabilities: ['Understanding', 'Generating'],
      tags: ['Deep Research', 'Web Search', 'Citations'],
      features: [
        { name: 'Multi-step Research Workflow', desc: 'Web search, RAG, file parsing, and LLM synthesis orchestrated through LangGraph.' },
        { name: 'Asynchronous Task Execution', desc: 'Research runs in the background with real-time streaming or status polling.' },
        { name: 'Web + File Research Modes', desc: 'Supports web-grounded research or analysis based on uploaded documents.' },
        { name: 'Markdown Output with Citations', desc: 'Outputs well-formatted, referenced research summaries with inline citations.' },
        { name: 'SSE Real-time Streaming', desc: 'Streams intermediate updates, reasoning traces, and progress events.' },
      ],
      useCases: [
        'Market Research & Competitive Analysis: Web-grounded, citation-backed research.',
        'Scientific/Technical Research: Pulls from academic datasets and internal RAG.',
        'Due diligence and landscape analysis for strategic decisions.',
        'Automated briefing generation from multiple sources.',
      ],
      color: '#10B981',
      icon: '🔬',
    },
  ];

  getAll(): AiService[] {
    return this.services;
  }

  search(query: string): AiService[] {
    if (!query.trim()) return this.services;
    const q = query.toLowerCase();
    return this.services.filter(
      (s) =>
        s.acronym.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q)) ||
        s.capabilities.some((c) => c.toLowerCase().includes(q))
    );
  }
}
