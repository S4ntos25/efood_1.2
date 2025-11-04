import React from 'react';
import styled from 'styled-components';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ConfirmationContainer = styled.div`
  padding: 56px 0 120px 0;
  background-color: #fff8f2;
  min-height: 100vh;
`;

const ConfirmationContent = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 16px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ConfirmationCard = styled.div`
  background-color: #e66767;
  color: #ffebd9;
  padding: 64px;
  max-width: 480px;
  width: 100%;
  text-align: left;

  @media (max-width: 768px) {
    padding: 32px;
    margin: 0 16px;
  }
`;

const Title = styled.h2`
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 16px;
  line-height: 1.4;
`;

const Description = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 1.4;
  margin-bottom: 24px;
`;

const InfoLabel = styled.span`
  font-weight: 700;
`;

const BackButton = styled.button`
  background-color: #ffebd9;
  color: #e66767;
  padding: 4px 7px;
  font-size: 14px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  
  &:hover {
    background-color: #f5d5a8;
  }
`;

interface OrderData {
  orderId: string;
}

const Confirmation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  
  const orderData = location.state?.orderData as OrderData;

  React.useEffect(() => {
    // Limpa o carrinho quando a confirmação é exibida
    clearCart();
  }, [clearCart]);

  const handleBackToHome = () => {
    navigate('/');
  };

  if (!orderData) {
    return (
      <ConfirmationContainer>
        <ConfirmationContent>
          <ConfirmationCard>
            <Title>Erro</Title>
            <Description>
              Não foi possível carregar os dados do pedido.
            </Description>
            <BackButton onClick={handleBackToHome}>
              Voltar ao início
            </BackButton>
          </ConfirmationCard>
        </ConfirmationContent>
      </ConfirmationContainer>
    );
  }

  return (
    <ConfirmationContainer>
      <ConfirmationContent>
        <ConfirmationCard>
          <Title>Pedido realizado - {orderData.orderId}</Title>
          <Description>
            Estamos felizes em informar que seu pedido já está em processo de preparação e, em breve, será entregue no endereço fornecido.
          </Description>
          <Description>
            Gostaríamos de ressaltar que nossos entregadores não estão autorizados a realizar cobranças extras.
          </Description>
          <Description>
            Lembre-se da importância de higienizar as mãos após o recebimento do pedido, garantindo assim sua segurança e bem-estar durante a refeição.
          </Description>
          <Description>
            <InfoLabel>Esperamos que desfrute de uma deliciosa e agradável experiência gastronômica. Bom apetite!</InfoLabel>
          </Description>
          <BackButton onClick={handleBackToHome}>
            Concluir
          </BackButton>
        </ConfirmationCard>
      </ConfirmationContent>
    </ConfirmationContainer>
  );
};

export default Confirmation;