import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { useCart } from '../context/CartContext';

const HeaderContainer = styled.header`
  background-color: #ffebd9;
  padding: 40px 0;
  position: relative;
`;

const HeaderContent = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const HeaderCentered = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 16px;
  text-align: center;
`;

const Logo = styled.h1`
  font-size: 36px;
  font-weight: 900;
  color: #e66767;
  margin: 0 0 138px 0;
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: #e66767;
  margin: 0;
  font-weight: 400;
  line-height: 21px;
`;

const CartLinkHome = styled(Link)`
  position: absolute;
  top: 16px;
  right: 16px;
  background-color: #e66767;
  color: #ffebd9;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  &:hover {
    background-color: #d45555;
  }
`;

const NavLink = styled(Link)`
  color: #e66767;
  font-size: 18px;
  font-weight: 900;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
`;

const Header: React.FC = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  if (isHomePage) {
    return (
      <HeaderContainer>
        <CartLinkHome to="/cart">
          {totalItems > 0 ? `${totalItems} produto(s) no carrinho` : 'Ver carrinho'}
        </CartLinkHome>
        <HeaderCentered>
          <Logo>EFOOD</Logo>
          <Subtitle>Viva experiências gastronômicas<br />no conforto da sua casa</Subtitle>
        </HeaderCentered>
      </HeaderContainer>
    );
  }

  return (
    <HeaderContainer>
      <HeaderContent>
        <NavLink to="/">Restaurantes</NavLink>
        <Logo style={{ margin: 0 }}>EFOOD</Logo>
        <NavLink to="/cart">
          {totalItems > 0 ? `${totalItems} produto(s) no carrinho` : '0 produto(s) no carrinho'}
        </NavLink>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;