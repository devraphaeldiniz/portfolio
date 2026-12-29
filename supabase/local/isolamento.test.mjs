// Tenta atravessar a separação entre clientes falando direto com o banco, sem passar pelas telas.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { anonimo, certo, criarUsuario, entrarComo, guardarDocumento, liberarAdmin, mestre, pdf } from "./base.mjs";

const marca = Date.now();
const emails = { a: `a-${marca}@exemplo.test`, b: `b-${marca}@exemplo.test`, admin: `adm-${marca}@exemplo.test`, solto: `s-${marca}@exemplo.test` };
const usuarios = {}, clientes = {}, projetos = {}, docs = {}, sessao = {};
const tabelas = ["clientes", "projetos", "etapas", "documentos"];

before(async () => {
  for (const k of Object.keys(emails)) usuarios[k] = await criarUsuario(emails[k]);
  liberarAdmin(usuarios.admin);
  for (const k of ["a", "b"]) {
    clientes[k] = await certo(mestre.from("clientes").insert({ usuario_id: usuarios[k], nome: `Cliente ${k}`, email: emails[k] }).select().single());
    projetos[k] = await certo(mestre.from("projetos").insert({ cliente_id: clientes[k].id, nome: `Projeto ${k}`, valor_centavos: 1000 }).select().single());
    await certo(mestre.from("etapas").insert({ projeto_id: projetos[k].id, titulo: `Etapa ${k}` }));
    docs[k] = await guardarDocumento(projetos[k].id, "contrato", `Contrato ${k}`, [`Contrato ${k}`]);
  }
  for (const k of Object.keys(emails)) sessao[k] = await entrarComo(emails[k]);
});

after(async () => {
  for (const k of ["a", "b"]) {
    await mestre.storage.from("documentos").remove([docs[k].caminho]);
    await mestre.from("documentos").delete().eq("projeto_id", projetos[k].id);
    await mestre.from("projetos").delete().eq("cliente_id", clientes[k].id);
    await mestre.from("clientes").delete().eq("id", clientes[k].id);
  }
  for (const id of Object.values(usuarios)) await mestre.auth.admin.deleteUser(id);
});

test("cada cliente lê somente o que é dele", async () => {
  for (const k of ["a", "b"]) {
    for (const t of tabelas) {
      const linhas = await certo(sessao[k].from(t).select("*"));
      assert.equal(linhas.length, 1, `${t} do cliente ${k}`);
    }
    assert.equal((await certo(sessao[k].from("projetos").select("id")))[0].id, projetos[k].id);
  }
});

test("pedir o registro do outro pelo identificador não devolve nada", async () => {
  assert.deepEqual(await certo(sessao.a.from("projetos").select("*").eq("id", projetos.b.id)), []);
  assert.deepEqual(await certo(sessao.a.from("documentos").select("*").eq("id", docs.b.id)), []);
  assert.deepEqual(await certo(sessao.a.from("clientes").select("*, projetos(*, documentos(*))").eq("id", clientes.b.id)), []);
});

test("arquivo: o dono baixa, os outros não", async () => {
  assert.ok((await certo(sessao.a.storage.from("documentos").download(docs.a.caminho))).size > 0);
  for (const s of [sessao.a, sessao.solto, anonimo()]) {
    assert.ok((await s.storage.from("documentos").download(docs.b.caminho)).error);
    assert.ok((await s.storage.from("documentos").createSignedUrl(docs.b.caminho, 60)).error);
  }
  const lista = await sessao.a.storage.from("documentos").list(projetos.b.id);
  assert.equal(lista.data?.length ?? 0, 0);
  const publico = await fetch(anonimo().storage.from("documentos").getPublicUrl(docs.b.caminho).data.publicUrl);
  assert.notEqual(publico.status, 200);
});

test("cliente não altera, não cria e não apaga nada, nem o que é dele", async () => {
  await sessao.a.from("projetos").update({ valor_centavos: 1 }).eq("id", projetos.a.id);
  await sessao.a.from("projetos").update({ valor_centavos: 1 }).eq("id", projetos.b.id);
  await sessao.a.from("clientes").update({ usuario_id: usuarios.a }).eq("id", clientes.b.id);
  await sessao.a.from("documentos").delete().eq("id", docs.a.id);
  assert.ok((await sessao.a.from("projetos").insert({ cliente_id: clientes.a.id, nome: "Invasor", valor_centavos: 0 })).error);
  assert.ok((await sessao.a.from("documentos").insert({ projeto_id: projetos.a.id, tipo: "outro", titulo: "Falso", caminho: docs.b.caminho + "x", tamanho: 1 })).error);
  assert.ok((await sessao.a.storage.from("documentos").upload(`${projetos.a.id}/x.pdf`, pdf(["x"]), { contentType: "application/pdf" })).error);
  await sessao.a.storage.from("documentos").remove([docs.a.caminho, docs.b.caminho]);
  for (const k of ["a", "b"]) {
    const p = await certo(mestre.from("projetos").select("*").eq("id", projetos[k].id).single());
    assert.equal(p.valor_centavos, 1000);
    assert.equal((await certo(mestre.from("clientes").select("*").eq("id", clientes[k].id).single())).usuario_id, usuarios[k]);
    assert.ok((await certo(mestre.storage.from("documentos").download(docs[k].caminho))).size > 0);
    assert.equal((await certo(mestre.from("documentos").select("id").eq("id", docs[k].id))).length, 1);
  }
});

test("quem não entrou, ou entrou sem ser cliente, não vê nada", async () => {
  for (const t of tabelas) {
    const r = await anonimo().from(t).select("*");
    assert.ok(r.error || r.data.length === 0, t);
    assert.deepEqual(await certo(sessao.solto.from(t).select("*")), []);
  }
});

test("ninguém vira administrador pela API", async () => {
  assert.equal(await certo(sessao.a.rpc("sou_admin")), false);
  assert.equal(await certo(sessao.admin.rpc("sou_admin")), true);
  assert.ok((await anonimo().rpc("sou_admin")).error);
  assert.ok((await sessao.a.schema("privado").from("administradores").insert({ usuario_id: usuarios.a })).error);
  assert.ok((await sessao.a.from("administradores").select("*")).error);
  await sessao.a.auth.updateUser({ data: { admin: true, role: "service_role" } });
  assert.equal(await certo(sessao.a.rpc("sou_admin")), false);
});

test("cadastro aberto está desligado", async () => {
  assert.ok((await anonimo().auth.signUp({ email: `novo-${marca}@exemplo.test`, password: `Teste-${marca}` })).error);
  await anonimo().auth.signInWithOtp({ email: `novo-${marca}@exemplo.test` });
  const { users } = await certo(mestre.auth.admin.listUsers({ perPage: 1000 }));
  assert.ok(!users.some((u) => u.email === `novo-${marca}@exemplo.test`));
});

test("administrador vê tudo; arquivo que não é PDF é recusado", async () => {
  assert.ok((await certo(sessao.admin.from("projetos").select("id").in("id", [projetos.a.id, projetos.b.id]))).length === 2);
  assert.ok((await sessao.admin.storage.from("documentos").upload(`${projetos.a.id}/x.html`, "<script>1</script>", { contentType: "text/html" })).error);
});

test("sair corta o acesso na hora, mesmo para quem copiou a sessão", async () => {
  const s = await entrarComo(emails.a);
  const { data } = await s.auth.getSession();
  const ler = () => fetch(`${process.env.SUPABASE_URL}/rest/v1/projetos?select=id`, {
    headers: { apikey: process.env.SUPABASE_PUBLISHABLE_KEY, authorization: `Bearer ${data.session.access_token}` },
  }).then((r) => r.json());
  assert.equal((await ler()).length, 1);
  await s.auth.signOut({ scope: "local" });
  assert.deepEqual(await ler(), []);
});

test("ninguém cria senha nem mexe no limite de tentativas pela API", async () => {
  const s = await entrarComo(emails.a);
  assert.ok((await s.auth.updateUser({ password: `Teste-${marca}` })).error);
  assert.ok((await anonimo().auth.signInWithPassword({ email: emails.a, password: `Teste-${marca}` })).error);
  for (const c of [s, anonimo()]) {
    assert.ok((await c.rpc("registrar_tentativa", { chaves: ["x"], limites: [1], janela: "1 hour" })).error);
  }
});

test("limite de tentativas vale também para pedidos simultâneos", async () => {
  const pedir = () => certo(mestre.rpc("registrar_tentativa", { chaves: [`teste-${marca}`], limites: [5], janela: "1 hour" }));
  const respostas = await Promise.all(Array.from({ length: 20 }, pedir));
  assert.equal(respostas.filter(Boolean).length, 5);
});
