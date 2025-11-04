import React from 'react';
import styled from 'styled-components';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartContainer = styled.div`
  padding: 56px 0 120px 0;
  background-color: #fff8f2;
  min-height: 100vh;
`;

const CartContent = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 16px;
`;

const CartTitle = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: #e66767;
  margin-bottom: 32px;
`;

const CartItem = styled.div`
  display: flex;
  background-color: #ffebd9;
  padding: 8px;
  margin-bottom: 16px;
  position: relative;
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  object-position: center center;
  margin-right: 8px;
  border-radius: 8px;
  flex-shrink: 0;
`;

const ItemInfo = styled.div`
  flex: 1;
`;

const ItemName = styled.h3`
  font-size: 18px;
  font-weight: 900;
  color: #e66767;
  margin-bottom: 16px;
`;

const ItemPrice = styled.p`
  font-size: 14px;
  font-weight: 400;
  color: #e66767;
  margin: 0;
`;

const RemoveButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: none;
  border: none;
  color: #e66767;
  font-size: 16px;
  cursor: pointer;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: #d45555;
  }
`;

const CartSummary = styled.div`
  margin-top: 40px;
  padding: 16px 8px;
  background-color: #ffebd9;
`;

const TotalPrice = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  font-weight: 700;
  color: #e66767;
  margin-bottom: 16px;
`;

const CheckoutButton = styled.button`
  width: 100%;
  background-color: #e66767;
  color: #ffebd9;
  padding: 4px 7px;
  font-size: 14px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  
  &:hover {
    background-color: #d45555;
  }
  
  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 40px;
  color: #4b4b4b;
`;

const Cart: React.FC = () => {
  const { items, removeFromCart, getTotalPrice } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <CartContainer>
        <CartContent>
          <CartTitle>Carrinho</CartTitle>
          <EmptyCart>
            <p>Seu carrinho está vazio</p>
          </EmptyCart>
        </CartContent>
      </CartContainer>
    );
  }

  const handleCheckout = () => {
    navigate('/delivery');
  };

  return (
    <CartContainer>
      <CartContent>
        <CartTitle>Carrinho</CartTitle>
        
        {items.map((item) => (
          <CartItem key={`${item.id}-${item.restaurantId}`}>
            <ItemImage src={item.image} alt={item.name} />
            <ItemInfo>
              <ItemName>{item.name}</ItemName>
              <ItemPrice>R$ {item.price.toFixed(2).replace('.', ',')}</ItemPrice>
              {item.quantity > 1 && (
                <p style={{ fontSize: '12px', color: '#666', margin: '4px 0 0 0' }}>
                  Quantidade: {item.quantity}
                </p>
              )}
            </ItemInfo>
            <RemoveButton onClick={() => removeFromCart(item.id)}>
              🗑️
            </RemoveButton>
          </CartItem>
        ))}
        
        <CartSummary>
          <TotalPrice>
            <span>Valor total</span>
            <span>R$ {getTotalPrice().toFixed(2).replace('.', ',')}</span>
          </TotalPrice>
          <CheckoutButton onClick={handleCheckout}>
            Continuar com a entrega
          </CheckoutButton>
        </CartSummary>
      </CartContent>
    </CartContainer>
  );
};

export default Cart;