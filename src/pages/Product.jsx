import { Add, Remove, Star, ShoppingCart } from "@mui/icons-material";
import styled from "styled-components";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const Container = styled.div`
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
`;

const Wrapper = styled.div`
  padding: 40px;
  display: flex;
  max-width: 1200px;
  margin: 0 auto;
  gap: 40px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    padding: 20px;
  }
`;

const ImgContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
`;

const Image = styled.img`
  width: 100%;
  max-width: 500px;
  height: 500px;
  object-fit: cover;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.02);
  }
  
  @media (max-width: 768px) {
    height: 300px;
  }
`;

const InfoContainer = styled.div`
  flex: 1;
  padding: 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  font-weight: 700;
  font-size: 28px;
  color: #2c3e50;
  margin-bottom: 20px;
  line-height: 1.3;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
`;

const StarIcon = styled(Star)`
  color: #f39c12;
  font-size: 20px !important;
`;

const RatingText = styled.span`
  color: #7f8c8d;
  font-weight: 500;
`;

const Desc = styled.p`
  margin: 20px 0px;
  line-height: 1.6;
  color: #5a6c7d;
  font-size: 16px;
`;

const Price = styled.span`
  font-weight: 700;
  font-size: 32px;
  color: #e74c3c;
  display: block;
  margin: 20px 0;
`;

const FilterContainer = styled.div`
  width: 100%;
  margin: 30px 0px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Filter = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const FilterTitle = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  min-width: 60px;
`;

const FilterColor = styled.div`
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background-color: ${(props) => props.color};
  margin: 0px 5px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.2s ease;
  
  &:hover {
    transform: scale(1.1);
    border-color: #3498db;
  }
`;

const FilterSize = styled.select`
  margin-left: 10px;
  padding: 8px 12px;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const FilterSizeOption = styled.option``;

const AddContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 30px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const AmountContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  background: #f8f9fa;
  padding: 10px 15px;
  border-radius: 8px;
`;

const Amount = styled.span`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 2px solid #3498db;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #2c3e50;
  background: white;
`;

const Button = styled.button`
  padding: 15px 30px;
  border: none;
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
  cursor: pointer;
  font-weight: 600;
  font-size: 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
  flex: 1;
  justify-content: center;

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

const StyledIcon = styled.div`
  cursor: pointer;
  color: #3498db;
  transition: all 0.2s ease;
  
  &:hover {
    color: #2980b9;
    transform: scale(1.1);
  }
`;

const SuccessMessage = styled.div`
  background: #d4edda;
  color: #155724;
  padding: 12px;
  border-radius: 8px;
  margin-top: 15px;
  text-align: center;
  font-weight: 500;
`;

const Product = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("black");
  const [showSuccess, setShowSuccess] = useState(false);
  const { addToCart } = useCart();
  
  const product = location.state?.product || {
    title: "EYEBOGLER Regular Fit Men's Cotton T-Shirt",
    description: "Premium quality cotton t-shirt with regular fit. Comfortable and breathable fabric perfect for everyday wear. Features a classic design that goes well with any casual outfit. Made from 100% organic cotton for maximum comfort and sustainability.",
    img: "https://i.pinimg.com/originals/25/0d/a3/250da32c889b624849bf828ae2ece420.jpg",
    amount: "200",
    rating: "4.0"
  };

  const handleQuantityChange = (type) => {
    if (type === "dec") {
      quantity > 1 && setQuantity(quantity - 1);
    } else {
      setQuantity(quantity + 1);
    }
  };

  const handleAddToCart = () => {
    const productWithOptions = {
      ...product,
      quantity,
      selectedSize,
      selectedColor
    };
    addToCart(productWithOptions);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleViewCart = () => {
    navigate('/cart');
  };

  return (
    <Container>
      <Navbar />
      <Wrapper>
        <ImgContainer>
          <Image src={product.img} alt={product.title} />
        </ImgContainer>
        <InfoContainer>
          <Title>{product.title}</Title>
          <RatingContainer>
            <StarIcon />
            <RatingText>{product.rating}</RatingText>
          </RatingContainer>
          <Desc>
            {product.description}
          </Desc>
          <Price>₹{product.amount}</Price>
          <FilterContainer>
            <Filter>
              <FilterTitle>Color</FilterTitle>
              <FilterColor 
                color="black" 
                onClick={() => setSelectedColor("black")}
                style={{ borderColor: selectedColor === "black" ? "#3498db" : "transparent" }}
              />
              <FilterColor 
                color="darkblue" 
                onClick={() => setSelectedColor("darkblue")}
                style={{ borderColor: selectedColor === "darkblue" ? "#3498db" : "transparent" }}
              />
              <FilterColor 
                color="gray" 
                onClick={() => setSelectedColor("gray")}
                style={{ borderColor: selectedColor === "gray" ? "#3498db" : "transparent" }}
              />
            </Filter>
            <Filter>
              <FilterTitle>Size</FilterTitle>
              <FilterSize value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                <FilterSizeOption value="XS">XS</FilterSizeOption>
                <FilterSizeOption value="S">S</FilterSizeOption>
                <FilterSizeOption value="M">M</FilterSizeOption>
                <FilterSizeOption value="L">L</FilterSizeOption>
                <FilterSizeOption value="XL">XL</FilterSizeOption>
              </FilterSize>
            </Filter>
          </FilterContainer>
          <AddContainer>
            <AmountContainer>
              <StyledIcon>
                <Remove onClick={() => handleQuantityChange("dec")} />
              </StyledIcon>
              <Amount>{quantity}</Amount>
              <StyledIcon>
                <Add onClick={() => handleQuantityChange("inc")} />
              </StyledIcon>
            </AmountContainer>
            <Button onClick={handleAddToCart}>
              <ShoppingCart />
              ADD TO CART
            </Button>
          </AddContainer>
          {showSuccess && (
            <SuccessMessage>
              Product added to cart! <span onClick={handleViewCart} style={{ cursor: 'pointer', textDecoration: 'underline' }}>View Cart</span>
            </SuccessMessage>
          )}
        </InfoContainer>
      </Wrapper>
      <Footer />
    </Container>
  );
};

export default Product;