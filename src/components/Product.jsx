import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { useCart } from "../context/CartContext";
import { AddShoppingCart, Star } from "@mui/icons-material";

const Card = styled.div`
    margin: 16px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    border-radius: 12px;
    width: 280px;
    background: white;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    overflow: hidden;
    
    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
    }
`;

const CardImg = styled.img`
    object-position: center;
    object-fit: cover;
    width: 100%;
    height: 200px;
    transition: transform 0.3s ease;
    
    &:hover {
        transform: scale(1.05);
    }
`;

const CardBody = styled.div`
    padding: 16px;
    color: #333;
`;

const CardTitle = styled.div`
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
    line-height: 1.4;
    color: #2c3e50;
    
    a {
        color: inherit;
        text-decoration: none;
        
        &:hover {
            color: #3498db;
        }
    }
`;

const CardText = styled.div`
    font-size: 18px;
    font-weight: 700;
    color: #e74c3c;
    margin-bottom: 8px;
`;

const RatingContainer = styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 16px;
    gap: 4px;
`;

const StarIcon = styled(Star)`
    color: #f39c12;
    font-size: 18px !important;
`;

const RatingText = styled.span`
    color: #7f8c8d;
    font-size: 14px;
    font-weight: 500;
`;

const Button = styled.button`
    width: 100%;
    background: linear-gradient(135deg, #3498db, #2980b9);
    border: none;
    color: white;
    padding: 12px 16px;
    text-align: center;
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
        background: linear-gradient(135deg, #2980b9, #1f5f8b);
        transform: translateY(-1px);
    }
    
    &:active {
        transform: translateY(0);
    }
    
    &:disabled {
        background: #bdc3c7;
        cursor: not-allowed;
        transform: none;
    }
`;

const StyledNavLink = styled(NavLink)`
  text-decoration: none;
  color: inherit;
`;

const Product = ({ item }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(item);
  };

  return (
    <Card>
      <CardImg src={item.img} alt={item.title}/>
      <CardBody>
        <CardTitle>
          <StyledNavLink to="/product" state={{ product: item }}>
            {item.title}
          </StyledNavLink>
        </CardTitle>
        <CardText>
          ₹{item.amount}
        </CardText>
        <RatingContainer>
          <StarIcon />
          <RatingText>{item.rating}</RatingText>
        </RatingContainer>
        <Button onClick={handleAddToCart}>
          <AddShoppingCart />
          Add to Cart
        </Button>
      </CardBody>
    </Card>
  );
};

export default Product;