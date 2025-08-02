import {
    Facebook,
    Instagram,
    MailOutline,
    Phone,
    Pinterest,
    Room,
    Twitter,
    } from "@mui/icons-material";
import styled from "styled-components";
  
const Container = styled.div`
  display: flex;
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  padding: 40px 0;
  
  @media (max-width: 768px) {
    flex-direction: column;
    padding: 20px 0;
  }
`;
  
const Left = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0 40px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
    margin-bottom: 30px;
  }
`;
  
const Logo = styled.h1`
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #3498db;
`;
  
const Desc = styled.p`
  margin: 20px 0px;
  line-height: 1.6;
  color: #bdc3c7;
  font-size: 14px;
`;
  
const SocialContainer = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;
`;
  
const SocialIcon = styled.div`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  color: white;
  background: linear-gradient(135deg, #${(props) => props.color}, #${(props) => props.color}dd);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  }
`;
  
const Title = styled.h3`
  margin-bottom: 30px;
  font-size: 20px;
  font-weight: 600;
  color: #3498db;
`;
  
const Right = styled.div`
  flex: 1;
  padding: 0 40px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;
  
const ContactItem = styled.div`
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  color: #bdc3c7;
  font-size: 14px;
  
  svg {
    margin-right: 15px;
    color: #3498db;
  }
`;
  
const Payment = styled.img`
  width: 60%;
  margin-top: 20px;
  border-radius: 8px;
  
  @media (max-width: 768px) {
    width: 80%;
  }
`;

const Center = styled.div`
  flex: 1;
  padding: 0 40px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
    margin-bottom: 30px;
  }
`;

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const ListItem = styled.li`
  width: 50%;
  margin-bottom: 10px;
  color: #bdc3c7;
  cursor: pointer;
  transition: color 0.2s ease;
  
  &:hover {
    color: #3498db;
  }
`;
  
const Footer = () => {
  return (
    <Container>
      <Left>
        <Logo>ShopKart</Logo>
        <Desc>
          Your one-stop destination for premium fashion and lifestyle products. 
          We offer a curated collection of high-quality items at competitive prices. 
          Shop with confidence and style with ShopKart.
        </Desc>
        <SocialContainer>
          <SocialIcon color="3B5999">
            <Facebook />
          </SocialIcon>
          <SocialIcon color="E4405F">
            <Instagram />
          </SocialIcon>
          <SocialIcon color="55ACEE">
            <Twitter />
          </SocialIcon>
          <SocialIcon color="E60023">
            <Pinterest />
          </SocialIcon>
        </SocialContainer>
      </Left>
      
      <Center>
        <Title>Useful Links</Title>
        <List>
          <ListItem>Home</ListItem>
          <ListItem>Cart</ListItem>
          <ListItem>Men's Fashion</ListItem>
          <ListItem>Women's Fashion</ListItem>
          <ListItem>Accessories</ListItem>
          <ListItem>My Account</ListItem>
          <ListItem>Order Tracking</ListItem>
          <ListItem>Wishlist</ListItem>
          <ListItem>Terms</ListItem>
        </List>
      </Center>
      
      <Right>
        <Title>Contact</Title>
        <ContactItem>
          <Room /> VIT Vellore, Katpadi, Vellore
        </ContactItem>
        <ContactItem>
          <Phone /> +91 999 99 99 999
        </ContactItem>
        <ContactItem>
          <MailOutline /> support@shopkart.com
        </ContactItem>
        <Payment src="https://i.ibb.co/Qfvn4z6/payment.png" alt="Payment methods" />
      </Right>
    </Container>
  );
};
  
export default Footer;