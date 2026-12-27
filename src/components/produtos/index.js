import './product.css'
import Produto from '../../assets/produtos/passeio.svg'
import Esporte from '../../assets/produtos/esporte.svg'
import Retro from '../../assets/produtos/retro.svg'
import { Link } from 'react-router-dom'
function Produtos(){

    return(
        <section className="produtos produtos_container container">
            <h2 className="subtitulo">Produtos</h2>

            <ul className="produtos_lista">
                <li className="grid-1-3">
                    <div className="produtos_icones">
                    <img src={Produto} alt="bikcraft passeio"></img>
                    </div>
                    <h3>Passeio</h3>
                    <p>Da padaria ao parque, uma opção confortável para trajetos urbanos.</p>
                </li>

                <li className="grid-1-3">
                <div className="produtos_icones">
                    <img src={Esporte} alt="Esportes"></img>
                    </div>
                    <h3>Esporte</h3>
                    <p>Para quem gosta de ganhar ritmo nos treinos e explorar novas rotas.</p>
                </li>
                <li className="grid-1-3">
                <div className="produtos_icones">
                    <img src={Retro} alt="Retro"></img>
                    </div>
                    <h3>Retro</h3>
                    <p>Linhas clássicas e detalhes que remetem às primeiras bicicletas.</p>
                </li>
            </ul>
            <div className="call">
                <p>Conheça os detalhes de cada modelo. </p>
                <Link to="/produtos" className="btn btn-preto">Produtos</Link>
            </div>
        </section>
    )

}


export default Produtos
