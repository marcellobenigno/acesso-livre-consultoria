import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';

import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/solid.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';

import './style.css';

import Alpine from 'alpinejs';
import collapse from '@alpinejs/collapse';

Alpine.plugin(collapse);

const courseData = [
  {
    id: 'qgis', name: 'QGIS', category: 'SIG Desktop', logo: '/images/software/qgis.svg',
    summary: 'Produção cartográfica, análise de dados espaciais e recursos de um dos softwares de SIG mais completos.',
    topics: ['Elaboração de mapas temáticos', 'Dados vetoriais e raster', 'Layouts e cartografia', 'Complementos e plugins']
  },
  {
    id: 'grass', name: 'GRASS GIS', category: 'Análise espacial', logo: '/images/software/grass.svg',
    summary: 'Ferramentas para análise de dados raster e vetoriais, processamento de imagens e modelagem do território.',
    topics: ['Processamento de imagens de satélite', 'Modelagem hidrológica e de relevo', 'Álgebra de mapas raster', 'Integração com QGIS']
  },
  {
    id: 'postgis', name: 'PostgreSQL e PostGIS', category: 'Banco de dados', logo: '/images/software/postgresql.svg',
    summary: 'Armazenamento, consulta e gestão de dados espaciais em bancos de dados relacionais.',
    topics: ['Modelagem de dados espaciais', 'Consultas SQL espaciais', 'Índices espaciais e desempenho', 'Conexão com QGIS e WebGIS']
  },
  {
    id: 'python', name: 'Python e GeoDjango', category: 'Desenvolvimento WebGIS', logo: '/images/software/python.svg',
    summary: 'Desenvolvimento de aplicações web e integração de recursos geográficos com Python, Django e GeoDjango.',
    topics: ['Arquitetura WebGIS com Django', 'Modelos espaciais com GeoDjango', 'APIs GeoJSON e REST', 'Integração com mapas interativos']
  },
  {
    id: 'geoserver', name: 'GeoServer', category: 'Servidor de mapas', logo: '/images/software/geoserver.svg',
    summary: 'Publicação e compartilhamento de dados espaciais por serviços web e padrões abertos.',
    topics: ['Publicação de dados PostGIS e Shapefiles', 'Estilização com SLD', 'Configuração de usuários e segurança', 'Cache de mapas com GeoWebCache']
  },
  {
    id: 'leaflet', name: 'Leaflet.js', category: 'Mapas para web', logo: '/images/software/leaflet-icon.svg',
    summary: 'Criação de mapas interativos para navegadores, com integração a serviços e dados geográficos.',
    topics: ['Mapas interativos para navegadores', 'Serviços WMS e GeoJSON', 'Marcadores e janelas informativas', 'Interfaces para celular e tablet']
  }
].map((course) => ({
  ...course,
  whatsapp: `https://wa.me/5583988998853?text=${encodeURIComponent(`Olá! Tenho interesse no treinamento de ${course.name} da Acesso Livre Consultoria.`)}`
}));

Alpine.data('site', () => ({
  mobileMenuOpen: false,
  expandedCourse: null,
  activeProjectFilter: 'todos',
  modalImage: null,
  modalTitle: '',
  modalDesc: '',
  modalOpener: null,
  form: { nome: '', email: '', telefone: '', interesse: 'Sistema WebGIS', mensagem: '' },
  courses: courseData,
  projects: [
    {
      title: 'INSAqui – INSA', type: 'Produto · WebGIS',
      group: 'sistemas',
      image: '/images/otimizadas/insaqui-800.webp', large: '/images/otimizadas/insaqui.webp', imagePosition: 'object-left-top',
      alt: 'Tela do INSAqui: mapa do Nordeste com as ações dos projetos do INSA, painel de filtros e detalhes de uma ação',
      description: 'Plataforma que reúne em um mapa interativo as ações dos projetos do Instituto Nacional do Semiárido (INSA/MCTI). Permite buscar por projeto, ação ou município e filtrar por situação, estado e palavras-chave, além de consultar camadas como o limite do Semiárido.'
    },
    {
      title: 'SIGA – DER/PB', type: 'Projeto · WebGIS',
      group: 'sistemas',
      image: '/images/otimizadas/der-1-800.webp', large: '/images/otimizadas/der-1.webp',
      secondImage: '/images/otimizadas/der-2.webp',
      alt: 'Captura do SIGA, sistema de informações geográficas do DER da Paraíba',
      description: 'Sistema de informações geográficas aplicado ao planejamento rodoviário, ao monitoramento territorial e à gestão da malha viária do Departamento de Estradas de Rodagem da Paraíba.'
    },
    {
      title: 'DesertPB – INSA', type: 'Desenvolvimento e manutenção · WebGIS',
      group: 'sistemas',
      image: '/images/otimizadas/desertpb-800.webp', large: '/images/otimizadas/desertpb.webp',
      secondImage: '/images/otimizadas/desertpb-2.webp',
      alt: 'Tela do WebGIS DesertPB, com informações sobre vulnerabilidade à desertificação',
      description: 'Desenvolvimento e manutenção de toda a ferramenta: WebGIS do projeto de pesquisa do Instituto Nacional do Semiárido (INSA/MCTI) que monitora a vulnerabilidade à desertificação no semiárido paraibano, com índices de solo, vegetação, clima e manejo da terra.'
    },
    {
      title: 'SIG-MT', type: 'Desenvolvimento e manutenção · Gestão rural',
      group: 'sistemas',
      image: '/images/otimizadas/sigmt-800.webp', large: '/images/otimizadas/sigmt.webp',
      link: 'https://www.sigmt.com.br/',
      alt: 'Interface do SIG-MT para gestão e monitoramento de imóveis rurais',
      description: 'Sistema de monitoramento de imóveis rurais com imagens de satélite dos últimos cinco anos e consulta a dados abertos do CAR e do SIGEF. Também oferece suporte à análise de conformidade de laudos agronômicos conforme a ABNT NBR 14.653-3:2019.'
    },
    {
      title: 'SIG Iluminação Pública', type: 'Desenvolvimento e manutenção · Gestão urbana',
      group: 'sistemas',
      image: '/images/portfolio/atualizacoes/iluminacao-ilustrativa.svg', large: '/images/portfolio/atualizacoes/iluminacao-ilustrativa.svg',
      alt: 'Ilustração cartográfica de uma rede urbana e seus pontos de iluminação',
      description: 'Sistema voltado à avaliação dos ativos de iluminação pública e ao acompanhamento de reclamações, vistorias e manutenções, apoiando a gestão municipal desse serviço.'
    },
    {
      title: 'Sistema Efika · Zukk', type: 'Algoritmo espacial · Telecomunicações',
      group: 'sistemas',
      image: '/images/otimizadas/zukk-800.webp', large: '/images/otimizadas/zukk.webp',
      link: 'https://zukk.com.br/',
      alt: 'Mapa com áreas geográficas de caixas de fibra óptica dimensionadas de acordo com a demanda',
      description: 'A Acesso Livre Consultoria foi contratada para aprimorar o algoritmo de delimitação e dimensionamento de áreas de caixa de fibra óptica no Sistema Efika, utilizado pela Vivo. O resultado considera a distribuição geográfica da demanda.'
    },
    {
      title: 'WOF Engenharia', type: 'Parceria · SIG Urbano e Rural',
      group: 'sistemas',
      image: '/images/otimizadas/wof-800.webp', large: '/images/otimizadas/wof.webp',
      alt: 'Imagem dos sistemas SIG-Urbano e SIG-Rural desenvolvidos para WOF Engenharia',
      description: 'Desenvolvimento dos sistemas SIG-Urbano e SIG-Rural, com ferramentas integradas para georreferenciamento, cadastro territorial e planejamento urbano e rural.'
    },
    {
      title: 'OSMnx Routing & Isochrones', type: 'Plugin QGIS · Código aberto',
      group: 'plugins',
      image: '/images/otimizadas/plugin-osmnx-800.webp', large: '/images/otimizadas/plugin-osmnx.webp',
      secondImage: '/images/otimizadas/plugin-osmnx-2.webp',
      link: 'https://marcellobenigno.github.io/osmnx-routing-isochrones/pt-br/', linkLabel: 'Ver documentação',
      alt: 'Mapa de João Pessoa com isócronas de carro de 2, 4, 6 e 8 minutos a partir de um ponto',
      description: 'Baixa a malha viária do OpenStreetMap e calcula, dentro do QGIS, rotas que respeitam ruas de mão única e isócronas: as áreas alcançáveis em um certo tempo a partir de escolas, unidades de saúde ou qualquer ponto. Funciona localmente, sem serviço web nem chave de API.'
    },
    {
      title: 'TOPODATA Downloader', type: 'Plugin QGIS · Código aberto',
      group: 'plugins',
      image: '/images/otimizadas/plugin-topodata-800.webp', imagePosition: 'object-bottom', large: '/images/otimizadas/plugin-topodata.webp',
      secondImage: '/images/otimizadas/plugin-topodata-2.webp',
      link: 'https://marcellobenigno.github.io/topodata-downloader/pt-br/', linkLabel: 'Ver documentação',
      alt: 'Relevo sombreado da Paraíba com a grade de folhas TOPODATA e a área selecionada para download',
      description: 'Basta desenhar um retângulo no mapa para baixar os dados de relevo TOPODATA (INPE) das folhas que cruzam a área: altitude, declividade, orientação, forma de terreno e outros. Mostra antes quantos arquivos serão baixados e quanto ocupam.'
    }
  ],
  get visibleProjects() {
    return this.projects.filter((project) => this.activeProjectFilter === 'todos' || this.activeProjectFilter === project.group);
  },
  openModal(image, title, description) {
    this.modalOpener = document.activeElement;
    this.modalImage = image;
    this.modalTitle = title;
    this.modalDesc = description;
    document.body.classList.add('modal-open');
    this.$nextTick(() => this.$refs.modalClose?.focus());
  },
  closeModal() {
    if (!this.modalImage) return;
    this.modalImage = null;
    document.body.classList.remove('modal-open');
    this.$nextTick(() => this.modalOpener?.focus());
  },
  trapModalFocus(event) {
    if (event.key !== 'Tab') return;
    const controls = [...this.$refs.modal.querySelectorAll('button:not([disabled]), a[href]')];
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  },
  sendWhatsApp() {
    const message = [
      '*Contato via site — Acesso Livre Consultoria*',
      `*Nome:* ${this.form.nome || 'Não informado'}`,
      this.form.email && `*E-mail:* ${this.form.email}`,
      this.form.telefone && `*Telefone:* ${this.form.telefone}`,
      `*Interesse:* ${this.form.interesse}`,
      this.form.mensagem && `*Mensagem:* ${this.form.mensagem}`
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/5583988998853?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  },
  sendEmail() {
    const formElement = this.$refs.contactForm;
    if (!formElement?.reportValidity()) return;
    const subject = encodeURIComponent(`Contato pelo site — ${this.form.interesse}`);
    const body = encodeURIComponent(`Nome: ${this.form.nome}\nE-mail: ${this.form.email}\nTelefone: ${this.form.telefone}\nInteresse: ${this.form.interesse}\n\nMensagem:\n${this.form.mensagem}`);
    window.location.href = `mailto:acessolivre.tecnologia@gmail.com?subject=${subject}&body=${body}`;
  }
}));

window.Alpine = Alpine;
Alpine.start();
