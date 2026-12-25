import { useState } from 'react';
import CardProduto from './components/CardProduto.jsx';

export default function App() {
    const [adicionado, setAdicionado] = useState(false);

    function alternarAdicionado() {
        setAdicionado((valorAtual) => !valorAtual);
    }

    return (
        <main>
            <h1>Produtos</h1>
            <CardProduto
                nome="Cama acolchoada"
                preco={89.90}
                adicionado={adicionado}
                aoAlternar={alternarAdicionado}
            />
        </main>
    );
}