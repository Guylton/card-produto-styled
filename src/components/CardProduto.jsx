import styled from 'styled-components';

const Cartao = styled.article`
    box-sizing: border-box;
    width: 100%;
    max-width: 26rem;
    padding: clamp(1.25rem, 5vw, 2rem);
    border: 1px solid #dce5df;
    border-radius: 1.25rem;
    background-color: white;
    box-shadow: 0 12px 30px rgb(24 46 37 / 8%);
`;

const NomeProduto = styled.h2`
    margin: 0;
    color: #182e25;
    font-size: clamp(1.35rem, 5vw, 1.65rem);
    line-height: 1.2;
    overflow-wrap: anywhere;
`;

const PrecoProduto = styled.p`
    margin: 0.75rem 0 1.25rem;
    color: #195537;
    font-size: 2rem;
    font-weight: 700;
    line-height: 1.1;
`;

const BotaoCarrinho = styled.button`
    box-sizing: border-box;
    width: 100%;
    min-height: 2.75rem;
    padding: 0.75rem 1rem;
    border: 0;
    border-radius: 0.75rem;
    background-color: ${({ $adicionado }) => ($adicionado ? '#198754' : '#6c757d')};
    color: white;
    font: inherit;
    font-weight: 600;
    cursor: pointer;

    &:focus-visible {
        outline: 2px solid #263a31;
        outline-offset: 3px;
    }
`;

const formatadorPreco = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
});

export default function CardProduto({ nome, preco, adicionado = false, aoAlternar }) {
    return (
        <Cartao>
            <NomeProduto>{nome}</NomeProduto>
            <PrecoProduto>{formatadorPreco.format(preco)}</PrecoProduto>
            <BotaoCarrinho
                type="button"
                $adicionado={adicionado}
                onClick={aoAlternar}
                aria-pressed={adicionado}
            >
                Adicionar ao carrinho
            </BotaoCarrinho>
        </Cartao>
    );
}