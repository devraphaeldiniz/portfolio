export const siteUrl = "https://www.devraphaeldiniz.com.br";
export const nomeEmpresa = "Raphael Diniz Consultoria de Software";
export const email = "devraphaeldiniz@gmail.com";

export function whatsapp(mensagem: string) {
  return `https://wa.me/5531971611211?text=${encodeURIComponent(mensagem)}`;
}

export type Exemplo = {
  slug: string;
  nome: string;
  texto: string;
  imagem: string;
  alt: string;
  demo: string;
};

export const exemplos: Record<string, Exemplo> = {
  compras: {
    slug: "gestao-compras-cotacoes",
    nome: "Sistema de compras e cotações",
    texto:
      "O produto chega ao estoque mínimo e entra sozinho na cotação. Os fornecedores recebem o convite por e-mail, mandam o preço, e o aprovador escolhe com tudo lado a lado.",
    imagem: "/projetos/compras-cotacoes/02-cotacao-detalhe.png",
    alt: "Tela do sistema de compras com as propostas dos fornecedores de uma cotação",
    demo: "https://compras-cotacoes.onrender.com",
  },
  locadora: {
    slug: "rentalcar",
    nome: "Site e painel de uma locadora de carros",
    texto:
      "O cliente escolhe o carro, vê o preço total e reserva pelo site. O dono acompanha agenda, preços e contratos no painel, sem dois clientes no mesmo carro.",
    imagem: "/projetos/astacar/01-home.jpg",
    alt: "Página inicial do site de aluguel de carros AstaCar",
    demo: "https://rentalcar-eight.vercel.app",
  },
};

export type Servico = {
  slug: string;
  nome: string;
  resumo: string;
  titulo: string;
  descricao: string;
  h1: string;
  lead: string;
  sinais: string[];
  entrega: { titulo: string; texto: string }[];
  exemplo?: keyof typeof exemplos;
  prova: string;
  perguntas: { p: string; r: string }[];
};

export const servicos: Servico[] = [
  {
    slug: "sistemas-sob-medida",
    nome: "Sistemas sob medida",
    resumo: "Compras, estoque, pedidos, agenda ou aprovação em um lugar só, do jeito que a sua empresa trabalha.",
    titulo: "Sistemas sob medida em Belo Horizonte e região",
    descricao:
      "Sistemas sob medida para empresas de Belo Horizonte e região, e a distância para todo o Brasil: compras, estoque, pedidos, agenda e aprovações.",
    h1: "Sistemas sob medida para empresas de Belo Horizonte e região",
    lead: "Quando a planilha tem dono, cópia e versão final 2, ela já virou um problema. Eu transformo esse controle em um sistema com login, histórico e regra clara.",
    sinais: [
      "Só uma pessoa sabe mexer na planilha",
      "Ninguém consegue dizer quem aprovou, nem quando",
      "O mesmo dado é digitado em dois ou três lugares",
      "O programa pronto que você paga não faz a parte principal",
    ],
    entrega: [
      { titulo: "Acesso por pessoa", texto: "Cada um entra com a própria senha e vê só o que precisa." },
      { titulo: "Regras do seu processo", texto: "Limite, aprovação e aviso funcionam como na sua empresa." },
      { titulo: "Histórico", texto: "Fica registrado quem fez, o que mudou e em que dia." },
      { titulo: "Uso no celular", texto: "Abre no navegador do computador e do telefone, sem instalar nada." },
    ],
    exemplo: "compras",
    prova: "Projeto próprio, criado a partir do trabalho que eu fazia como comprador. Está no ar para você testar.",
    perguntas: [
      { p: "Preciso trocar tudo de uma vez?", r: "Não. O mais seguro é começar pela parte que mais dá trabalho e deixar o resto como está até ela funcionar bem." },
      { p: "Dá para trazer os dados da planilha?", r: "Na maioria dos casos, sim. Eu olho a planilha antes e digo o que entra direto e o que precisa de limpeza." },
      { p: "E se já existir um programa pronto que resolva?", r: "Eu aviso. Se um programa pronto resolver por menos, ele é a melhor escolha." },
    ],
  },
  {
    slug: "automacao-e-integracao",
    nome: "Automação e integração",
    resumo: "Ligo o ERP, a planilha, o e-mail e o WhatsApp para o time parar de copiar e colar.",
    titulo: "Automação de processos e integração com ERP em BH",
    descricao:
      "Automação de tarefas e integração entre ERP, planilhas, e-mail e WhatsApp para empresas de Belo Horizonte e região, e a distância para todo o Brasil. Experiência com o Omie.",
    h1: "Automação de processos e integração com ERP em Belo Horizonte e região",
    lead: "Se alguém da sua equipe passa a manhã copiando dado de uma tela para outra, esse trabalho pode ser feito por um programa.",
    sinais: [
      "Cotação e cobrança enviadas uma a uma",
      "Relatório montado à mão toda semana",
      "Estoque baixo descoberto só quando o item acaba",
      "ERP pago, mas cercado de planilhas",
    ],
    entrega: [
      { titulo: "Leitura do ERP", texto: "O programa busca os dados pela ligação oficial do sistema, quando ela existe." },
      { titulo: "Avisos automáticos", texto: "E-mail ou WhatsApp saem na hora certa, com o texto que você aprovar." },
      { titulo: "Comparação pronta", texto: "Preço, prazo e quantidade chegam lado a lado para a decisão." },
      { titulo: "Registro de falhas", texto: "Se algo não for enviado, você fica sabendo." },
    ],
    prova:
      "Como comprador em uma empresa de geradores, criei uma automação ligada ao ERP Omie que achava os itens abaixo do mínimo, pedia cotação e comparava preço e prazo. Ela rodou por mais de um ano e poupava cerca de 3 horas nos dias mais cheios.",
    perguntas: [
      { p: "Funciona com o meu ERP?", r: "Depende de ele permitir a ligação com outros programas. Com o Omie eu já trabalhei. Nos outros, verifico antes de fechar o valor." },
      { p: "O WhatsApp pode bloquear o número?", r: "Pode, se houver envio em massa ou fora das regras. Eu uso o caminho oficial quando o volume pede e explico o custo antes." },
      { p: "Vou depender de você para sempre?", r: "Não. O código e os acessos ficam com a sua empresa." },
    ],
  },
  {
    slug: "criacao-de-sites",
    nome: "Sites e lojas virtuais",
    resumo: "Site rápido, que abre bem no celular, já preparado para o Google, e que leva o cliente até o seu WhatsApp.",
    titulo: "Criação de sites em Belo Horizonte e região",
    descricao:
      "Criação de sites e lojas virtuais para empresas de Belo Horizonte e região, e a distância para todo o Brasil. Site rápido e preparado para o Google.",
    h1: "Criação de sites para empresas de Belo Horizonte e região",
    lead: "Um site precisa responder três coisas em poucos segundos: o que você faz, onde atende e como falar com você. O resto vem depois.",
    sinais: [
      "O cliente só acha você por indicação",
      "O site atual demora a abrir no celular",
      "Reserva e pedido ainda são anotados na conversa",
      "Você não consegue mudar nada sem pagar alguém",
    ],
    entrega: [
      { titulo: "Texto que explica", texto: "Escrevo com você as páginas dos serviços, em linguagem de cliente." },
      { titulo: "Base para o Google", texto: "Títulos, endereço das páginas, mapa do site e velocidade prontos desde o início." },
      { titulo: "Pedido ou reserva", texto: "Se fizer sentido, o cliente escolhe, paga ou agenda no próprio site." },
      { titulo: "Domínio no seu nome", texto: "O endereço do site é da sua empresa, não meu." },
    ],
    exemplo: "locadora",
    prova: "Projeto próprio, no ar como demonstração, com pagamento em modo de teste.",
    perguntas: [
      { p: "Você garante o primeiro lugar no Google?", r: "Não, e desconfie de quem garante. Eu entrego o site bem preparado; a posição depende também da concorrência, do conteúdo e do tempo." },
      { p: "O site tem mensalidade?", r: "Hospedagem e domínio podem ter custo, pago direto a quem fornece. Eu mostro esses valores antes de você decidir." },
      { p: "Pode refazer o site que eu já tenho?", r: "Pode. Os endereços das páginas antigas são mantidos ou redirecionados, para você não perder o que já aparece no Google." },
    ],
  },
  {
    slug: "teste-de-seguranca",
    nome: "Teste de software e segurança",
    resumo: "Testo sistemas, sites e aplicativos em qualquer linguagem: o que falha, o que trava e se um cliente vê os dados de outro.",
    titulo: "Teste de software e segurança em BH e todo o Brasil",
    descricao:
      "Teste de funcionamento e segurança para sistemas, sites e aplicativos, em qualquer linguagem ou feitos com IA. Relatório claro. BH e todo o Brasil.",
    h1: "Teste de software e segurança, seja qual for a linguagem",
    lead: "Seu sistema pode funcionar bem e, mesmo assim, travar no dia mais cheio ou mostrar dado de um cliente para outro. Eu testo como quem usa e como quem tenta burlar, tenha ele sido feito por uma equipe, por uma pessoa ou com inteligência artificial.",
    sinais: [
      "O sistema vai receber dados reais pela primeira vez",
      "Foi feito com ferramenta de inteligência artificial, sem revisão",
      "Empresas diferentes usam o mesmo sistema",
      "Ninguém testou o que acontece com muitos registros",
    ],
    entrega: [
      { titulo: "Funcionamento", texto: "Percorro as telas e os caminhos principais, no computador e no celular, e anoto o que falha." },
      { titulo: "Separação dos dados", texto: "Tento ver, mudar e apagar o que é de outra conta, com autorização e dados fictícios." },
      { titulo: "Entrada e senha", texto: "Confiro login, convite, troca de senha e segunda etapa." },
      { titulo: "Volume", texto: "Vejo como o sistema se comporta com milhares de registros." },
      { titulo: "Relatório claro", texto: "O que importa primeiro, por quê e como corrigir, sem linguagem técnica na abertura." },
    ],
    prova:
      "Em dezembro de 2026, validei um sistema jurídico usado por várias empresas: 29 rotas, permissões de 48 tabelas e mais de 60 tentativas controladas de acesso indevido. O nome do cliente é confidencial.",
    perguntas: [
      { p: "Precisa ser feito em alguma linguagem específica?", r: "Não. Testo o sistema funcionando, então a linguagem e o jeito como ele foi feito não impedem o trabalho. Antes do valor, eu olho o sistema e digo o que dá para testar." },
      { p: "Você mexe no sistema que está no ar?", r: "Só se houver combinação por escrito. O normal é testar em uma cópia, com dados fictícios." },
      { p: "Isso garante que o sistema é seguro?", r: "Nenhum teste garante isso. Ele reduz o risco e mostra o que corrigir primeiro." },
      { p: "A correção está incluída?", r: "Ela é orçada à parte, depois do relatório, para você decidir quem corrige." },
    ],
  },
];

const cidadesAtendidas = [
  "Belo Horizonte", "Vespasiano", "Nova Lima", "Sete Lagoas", "Contagem", "Betim", "Ribeirão das Neves", "Santa Luzia",
  "Lagoa Santa", "Pedro Leopoldo", "Matozinhos", "Sabará", "Ibirité", "Brumadinho", "Itabirito",
];

export const areaAtendida = [
  ...cidadesAtendidas.map((nome) => ({ "@type": "City", name: `${nome}, MG` })),
  { "@type": "Country", name: "Brasil" },
];

export type Cidade = {
  slug: string;
  nome: string;
  titulo: string;
  descricao: string;
  h1: string;
  lead: string;
  situacoes: { titulo: string; texto: string; servico: string }[];
  atendimento: string;
};

export const cidades: Cidade[] = [
  {
    slug: "belo-horizonte",
    nome: "Belo Horizonte",
    titulo: "Desenvolvedor de sistemas e sites em Belo Horizonte",
    descricao:
      "Desenvolvedor em Belo Horizonte para sistemas sob medida, automação e sites. Você fala direto com quem faz, com proposta por escrito.",
    h1: "Desenvolvedor de sistemas e sites em Belo Horizonte",
    lead: "Em BH não falta agência. O que costuma faltar é alguém que entenda a rotina da empresa antes de falar de tecnologia. É por aí que eu começo.",
    situacoes: [
      { titulo: "Comércio e distribuição", texto: "Estoque mínimo, cotação com fornecedores e pedido aprovado por quem deve aprovar.", servico: "sistemas-sob-medida" },
      { titulo: "Escritórios e prestadores de serviço", texto: "Cadastro, prazo e documento em um lugar só, com acesso separado por cliente.", servico: "sistemas-sob-medida" },
      { titulo: "Quem está lançando um aplicativo", texto: "Teste antes de receber o primeiro cliente de verdade, com relatório do que corrigir.", servico: "teste-de-seguranca" },
    ],
    atendimento: "Estou em Vespasiano, na região metropolitana. A conversa começa pelo WhatsApp ou por vídeo, e a visita é combinada quando ajuda a entender o processo.",
  },
  {
    slug: "nova-lima",
    nome: "Nova Lima",
    titulo: "Criação de sites e sistemas em Nova Lima, MG",
    descricao:
      "Criação de sites, agendamento online e sistemas sob medida para empresas de Nova Lima, MG. Atendimento direto com o desenvolvedor.",
    h1: "Criação de sites e sistemas em Nova Lima",
    lead: "Quem procura um serviço em Nova Lima compara pelo celular antes de chamar. O site precisa explicar bem, abrir rápido e deixar o próximo passo claro.",
    situacoes: [
      { titulo: "Clínicas, estúdios e consultórios", texto: "Página para cada serviço e pedido de horário sem troca de dez mensagens.", servico: "criacao-de-sites" },
      { titulo: "Condomínios e administradoras", texto: "Reserva de espaço, aviso e votação com registro de quem fez o quê.", servico: "sistemas-sob-medida" },
      { titulo: "Restaurantes, turismo e eventos", texto: "Reserva pelo site, com limite de vagas respeitado mesmo quando dois clientes clicam juntos.", servico: "criacao-de-sites" },
    ],
    atendimento: "O trabalho é feito a distância, com reuniões por vídeo e entregas em partes que você testa. Visita em Nova Lima, quando fizer diferença, é combinada antes.",
  },
  {
    slug: "sete-lagoas",
    nome: "Sete Lagoas",
    titulo: "Automação, sistemas e sites em Sete Lagoas, MG",
    descricao:
      "Automação de compras e estoque, integração com ERP, sistemas e sites para empresas de Sete Lagoas, MG. Feito por quem já trabalhou com compras e logística.",
    h1: "Automação, sistemas e sites em Sete Lagoas",
    lead: "Na indústria e na logística, a falta de um item para o dia inteiro. Já trabalhei com compras, transporte e oficina, então conheço esse problema do lado de quem precisa resolver.",
    situacoes: [
      { titulo: "Indústria e manutenção", texto: "Peça abaixo do mínimo vira cotação sozinha, antes de a máquina parar.", servico: "automacao-e-integracao" },
      { titulo: "Transportadoras", texto: "Veículo, motorista, prazo e ocorrência acompanhados sem planilha paralela.", servico: "sistemas-sob-medida" },
      { titulo: "Fornecedores da região", texto: "Site com o que você fornece, para ser encontrado por quem compra.", servico: "criacao-de-sites" },
    ],
    atendimento: "Estou em Vespasiano, entre Belo Horizonte e Sete Lagoas. Começamos por WhatsApp ou vídeo e combinamos a visita se for preciso ver a operação de perto.",
  },
];
