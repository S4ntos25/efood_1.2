import React, { useState } from 'react';
import styled from 'styled-components';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const DeliveryContainer = styled.div`
  padding: 56px 0 120px 0;
  background-color: #fff8f2;
  min-height: 100vh;
`;

const DeliveryContent = styled.div`
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 16px;
  display: grid;
  grid-template-columns: 1fr 344px;
  gap: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

const FormSection = styled.div`
  background-color: #ffebd9;
  padding: 32px;
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: #ffebd9;
  margin-bottom: 16px;
`;

const FormGroup = styled.div`
  margin-bottom: 8px;
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: #4b4b4b;
  margin-bottom: 8px;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px;
  border: 1px solid #e66767;
  background-color: #ffebd9;
  font-size: 14px;
  color: #4b4b4b;
  
  &:focus {
    outline: none;
    border-color: #d45555;
  }
`;

const InputRow = styled.div`
  display: grid;
  grid-template-columns: 155px 1fr;
  gap: 34px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

const OrderSummary = styled.div`
  background-color: #ffebd9;
  padding: 32px;
  height: fit-content;
`;

const OrderItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 16px;
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  margin-right: 8px;
`;

const ItemInfo = styled.div`
  flex: 1;
`;

const ItemName = styled.h4`
  font-size: 18px;
  font-weight: 900;
  color: #e66767;
  margin-bottom: 16px;
`;

const ItemPrice = styled.p`
  font-size: 14px;
  color: #e66767;
  margin: 0;
`;

const TotalPrice = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 700;
  color: #e66767;
  margin: 40px 0 16px 0;
`;

const FinishButton = styled.button`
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

interface DeliveryData {
  receiver: string;
  address: string;
  city: string;
  zipCode: string;
  number: string;
  complement?: string;
  cardName: string;
  cardNumber: string;
  cardCode: string;
  expiresMonth: string;
  expiresYear: string;
}

const Delivery: React.FC = () => {
  const { items, getTotalPrice } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<DeliveryData>({
    receiver: '',
    address: '',
    city: '',
    zipCode: '',
    number: '',
    complement: '',
    cardName: '',
    cardNumber: '',
    cardCode: '',
    expiresMonth: '',
    expiresYear: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const orderData = {
      products: items.map(item => ({
        id: item.id,
        price: item.price
      })),
      delivery: {
        receiver: formData.receiver,
        address: {
          description: formData.address,
          city: formData.city,
          zipCode: formData.zipCode,
          number: parseInt(formData.number),
          complement: formData.complement
        }
      },
      payment: {
        card: {
          name: formData.cardName,
          number: formData.cardNumber,
          code: parseInt(formData.cardCode),
          expires: {
            month: parseInt(formData.expiresMonth),
            year: parseInt(formData.expiresYear)
          }
        }
      }
    };

    try {
      const response = await fetch('https://api-ebac.vercel.app/api/efood/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const result = await response.json();
        navigate('/confirmation', { state: { orderData: result } });
      } else {
        alert('Erro ao processar pedido. Tente novamente.');
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro ao processar pedido. Tente novamente.');
    }
  };

  const isFormValid = () => {
    return formData.receiver && formData.address && formData.city && 
           formData.zipCode && formData.number && formData.cardName && 
           formData.cardNumber && formData.cardCode && formData.expiresMonth && 
           formData.expiresYear;
  };

  return (
    <DeliveryContainer>
      <DeliveryContent>
        <form onSubmit={handleSubmit}>
          <FormSection>
            <SectionTitle>Entrega</SectionTitle>
            <FormGroup>
              <Label htmlFor="receiver">Quem irá receber</Label>
              <Input
                type="text"
                id="receiver"
                name="receiver"
                value={formData.receiver}
                onChange={handleInputChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="address">Endereço</Label>
              <Input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="city">Cidade</Label>
              <Input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
              />
            </FormGroup>
            <InputRow>
              <FormGroup>
                <Label htmlFor="zipCode">CEP</Label>
                <Input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="number">Número</Label>
                <Input
                  type="text"
                  id="number"
                  name="number"
                  value={formData.number}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
            </InputRow>
            <FormGroup>
              <Label htmlFor="complement">Complemento (opcional)</Label>
              <Input
                type="text"
                id="complement"
                name="complement"
                value={formData.complement}
                onChange={handleInputChange}
              />
            </FormGroup>
          </FormSection>

          <FormSection style={{ marginTop: '32px' }}>
            <SectionTitle>Pagamento - Via cartão de crédito</SectionTitle>
            <FormGroup>
              <Label htmlFor="cardName">Nome no cartão</Label>
              <Input
                type="text"
                id="cardName"
                name="cardName"
                value={formData.cardName}
                onChange={handleInputChange}
                required
              />
            </FormGroup>
            <InputRow>
              <FormGroup>
                <Label htmlFor="cardNumber">Número do cartão</Label>
                <Input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="cardCode">CVV</Label>
                <Input
                  type="text"
                  id="cardCode"
                  name="cardCode"
                  value={formData.cardCode}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
            </InputRow>
            <InputRow>
              <FormGroup>
                <Label htmlFor="expiresMonth">Mês de vencimento</Label>
                <Input
                  type="text"
                  id="expiresMonth"
                  name="expiresMonth"
                  value={formData.expiresMonth}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="expiresYear">Ano de vencimento</Label>
                <Input
                  type="text"
                  id="expiresYear"
                  name="expiresYear"
                  value={formData.expiresYear}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
            </InputRow>
          </FormSection>
        </form>

        <OrderSummary>
          {items.map((item) => (
            <OrderItem key={`${item.id}-${item.restaurantId}`}>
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
            </OrderItem>
          ))}
          
          <TotalPrice>
            <span>Valor total</span>
            <span>R$ {getTotalPrice().toFixed(2).replace('.', ',')}</span>
          </TotalPrice>
          
          <FinishButton 
            onClick={handleSubmit}
            disabled={!isFormValid()}
          >
            Finalizar pedido
          </FinishButton>
        </OrderSummary>
      </DeliveryContent>
    </DeliveryContainer>
  );
};

export default Delivery;