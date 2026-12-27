import './home.css'

import Menu from '../../components/menu'
import Introducao from '../../components/section_introducao'
import Produtos from '../../components/produtos'
import Portfolio from '../../components/portfolio'
import Qualidade from '../../components/qualidade'
import Footer from '../../components/footer'
function Home(){


    return(
        

        <>
            <Menu></Menu>
            <main>
            <Introducao />
            <Produtos></Produtos>
            <Portfolio></Portfolio>
            <Qualidade />
            </main>
            <Footer></Footer>
       </>
    )
}

export default Home
