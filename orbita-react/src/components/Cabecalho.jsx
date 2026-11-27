import React from "react";
export default function Cabecalho({ quantidade, aoAbrirCarrinho }) {
  return (
    <>
      <div className="faixa">
        PRODUTOS ORGÂNICOS <span>React + PHP + MySQL</span>
      </div>
      <header className="cabecalho">
        <a className="marca" href="/" aria-label="InovaTech início">
          <span className="simbolo">◉</span> InovaTech
          <span className="marca-pequena">tecnologia para o seu espaço</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="/apresentacao.html">Contato ↗</a>
          <a href="#catalogo">Explorar produtos</a>
          <button className="botao-carrinho" onClick={aoAbrirCarrinho}>
            Sacola <span>{quantidade}</span>
          </button>
        </nav>
      </header>
    </>
  );
}
