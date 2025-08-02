import { Add, Remove, Delete } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

const Container = styled.div`
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
`;

const Wrapper = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-weight: 600;
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
  font-size: 32px;
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
`;

const TopButton = styled.button`
  padding: 12px 20px;
  font-weight: 600;
  cursor: pointer;
  border: ${(props) => props.type === "filled" ? "none" : "2px solid #3498db"};
  background-color: ${(props) => props.type === "filled" ? "#3498db" : "transparent"};
  color: ${(props) => props.type === "filled" ? "white" : "#3498db"};
  border-radius: 8px;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: ${(props) => props.type === "filled" ? "#2980b9" : "#3498db"};
    color: white;
    transform: translateY(-1px);
  }
`;

const TopText = styled.span`
  text-decoration: underline;
  cursor: pointer;
  margin: 0px 10px;
  color: #7f8c8d;
  font-weight: 500;
`;

const TopTexts = styled.div`
  display: flex;
  align-items: center;
`;

const Bottom = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Info = styled.div`
  flex: 3;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const Product = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  padding: 20px;
  border: 1px solid #ecf0f1;
  border-radius: 8px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
  }
`;

const ProductDetail = styled.div`
  flex: 2;
  display: flex;
  gap: 15px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Image = styled.img`
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
`;

const Details = styled.div`
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
`;

const ProductName = styled.span`
  font-weight: 600;
  color: #2c3e50;
  font-size: 16px;
`;

const ProductId = styled.span`
  color: #7f8c8d;
  font-size: 14px;
`;

const PriceDetail = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
`;

const ProductAmountContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f8f9fa;
  padding: 8px 12px;
  border-radius: 8px;
`;

const ProductAmount = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #2c3e50;
  min-width: 30px;
  text-align: center;
`;

const ProductPrice = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #e74c3c;
`;

const RemoveButton = styled.button`
  background: #e74c3c;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    background: #c0392b;
  }
`;

const Hr = styled.hr`
  background-color: #ecf0f1;
  border: none;
  height: 1px;
  margin: 20px 0;
`;

const Summary = styled.div`
  flex: 1;
  border: 1px solid #ecf0f1;
  border-radius: 12px;
  padding: 20px;
  height: fit-content;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const SummaryTitle = styled.h1`
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 20px;
`;

const SummaryItem = styled.div`
  margin: 20px 0px;
  display: flex;
  justify-content: space-between;
  font-weight: ${(props) => props.type === "total" && "600"};
  font-size: ${(props) => props.type === "total" && "20px"};
  color: ${(props) => props.type === "total" ? "#2c3e50" : "#7f8c8d"};
`;

const SummaryItemText = styled.span``;

const SummaryItemPrice = styled.span`
  color: ${(props) => props.type === "total" ? "#e74c3c" : "inherit"};
  font-weight: ${(props) => props.type === "total" && "700"};
`;

const Button = styled.button`
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: 20px;
  
  &:hover {
    background: linear-gradient(135deg, #2980b9, #1f5f8b);
    transform: translateY(-1px);
  }
  
  &:disabled {
    background: #bdc3c7;
    cursor: not-allowed;
    transform: none;
  }
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #7f8c8d;
  
  h2 {
    margin-bottom: 20px;
    color: #2c3e50;
  }
`;

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const cartTotal = getCartTotal();
  const shipping = cartTotal > 0 ? 100 : 0;
  const discount = cartTotal > 500 ? 90 : 0;
  const total = cartTotal + shipping - discount;

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  if (items.length === 0) {
    return (
      <Container>
        <Navbar />
        <Wrapper>
          <Title>YOUR CART</Title>
          <EmptyCart>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <TopButton>
              <NavLink style={{ textDecoration: 'none', color: 'inherit' }} to="/home">
                CONTINUE SHOPPING
              </NavLink>
            </TopButton>
          </EmptyCart>
        </Wrapper>
        <Footer />
      </Container>
    );
  }

  return (
    <Container>
      <Navbar />
      <Wrapper>
        <Title>YOUR CART</Title>
        <Top>
          <TopButton>
            <NavLink style={{ textDecoration: 'none', color: 'inherit' }} to="/home">
              CONTINUE SHOPPING
            </NavLink>
          </TopButton>
          <TopTexts>
            <TopText>Shopping Bag ({items.length})</TopText>
          </TopTexts>
          <TopButton type="filled">
            <NavLink style={{ textDecoration: 'none', color: 'inherit' }} to="/checkout">
              CHECKOUT NOW
            </NavLink>
          </TopButton>
        </Top>
        <Bottom>
          <Info>
            {items.map((item) => (
              <div key={item.id}>
                <Product>
                  <ProductDetail>
                    <Image src={item.img} alt={item.title}/>
                    <Details>
                      <ProductName>
                        <b>Product:</b> {item.title}
                      </ProductName>
                      <ProductId>
                        <b>ID:</b> {item.id}
                      </ProductId>
                    </Details>
                  </ProductDetail>
                  <PriceDetail>
                    <ProductAmountContainer>
                      <Remove 
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        style={{ cursor: 'pointer', color: '#e74c3c' }}
                      />
                      <ProductAmount>{item.quantity}</ProductAmount>
                      <Add 
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        style={{ cursor: 'pointer', color: '#27ae60' }}
                      />
                    </ProductAmountContainer>
                    <ProductPrice>₹{item.amount * item.quantity}</ProductPrice>
                    <RemoveButton onClick={() => removeFromCart(item.id)}>
                      <Delete />
                      Remove
                    </RemoveButton>
                  </PriceDetail>
                </Product>
                <Hr />
              </div>
            ))}
          </Info>
          <Summary>
            <SummaryTitle>ORDER SUMMARY</SummaryTitle>
            <SummaryItem>
              <SummaryItemText>Subtotal</SummaryItemText>
              <SummaryItemPrice>₹{cartTotal}</SummaryItemPrice>
            </SummaryItem>
            <SummaryItem>
              <SummaryItemText>Estimated Shipping</SummaryItemText>
              <SummaryItemPrice>₹{shipping}</SummaryItemPrice>
            </SummaryItem>
            <SummaryItem>
              <SummaryItemText>Shipping Discount</SummaryItemText>
              <SummaryItemPrice>₹-{discount}</SummaryItemPrice>
            </SummaryItem>
            <SummaryItem type="total">
              <SummaryItemText>Total</SummaryItemText>
              <SummaryItemPrice type="total">₹{total}</SummaryItemPrice>
            </SummaryItem>
            <Button>
              <NavLink style={{ textDecoration: 'none', color: 'white' }} to="/checkout">
                Place Order
              </NavLink>
            </Button>
          </Summary>
        </Bottom>
      </Wrapper>
      <Footer />
    </Container>
  );
};

export default Cart;