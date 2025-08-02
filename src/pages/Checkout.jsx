import { NavLink } from 'react-router-dom';
import styled from "styled-components";
import { CheckCircle, Home, ShoppingBag } from "@mui/icons-material";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";

const Content = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 20px;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const Wrapper = styled.div`
  background: white;
  padding: 3rem;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  text-align: center;
  max-width: 500px;
  width: 100%;
`;

const SuccessContent = styled.div`
  margin-bottom: 30px;
`;

const SuccessIcon = styled(CheckCircle)`
  color: #27ae60;
  font-size: 64px !important;
  margin-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 15px;
  font-weight: 700;
`;

const Message = styled.p`
  font-size: 18px;
  color: #5a6c7d;
  margin: 10px 0;
  line-height: 1.5;
`;

const OrderDetails = styled.div`
  background: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
  margin: 20px 0;
  text-align: left;
`;

const OrderTitle = styled.h3`
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 18px;
  font-weight: 600;
`;

const OrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 8px 0;
  color: #5a6c7d;
`;

const OrderTotal = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 2px solid #e9ecef;
  font-weight: 600;
  color: #2c3e50;
  font-size: 18px;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 30px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Button = styled(NavLink)`
  flex: 1;
  padding: 15px 25px;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-1px);
  }
`;

const PrimaryButton = styled(Button)`
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
  
  &:hover {
    background: linear-gradient(135deg, #2980b9, #1f5f8b);
  }
`;

const SecondaryButton = styled(Button)`
  background: white;
  color: #3498db;
  border: 2px solid #3498db;
  
  &:hover {
    background: #3498db;
    color: white;
  }
`;

const FooterLike = styled.div`
  margin-top: 30px;
  background: #e8f4fd;
  padding: 15px;
  border-radius: 8px;
  color: #5a6c7d;
  font-size: 14px;
  
  a {
    color: #3498db;
    text-decoration: none;
    font-weight: 600;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const Checkout = () => {
  const { items, getCartTotal, clearCart } = useCart();
  const cartTotal = getCartTotal();
  const shipping = cartTotal > 0 ? 100 : 0;
  const discount = cartTotal > 500 ? 90 : 0;
  const total = cartTotal + shipping - discount;

  useEffect(() => {
    // Clear cart after successful checkout
    clearCart();
  }, [clearCart]);

  return (
    <Content>
      <Wrapper>
        <SuccessContent>
          <SuccessIcon />
          <Title>Thank you!</Title>
          <Message>Your order has been placed successfully</Message>
          <Message>You should receive your items within 5-7 business days</Message>
        </SuccessContent>

        <OrderDetails>
          <OrderTitle>Order Summary</OrderTitle>
          <OrderItem>
            <span>Items ({items.length})</span>
            <span>₹{cartTotal}</span>
          </OrderItem>
          <OrderItem>
            <span>Shipping</span>
            <span>₹{shipping}</span>
          </OrderItem>
          <OrderItem>
            <span>Discount</span>
            <span>-₹{discount}</span>
          </OrderItem>
          <OrderTotal>
            <span>Total</span>
            <span>₹{total}</span>
          </OrderTotal>
        </OrderDetails>

        <ActionButtons>
          <PrimaryButton to="/home">
            <Home />
            Continue Shopping
          </PrimaryButton>
          <SecondaryButton to="/cart">
            <ShoppingBag />
            View Orders
          </SecondaryButton>
        </ActionButtons>

        <FooterLike>
          <p>
            Confirmation not received? 
            <NavLink to="/home"> Click here</NavLink> to return to main page
          </p>
        </FooterLike>
      </Wrapper>
    </Content>
  );
};

export default Checkout;