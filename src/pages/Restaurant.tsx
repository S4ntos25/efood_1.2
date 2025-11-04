import React from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { restaurants } from '../data/restaurants';
import { useCart } from '../context/CartContext';

const RestaurantContainer = styled.div`
  padding: 56px 0 120px 0;
  background-color: #fff8f2;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 16px;
`;

const ProductCard = styled.div`
  background-color: #e66767;
  color: white;
  padding: 8px;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 167px;
  object-fit: cover;
  object-position: center center;
  margin-bottom: 8px;
  border-radius: 8px;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
  }
`;

const ProductName = styled.h3`
  font-size: 16px;
  font-weight: 900;
  margin-bottom: 8px;
`;

const ProductDescription = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 8px;
`;

const ProductPrice = styled.p`
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 8px;
`;

const AddButton = styled.button`
  background-color: #ffebd9;
  color: #e66767;
  padding: 4px 7px;
  font-size: 14px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  width: 100%;
  
  &:hover {
    background-color: #f5d5b8;
  }
`;

const Restaurant: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  
  const restaurant = restaurants.find(r => r.id === Number(id));

  if (!restaurant) {
    return <div>Restaurante não encontrado</div>;
  }

  return (
    <RestaurantContainer>
      <div className="container">
        <ProductGrid>
          {restaurant.products.map((product) => (
            <ProductCard key={product.id}>
              <ProductImage 
                src={product.image} 
                alt={product.name}
              />
              <ProductName>{product.name}</ProductName>
              <ProductDescription>{product.description}</ProductDescription>
              <ProductPrice>R$ {product.price.toFixed(2).replace('.', ',')}</ProductPrice>
              <AddButton onClick={() => addToCart(product)}>
                Adicionar ao carrinho
              </AddButton>
            </ProductCard>
          ))}
        </ProductGrid>
      </div>
    </RestaurantContainer>
  );
};

export default Restaurant;