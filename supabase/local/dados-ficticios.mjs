// Clientes inventados para ver a área funcionando: npm run cliente:dados
import { certo, criarUsuario, guardarDocumento, liberarAdmin, mestre } from "./base.mjs";

liberarAdmin(await criarUsuario("admin@exemplo.test"));

async function cliente(nome, email) {
  const usuario_id = await criarUsuario(email);
  return certo(mestre.from("clientes").insert({ usuario_id, nome, email }).select().single());
}

async function projeto(cliente_id, dados, etapas, documentos) {
  const p = await certo(mestre.from("projetos").insert({ cliente_id, ...dados }).select().single());
  for (const [titulo, detalhe, concluida_em] of etapas) {
    await certo(mestre.from("etapas").insert({ projeto_id: p.id, titulo, detalhe, concluida_em }));
  }
  for (const [tipo, titulo] of documentos) {
    await guardarDocumento(p.id, tipo, titulo, [titulo, "Documento de exemplo, com dados fictícios.", p.nome]);
  }
}

const padaria = await cliente("Padaria Trigo Fino", "padaria@exemplo.test");
await projeto(
  padaria.id,
  {
    nome: "Controle de encomendas",
    resumo: "Sistema para a equipe registrar encomendas, acompanhar a produção e avisar o cliente quando ficar pronto.",
    escopo: ["Cadastro de encomendas com data e hora de retirada", "Lista de produção do dia", "Aviso ao cliente pelo WhatsApp", "Treinamento da equipe por vídeo"],
    valor_centavos: 480000,
    situacao: "em_andamento",
    inicio: "2026-12-01",
    previsao: "2027-01-22",
  },
  [
    ["Conversa inicial e proposta", "Entendi como as encomendas são anotadas hoje e combinamos o que entra.", "2026-12-01"],
    ["Cadastro de encomendas", "Já dá para registrar, editar e cancelar uma encomenda.", "2026-12-12"],
    ["Lista de produção do dia", "A cozinha vê o que precisa sair, em ordem de horário.", "2026-12-23"],
    ["Aviso pelo WhatsApp", "O cliente recebe a mensagem quando a encomenda fica pronta.", null],
    ["Treinamento da equipe", "", null],
  ],
  [["orcamento", "Orçamento aprovado"], ["contrato", "Contrato assinado"], ["recibo", "Recibo da entrada"]],
);
await projeto(
  padaria.id,
  {
    nome: "Site com cardápio",
    resumo: "Página com cardápio, horário e botão de encomenda.",
    escopo: ["Página inicial com cardápio", "Botão para o WhatsApp"],
    valor_centavos: 150000,
    situacao: "entregue",
    inicio: "2026-09-03",
    previsao: "2026-09-20",
  },
  [["Página pronta", "", "2026-09-14"], ["Publicação do site", "O site está no ar no endereço da padaria.", "2026-09-18"]],
  [["contrato", "Contrato assinado"], ["recibo", "Recibo da entrada"], ["recibo", "Recibo final"]],
);

const oficina = await cliente("Oficina Boa Rota", "oficina@exemplo.test");
await projeto(
  oficina.id,
  {
    nome: "Testes do aplicativo de revisões",
    resumo: "Testes de segurança e funcionamento antes de abrir para os clientes.",
    escopo: ["Testes de acesso entre contas", "Testes de uso no Android", "Relatório com sugestões de correção"],
    valor_centavos: 160000,
    situacao: "combinado",
    inicio: null,
    previsao: null,
  },
  [["Contrato assinado", "", "2026-12-28"], ["Testes de acesso entre contas", "", null], ["Relatório final", "", null]],
  [["contrato", "Contrato assinado"]],
);

console.log("Pronto. Entre com admin@exemplo.test, padaria@exemplo.test ou oficina@exemplo.test.");
console.log("Os códigos chegam na caixa de e-mail local: http://127.0.0.1:54324");
