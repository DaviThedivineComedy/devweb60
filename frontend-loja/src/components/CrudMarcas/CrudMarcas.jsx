import { useEffect, useState } from "react";
import "./CrudMarcas.css";

const API = "http://localhost:4000/api/marcas";

export default function CrudMarcas() {
  const [list, setList] = useState([])
  const [Form, setForm] = useState({
    id: null,
    nome: "",
  })

  const emEdicao = Form.id !== null;

  useEffect(() => {
    async function carregarMarca() {
      const res = await fetch(API);
    const dados = await res.json();
    setList(dados || []);
    }
    carregarMarca();
  })

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({ id: null, nome: ""});
  }

  async function criarMarca() {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: Form.nome,
      }),
    });
    
    const novo = await res.json();

    if (!novo || !novo.id) {
      await carregarCategorias();
    } else {
      setList((antiga) => [novo, ...antiga]);
    }

    limparForm();
  }

  async function atualizarMarca() {
    const res = await fetch(`${API}/${Form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: Form.nome,
      }),
    });

    const atualizado = await res.json();

    if (!atualizado || !atualizado.id) {
      await carregarCategorias();
    } else {
      setList((itens) =>
        itens.map((c) => (c.id === atualizado.id ? atualizado : c))
      );
    }
    limparForm();
  }

  async function removerMarca(id) {
    const confirmar = window.confirm("Tem certeza que deseja remover esta Marca?");
    if (!confirmar) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });
    setList((itens) => itens.filter((c) => c.id !== id));
  }

  function iniciarEdicao(mar) {
    setForm(mar);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!Form.nome.trim()) {
      alert("Nome é obrigatório.");
      return;
    }
    if (emEdicao) atualizarMarca();
    else criarMarca();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Marcas</h2>
      <p className="crud__subtitle">CRUD simples de Marcas consumindo API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Nome *</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={Form.nome}
              onChange={handleChange}
              placeholder="Ex.: Logitec"
            />
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      {/* LISTA */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Nome</th>
            <th className="th">Ações</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr>
              <td className="td" colSpan={3}>— Nenhuma Marca cadastrada —</td>
            </tr>
          ) : (
            list.map((c) => (
              <tr key={c.id}>
                <td className="td">{c.nome}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(c)}>Editar</button>
                    <button className="btn btn-small" onClick={() => removerMarca(c.id)}>Remover</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
