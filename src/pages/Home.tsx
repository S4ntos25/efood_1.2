import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { restaurants } from '../data/restaurants';

const HomeContainer = styled.div`
  padding: 80px 0;
  background-color: #fff8f2;
`;

const RestaurantGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 48px 80px;
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 16px;
`;

const RestaurantCard = styled.div`
  background-color: white;
  border: 1px solid #e66767;
  position: relative;
  overflow: hidden;
`;

const RestaurantImage = styled.img`
  width: 100%;
  height: 217px;
  object-fit: cover;
  object-position: center center;
  border-radius: 8px 8px 0 0;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.02);
  }
`;

const RestaurantInfo = styled.div`
  padding: 8px;
`;

const RestaurantHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const RestaurantName = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: #e66767;
  margin: 0;
`;

const RestaurantRating = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  color: #e66767;
`;

const RestaurantDescription = styled.p`
  font-size: 14px;
  color: #4b4b4b;
  line-height: 22px;
  margin-bottom: 16px;
`;

const CuisineTag = styled.span`
  background-color: #e66767;
  color: white;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 700;
  position: absolute;
  top: 16px;
  right: 16px;
`;

const ViewButton = styled(Link)`
  background-color: #e66767;
  color: white;
  padding: 4px 6px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  display: inline-block;
  
  &:hover {
    background-color: #d45555;
  }
`;

const Home: React.FC = () => {
  return (
    <HomeContainer>
      <div className="container">
        <RestaurantGrid>
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id}>
              <CuisineTag>{restaurant.cuisine}</CuisineTag>
              <RestaurantImage 
                src={restaurant.image} 
                alt={restaurant.name}
              />
              <RestaurantInfo>
                <RestaurantHeader>
                  <RestaurantName>{restaurant.name}</RestaurantName>
                  <RestaurantRating>
                    {restaurant.rating}
                    <span>⭐</span>
                  </RestaurantRating>
                </RestaurantHeader>
                <RestaurantDescription>
                  {restaurant.description}
                </RestaurantDescription>
                <ViewButton to={`/restaurant/${restaurant.id}`}>
                  Saiba mais
                </ViewButton>
              </RestaurantInfo>
            </RestaurantCard>
          ))}
        </RestaurantGrid>
      </div>
    </HomeContainer>
  );
};

export default Home;