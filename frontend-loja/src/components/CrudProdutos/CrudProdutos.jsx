// src/pages/CrudProdutos.jsx
import { useEffect, useState } from "react";
import "./CrudProdutos.css";

const API_PRODUTOS = "http://localhost:4000/api/produtos";
const API_CATEGORIAS = "http://localhost:4000/api/categorias";
const API_MARCAS = "http://localhost:4000/api/marcas";

export default function CrudProdutos() {
  const [List, setList] = useState([])
  const [Categoria, setCategoria] = useState({})
  const [Marca, setMarca] = useState({})
  const [form, setForm] = useState({
    id: null,
    nome: "",
    descricao: "",
    categoria: "", //aqui vai o ID
    marca: "",
    preco: "",
    estoque: "",
  })

  const emEdicao = form.id !== null;

  

  async function carregarMarca(){
    const res = await fetch(API_MARCAS);
    const data = await res.json();
    setMarca(data || []);
  }
  
  async function carregarProdutos(){
    const res = await fetch(API_PRODUTOS)
    const dados = await res.json();
    setList(dados || []);
  }

  async function carregarCategoria(){
    const res = await fetch(API_CATEGORIAS);
    const data = await res.json();
    console.log(data)
    setCategoria( data || []);
  }

  useEffect(() => {
    console.log("cheguei aqui")
    carregarProdutos();
    carregarCategoria();
    carregarMarca();
  }, []);



  function handleChange(e){
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value}))
  }

  function limparForm(){
    setForm({ 
      id: null,
      nome: "",
      descricao: "",
      categoria: "",
      marca: "",
      preco: "",
      estoque: "",
    })
  }

  async function criarProduto() {
    const res = await fetch(API_PRODUTOS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
        categoria: Number(form.categoria),
        marca: Number(form.marca),
        preco: form.preco,
        estoque: form.estoque,
      })
    });

    const novo = await res.json();

    if (!novo || !novo.id){
      await carregarProdutos();
    }else{
      setList((antiga) => [novo, ...antiga]);
    }

    limparForm();
  }

  async function atualizarProduto(){
    const res = await fetch(`${API_PRODUTOS}/${form.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
        categoria: Number(form.categoria),
        marca: Number(form.marca),
        preco: form.preco,
        estoque: form.estoque,
      }),
    });

    const atualizado = await res.json();

    if (!atualizado || !atualizado.id){
      await carregarProdutos();
    } else {
      setList((itens) => 
        itens.map((c) => (c.id === atualizado.id? atualizado : c))
      )
    }
    limparForm();
  }

  async function removerProduto(){
    const confirmar = window.confirm("Tem certeza que deseja remover este produto?");
    if (!confirmar) return;

    await fetch(`${API_PRODUTOS}/${id}`, { method: "DELETE" });
    setList((itens) => itens.filter((c) => c.id !== id));
  }

  function iniciarEdicao(prod){
    setForm(prod);
  }

  function onSubmit(e){
    e.preventDefault();
    if (form.nome.trim()){
      alert("Nome é obrigatorio");
      return;
    }
    if(emEdicao) atualizarProduto();
    else criarProduto();
  }


  return (
    <>
      <div className="card crud">
        <h2 className="crud__title">Gestão de Produtos</h2>
        <p className="crud__subtitle"> Crud simples de produtos consumindo API.</p>

        <form onSubmit={onSubmit} className="crud__form">
          <div className="form-row">
            <div className="form-field">
              <label className="label">Nome *</label>
              <input
              className="input"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex: RTX5060"
              />
            </div>

            <div className="form-field">
              <label className="label">Descrição *</label>
              <input
              className="input"
              type="text"
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Placa de video da Nvidea"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="label">Categoria *</label>
              <select
              className="input"
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              >
                <option value="" disabled>
                  selecione uma Categoria
                </option>
                    {Categoria.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nome}
                      </option>
                    ))}
              </select>
            </div>
            <div className="form-field">
                <label className="lavel">Marca *</label>
                <select
                className="input"
                name="marca"
                value={form.marca}
                onChange={handleChange}
                >
                  <option value="" disabled>
                    selecione uma marca
                  </option>
                      {Marca.map((mar) => (
                        <option key={mar.id} value={mar.id}>
                          {mar.nome}
                        </option>
                      ))}
                </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label className="label">preco *</label>
              <input
              className="input"
              type="number"
              name="preco"
              value={form.preco}
              onChange={handleChange}
              placeholder="R$100,00"
              />
            </div>
            <div className="form-field">
              <label className="label"> estoque *</label>
              <input
              className="input"
              type="text"
              name="estoque"
              onChange={handleChange}
              placeholder="100 exemplares"
              />
            </div>
          </div>
          <div className="actions">
            <button type="submit" className="btn btn-primary">
              {emEdicao ? "Atualizar" : "Adcionar"}
            </button>
            <button type="button" onClick={limparForm} className="btn btn-ghost">
              Limpar
            </button>
          </div>
        </form>

        <table className="table">
          <thead>
            <tr>
              <th className="th">Nome</th>
              <th className="th">Descrição</th>
              <th className="th">Categoria</th>
              <th className="th">Marca</th>
              <th className="th">Preço</th>
              <th className="th">Estoque</th>
              <th className="th">Ações</th>
            </tr>
          </thead>
          <tbody>
            {List.length === 0 ? (
              <tr>
                <td className="td" colSpan={3}>— Nenhum produto cadastrado —</td>
              </tr>
            ) : (
              List.map((c) => (
                <tr key={c.id}>
                  <th className="th">{c.nome}</th>
                  <th className="th">{c.descricao}</th>
                  <th className="th">{c.categoria_nome || "—"}</th>
                  <th className="th">{c.marca_nome || "—"}</th>
                  <th className="th">{c.preco}</th>
                  <th className="th">{c.estoque}</th>
                  <th className="th">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(c)}>Editar</button>
                    <button className="btn btn-small" onClick={() => removerProduto(c)}></button>
                  </th>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
