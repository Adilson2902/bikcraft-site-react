import { useState } from 'react'
import Menu from '../../components/menu'
import Footer from '../../components/footer'
import Mapa from '../../assets/endereco-bikcraft.jpg'
import './contato.css'

export default function Contatos() {
  const [draft, setDraft] = useState('')
  function prepare(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const fields = ['Nome', 'E-mail', 'Telefone', 'Pedido']
    setDraft(fields.map(label => label + ' · ' + data.get(label)).join('\n'))
  }

  return <>
    <Menu />
    <main>
      <section className="introducao-interna interna_contato">
        <div className="container"><h1>Contato</h1><p>Planeje sua bicicleta</p></div>
      </section>
      <section className="contato_page container">
        <form className="grid-8 contato-form" onSubmit={prepare} onChange={() => setDraft('')}>
          <label htmlFor="nome">Nome</label>
          <input id="nome" name="Nome" autoComplete="name" required />
          <label htmlFor="email">E-mail</label>
          <input type="email" id="email" name="E-mail" autoComplete="email" required />
          <label htmlFor="telefone">Telefone (opcional)</label>
          <input type="tel" id="telefone" name="Telefone" autoComplete="tel" />
          <label htmlFor="espec">Modelo e especificações</label>
          <textarea id="espec" name="Pedido" required maxLength={1200} />
          <button type="submit" className="btn btn-preto">Preparar pedido</button>
          <p role="status">{draft ? 'Pedido pronto para copiar. Nenhum dado foi enviado.' : 'Gere um rascunho nesta página para enviar por e-mail.'}</p>
          {draft && <textarea aria-label="Texto do pedido" value={draft} readOnly onFocus={event => event.target.select()} />}
        </form>
        <div className="contato_dados grid-8">
          <h2>Fale com a Bikcraft</h2>
          <a href="tel:+5521982644557">+55 21 98264 4557</a>
          <a href="mailto:orcamento@bikcraft.com">orcamento@bikcraft.com</a>
          <span>Rua Ali Perto, Botafogo</span>
          <span>Rio de Janeiro, RJ</span>
        </div>
      </section>
      <div className="container contato-mapa"><img src={Mapa} alt="Mapa da oficina em Botafogo" /></div>
    </main>
    <Footer />
  </>
}
