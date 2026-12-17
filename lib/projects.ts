export type Category = 'Profissional' | 'Académico' | 'Criativo' | 'Pessoal';
export type Visual = 'sige' | 'codeviso' | 'fredemundus' | 'bala' | 'anchor' | 'music' | 'shift' | 'emcampo';

export type ProjectScreenshot = {
  src: string;
  title: string;
  group: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  eyebrow: string;
  category: Category;
  featured?: boolean;
  year: string;
  description: string;
  intro: string;
  role: string;
  stack: string[];
  visual: Visual;
  external?: string;
  externalLabel?: string;
  repository?: string;
  problem: string;
  approach: string;
  modules: string[];
  gallery?: ProjectScreenshot[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: 'sige-deall', number: '01', title: 'SIGE DEALL', eyebrow: 'FLAGSHIP · FULL-STACK SYSTEM',
    category: 'Profissional', featured: true, year: '2026', visual: 'sige',
    description: 'Sistema integrado de gestão de empreendimentos com módulos operacionais, permissões e processos empresariais numa plataforma centralizada.',
    intro: 'O projeto de maior dimensão que desenvolvi: um sistema web privado destinado à gestão integrada de empreendimentos, equipas, tarefas e operações.',
    role: 'Arquitetura e desenvolvimento full-stack',
    stack: ['Laravel 13', 'PHP 8.3+', 'Livewire 4', 'MySQL / MariaDB', 'Blade', 'Tailwind CSS', 'Vite'],
    problem: 'A necessidade de consolidar informação sobre empreendimentos, tarefas, documentos, fornecedores e operações financeiras numa única solução com acessos diferenciados.',
    approach: 'Desenvolvimento de uma aplicação Laravel modular, com Eloquent, interfaces Livewire, autenticação, permissões por perfil, páginas operacionais, relatórios e dashboards para diferentes funções.',
    modules: ['Empreendimentos e acompanhamento', 'Tarefas, planeamento e obra', 'Fornecedores, orçamentos, adjudicações e compras', 'Documentação e processos legais', 'Comercial e frações', 'Financeiro, autos e pagamentos', 'Riscos, reuniões e decisões', 'Relatórios, notificações e dashboard executivo', 'Autenticação e permissões por perfil'],
    note: 'Projeto privado. Não são divulgados capturas de ecrã, dados, código-fonte nem interfaces internas.'
  },
  {
    slug: 'codeviso', number: '02', title: 'CodeViso', eyebrow: 'FULL-STACK · CLIENT PLATFORM',
    category: 'Pessoal', year: '2026', visual: 'codeviso',
    description: 'Website e plataforma de gestão com backoffice, conteúdos, mensagens e portal dedicado a clientes.',
    intro: 'Projeto pessoal e profissional onde desenvolvi uma presença digital e uma aplicação de gestão que centraliza clientes, conteúdos e acompanhamento de projetos.',
    role: 'Conceção, interface e desenvolvimento full-stack',
    stack: ['PHP', 'MySQL / MariaDB', 'JavaScript', 'HTML', 'CSS', 'APIs', 'Autenticação'],
    problem: 'Criar uma solução integrada para apresentar serviços, receber contactos e permitir que clientes acompanhem projetos e consultem materiais.',
    approach: 'Desenvolvimento de uma API própria ligada a uma base de dados relacional e de interfaces distintas para visitantes, administração e clientes, com autenticação e gestão de sessões.',
    modules: ['Website público responsivo', 'Autenticação e sessões de utilizador', 'Dashboard de administração', 'Gestão e publicação de portfólio e novidades', 'Receção e organização de mensagens', 'Gestão de clientes e fases de projeto', 'Portal reservado ao cliente', 'Partilha de ficheiros e links', 'Aprovação de projetos'],
    gallery: [
      { src: '/images/codeviso/codeviso-01-home.webp', title: 'Homepage CodeViso', group: 'Website público' },
      { src: '/images/codeviso/codeviso-02-sobre.webp', title: 'Secção Sobre', group: 'Website público' },
      { src: '/images/codeviso/codeviso-03-contacto.webp', title: 'Página de contacto', group: 'Website público' },
      { src: '/images/codeviso/codeviso-04-portfolio.webp', title: 'Portfólio público', group: 'Website público' },
      { src: '/images/codeviso/codeviso-05-novidades.webp', title: 'Gestão de novidades', group: 'Administração' },
      { src: '/images/codeviso/codeviso-06-projetos.webp', title: 'Gestão de portfólio', group: 'Administração' },
      { src: '/images/codeviso/codeviso-07-mensagens.webp', title: 'Mensagens recebidas', group: 'Administração' },
      { src: '/images/codeviso/codeviso-08-clientes.webp', title: 'Gestão de clientes e fases', group: 'Administração' },
      { src: '/images/codeviso/codeviso-09-portal.webp', title: 'Portal do cliente', group: 'Portal do cliente' },
      { src: '/images/codeviso/codeviso-10-documentos.webp', title: 'Documentos partilhados', group: 'Portal do cliente' },
    ],
    note: 'Capturas reais do projeto CodeViso. Dados identificativos de terceiros foram ocultados para apresentação pública.'
  },
  {
    slug: 'fredemundus-residence', number: '03', title: 'Fredemundus Residence', eyebrow: 'REAL ESTATE · LANDING PAGE',
    category: 'Profissional', year: '2026', visual: 'fredemundus', external: 'https://fredemundus.pt/', externalLabel: 'Visitar website',
    description: 'Landing page de apresentação imobiliária, com identidade cuidada e enfoque na comunicação visual do empreendimento.',
    intro: 'Website de apresentação da Fredemundus Residence, orientado a comunicar visualmente o conceito e a identidade do empreendimento.',
    role: 'Desenvolvimento web e implementação visual',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Responsive Design'],
    problem: 'Apresentar um empreendimento residencial de forma clara, apelativa e adequada ao posicionamento da marca.',
    approach: 'Construção de uma landing page de leitura simples, com atenção à tipografia, hierarquia da informação, dispositivos móveis e identidade visual.',
    modules: ['Landing page de apresentação', 'Identidade visual em destaque', 'Layout responsivo', 'Hierarquia e organização do conteúdo'],
  },
  {
    slug: 'anchorpartners', number: '04', title: 'Anchor Partners', eyebrow: 'CLIENT WEBSITE · FRONT-END',
    category: 'Profissional', year: '2026', visual: 'anchor', external: 'https://anchorpartners.pt/', externalLabel: 'Visitar website',
    description: 'Website institucional para serviços de seguros e crédito, com layout responsivo, contactos e carrossel de parceiros.',
    intro: 'Redesign de uma presença web profissional com uma linguagem visual sóbria e navegação orientada aos serviços.',
    role: 'Web design e desenvolvimento front-end',
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    problem: 'Apresentar serviços e parceiros de uma forma organizada, acessível e consistente com o posicionamento da empresa.',
    approach: 'Definição de estrutura e componentes adaptáveis, com identidade em azul-marinho, secções de serviço, contactos e integração de mapas.',
    modules: ['Layout responsivo', 'Carrossel de parceiros', 'Contactos e mapas', 'Navegação e secções de serviços']
  },
  {
    slug: 'bala-certeira', number: '05', title: 'Bala Certeira', eyebrow: 'WEB EXPERIENCE · MULTIMEDIA',
    category: 'Criativo', year: '2026', visual: 'bala', external: 'https://curta-balacerteira.online/', externalLabel: 'Visitar website',
    description: 'Website cinematográfico para uma curta-metragem, com apresentação do projeto e documentação de produção.',
    intro: 'Uma experiência web que acompanha a identidade da curta-metragem e organiza materiais de pré-produção e produção.',
    role: 'Desenvolvimento web e multimédia em colaboração',
    stack: ['Web Design', 'Front-end', 'UI/UX', 'Multimédia'],
    problem: 'Reunir a curta, a sua apresentação e os documentos associados numa experiência digital coerente.',
    approach: 'Construção de uma identidade editorial ligada ao cinema e navegação para os diferentes materiais do projeto.',
    modules: ['Página de apresentação', 'Sinopse e conceito visual', 'Área de vídeo', 'Relatório', 'Storyboard', 'Guião técnico', 'Ficha técnica'],
  },
  {
    slug: 'music-player', number: '06', title: 'Music App', eyebrow: 'ANDROID · MOBILE APPLICATION',
    category: 'Académico', year: '2026', visual: 'music', repository: 'https://github.com/pedropacheco004/Music-APP',
    description: 'Aplicação Android desenvolvida em Kotlin, com biblioteca local, playlists, fila de reprodução e controlos multimédia.',
    intro: 'Projeto universitário com foco numa arquitetura Android organizada e reprodução de áudio em segundo plano.',
    role: 'Desenvolvimento Android / Kotlin',
    stack: ['Kotlin', 'Android Studio', 'Room', 'MVVM', 'Services'],
    problem: 'Gerir áudio e dados persistentes entre ecrãs, ciclos de vida de componentes e reprodução em background.',
    approach: 'Separação das responsabilidades através de ViewModels, Repository, Room e serviço de reprodução, com interface por fragments.',
    modules: ['Biblioteca e playlists', 'Importação de músicas locais', 'Persistência de dados com Room', 'Fila de reprodução', 'Reprodução em background', 'Notificações com controlos de áudio'],
  },
  {
    slug: 'shift', number: '07', title: 'SHIFT', eyebrow: 'WEB DOCUMENTARY · MULTIMEDIA',
    category: 'Académico', year: '2026', visual: 'shift', external: 'https://projetoshift.pt/', externalLabel: 'Visitar website',
    description: 'Web-documentário com conteúdo audiovisual, integração de vídeo, documentação e publicação online.',
    intro: 'Uma experiência digital que combina storytelling audiovisual com desenvolvimento e publicação web.',
    role: 'Desenvolvimento web e produção multimédia',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify', 'Cloudflare'],
    problem: 'Publicar conteúdos audiovisuais e materiais de produção numa experiência web estruturada.',
    approach: 'Criação do website, incorporação de vídeos, páginas documentais e configuração de domínio e DNS.',
    modules: ['Conteúdos em vídeo', 'Páginas de documentação', 'Metadados sociais', 'Domínio e DNS', 'Layout responsivo']
  },
  {
    slug: 'em-campo', number: '08', title: 'Em Campo', eyebrow: 'SPORTS COVERAGE · MULTIMEDIA',
    category: 'Académico', year: '2026', visual: 'emcampo', external: 'https://isla-emcampo.pt/', externalLabel: 'Visitar website',
    description: 'Cobertura multimédia dos eventos desportivos do ISLA Gaia, com uma plataforma web de galerias fotográficas organizadas por evento e jogo.',
    intro: 'Projeto académico da Licenciatura em Multimédia do ISLA Gaia dedicado à cobertura fotográfica e audiovisual das competições desportivas da instituição.',
    role: 'Produção multimédia e desenvolvimento web',
    stack: ['PHP', 'JavaScript', 'HTML', 'CSS', 'Multimédia'],
    problem: 'Valorizar e divulgar a atividade desportiva académica, registando os momentos mais relevantes das competições de futebol e voleibol.',
    approach: 'Produção de conteúdos fotográficos e audiovisuais, complementada por uma plataforma web com galeria organizada por eventos e jogos e um painel de administração para a equipa gerir e publicar os conteúdos.',
    modules: ['Cobertura fotográfica de futebol e voleibol', 'Produção audiovisual', 'Galeria organizada por eventos e jogos', 'Painel de administração', 'Gestão e publicação de conteúdos', 'Design gráfico']
  },
];

export const getProject = (slug: string) => projects.find(project => project.slug === slug);
