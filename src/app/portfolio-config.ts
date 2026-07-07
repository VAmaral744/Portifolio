export interface SocialLink {
  icon: string; // Bootstrap or FontAwesome icon class
  url: string;
  label: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  icon?: string; // Icon identifier
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Project {
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  features?: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  companyOrInstitution: string;
  description: string;
  type: 'education' | 'experience' | 'freelance';
}

export interface PortfolioConfig {
  name: string;
  profileImage: string;
  roles: string[];
  bio: string;
  aboutText: string;
  socialLinks: SocialLink[];
  skillCategories: SkillCategory[];
  projects: Project[];
  timeline: TimelineItem[];
  email: string;
  phone: string;
  location: string;
}

export const PORTFOLIO_DATA: PortfolioConfig = {
  name: 'Vinicios Amaral',
  profileImage: 'assets/profile-avatar.png',
  roles: [
    'Graduando em Engenharia de Software',
    'Desenvolvedor Full-Stack Freelancer',
    'Criador de Soluções Tech'
  ],
  bio: 'Transformando ideias em software moderno, escalável e de alto impacto visual.',
  aboutText: 'Olá! Sou estudante de Engenharia de Software com paixão por criar aplicações web modernas, funcionais e visualmente satisfatórias. Atuo como desenvolvedor freelancer, ajudando negócios locais e startups a estabelecerem sua presença digital de forma sólida e com tecnologias de ponta. Meu foco é entregar códigos limpos, interfaces responsivas e experiências de usuário incríveis.',
  email: 'seu.email@exemplo.com',
  phone: '+55 (11) 99999-9999',
  location: 'São Paulo, Brasil',
  socialLinks: [
    {
      icon: 'bi bi-github',
      url: 'https://github.com',
      label: 'GitHub'
    },
    {
      icon: 'bi bi-linkedin',
      url: 'https://linkedin.com',
      label: 'LinkedIn'
    },
    {
      icon: 'bi bi-whatsapp',
      url: 'https://wa.me/5511999999999',
      label: 'WhatsApp'
    },
    {
      icon: 'bi bi-envelope-fill',
      url: 'mailto:seu.email@exemplo.com',
      label: 'E-mail'
    }
  ],
  skillCategories: [
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular (19)', level: 90, icon: 'bi bi-hexagon-fill text-danger' },
        { name: 'TypeScript', level: 85, icon: 'bi bi-filetype-ts text-primary' },
        { name: 'HTML5 & CSS3', level: 95, icon: 'bi bi-filetype-html text-orange' },
        { name: 'JavaScript (ES6+)', level: 88, icon: 'bi bi-filetype-js text-warning' }
      ]
    },
    {
      title: 'Backend & Banco de Dados',
      skills: [
        { name: 'Node.js & Express', level: 80, icon: 'bi bi-server' },
        { name: 'NestJS', level: 70, icon: 'bi bi-cpu' },
        { name: 'PostgreSQL & MySQL', level: 78, icon: 'bi bi-database' },
        { name: 'MongoDB', level: 75, icon: 'bi bi-database-fill' }
      ]
    },
    {
      title: 'Ferramentas & Metodologias',
      skills: [
        { name: 'Git & GitHub', level: 90, icon: 'bi bi-git' },
        { name: 'Docker', level: 70, icon: 'bi bi-box-seam' },
        { name: 'Clean Code & MVC', level: 85, icon: 'bi bi-code-square' },
        { name: 'Scrum & Agile', level: 80, icon: 'bi bi-people' }
      ]
    }
  ],
  projects: [
    {
      title: 'E-Commerce para Negócio Local',
      description: 'Plataforma de catálogo de produtos online com carrinho de compras interativo e fechamento de pedidos integrado diretamente com o WhatsApp do vendedor.',
      longDescription: 'Desenvolvido para um comércio local que necessitava digitalizar seu catálogo de produtos. A aplicação conta com busca inteligente, filtros por categoria, carrinho persistente no navegador e geração de mensagem estruturada para envio de pedidos via WhatsApp.',
      image: 'assets/project1.jpg',
      technologies: ['Angular', 'TypeScript', 'Vanilla CSS', 'Local Storage'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://github.com',
      features: [
        'Catálogo de produtos responsivo com imagens otimizadas',
        'Carrinho de compras interativo com cálculo automático',
        'Integração simples e direta com a API do WhatsApp',
        'Design moderno com suporte a modo escuro'
      ]
    },
    {
      title: 'SaaS de Gestão de Ordens de Serviço',
      description: 'Sistema web para prestadores de serviços gerenciarem clientes, orçamentos, ordens de serviço e status de entrega.',
      longDescription: 'Plataforma criada para pequenos prestadores de serviço (assistências técnicas, marcenarias, consultores) controlarem suas ordens de serviço. Inclui geração de PDF de orçamentos, dashboard de faturamento mensal e painel do cliente para acompanhar o progresso.',
      image: 'assets/project2.jpg',
      technologies: ['Angular', 'Node.js', 'PostgreSQL', 'Express'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://github.com',
      features: [
        'Autenticação segura de usuários (JWT)',
        'Dashboard financeiro e de status de ordens',
        'Geração e exportação de orçamentos em PDF',
        'Envio de alertas por e-mail para clientes'
      ]
    },
    {
      title: 'Dashboard Financeiro Pessoal',
      description: 'Aplicação web interativa para controle de finanças pessoais, com gráficos dinâmicos de receitas, despesas e categorização inteligente.',
      longDescription: 'Um gerenciador financeiro que ajuda usuários a controlarem seus gastos mensais. Possibilita importação de extratos bancários, criação de metas de economia e exibição de gráficos interativos de pizza e barras para análise de despesas.',
      image: 'assets/project3.jpg',
      technologies: ['Angular', 'Chart.js', 'TypeScript', 'CSS Grid'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://github.com',
      features: [
        'Gráficos dinâmicos e interativos de gastos (Chart.js)',
        'Filtros avançados por categoria, tags e datas',
        'Definição e acompanhamento de metas financeiras',
        'Design minimalista com transições suaves'
      ]
    }
  ],
  timeline: [
    {
      period: '2024 - Presente',
      title: 'Desenvolvedor Full-Stack Freelancer',
      companyOrInstitution: 'Autônomo',
      description: 'Desenvolvimento de websites sob medida, landing pages de alta conversão, e-commerces integrados com WhatsApp e sistemas web de gestão simplificada. Foco em arquitetura escalável e design moderno.',
      type: 'freelance'
    },
    {
      period: '2023 - Presente',
      title: 'Bacharelado em Engenharia de Software',
      companyOrInstitution: 'Universidade',
      description: 'Estudo aprofundado em engenharia de requisitos, arquitetura de software, padrões de projeto (Design Patterns), testes de software (QA), banco de dados e metodologias ágeis de desenvolvimento.',
      type: 'education'
    },
    {
      period: '2025',
      title: 'Desenvolvedor de Software (Estágio)',
      companyOrInstitution: 'Tech Solutions Corp',
      description: 'Atuação na manutenção e desenvolvimento de novas funcionalidades em sistemas legados e criação de APIs RESTful usando Node.js. Participação ativa em reuniões diárias (Dailies) e sprints sob metodologia Scrum.',
      type: 'experience'
    }
  ]
};
