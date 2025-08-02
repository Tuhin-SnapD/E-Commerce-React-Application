import styled from 'styled-components'
import { Badge } from "@mui/material";
import { ShoppingCartOutlined, Home, PersonAdd, Login } from "@mui/icons-material";
import { NavLink} from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Container = styled.div`
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Wrapper = styled.div`
  padding: 0px 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  max-width: 1200px;
  margin: 0 auto;
`;

const Left = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
`;

const Logo = styled.h1`
  font-weight: 700;
  color: white;
  font-size: 28px;
  margin: 0;
  
  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.2s ease;
    
    &:hover {
      color: #f8f9fa;
    }
  }
`;

const Right = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 20px;
`;

const MenuItem = styled.div`
  font-size: 16px;
  cursor: pointer;
  padding: 8px 16px;
  color: white;
  border-radius: 8px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 6px;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-1px);
  }
`;

const StyledNavLink = styled(NavLink)`
  text-decoration: none;
  color: white;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const StyledBadge = styled(Badge)`
  .MuiBadge-badge {
    background: #e74c3c;
    color: white;
    font-weight: 600;
  }
`;

const Navbar = () => {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <Container>
      <Wrapper>
        <Left>
          <Logo>
            <StyledNavLink to="/home">ShopKart</StyledNavLink>
          </Logo>
        </Left>
        
        <Right>
          <MenuItem>
            <StyledNavLink to="/home">
              <Home />
              Products
            </StyledNavLink>
          </MenuItem>
          <MenuItem>
            <StyledNavLink to="/register">
              <PersonAdd />
              Register
            </StyledNavLink>
          </MenuItem>
          <MenuItem>
            <StyledNavLink to="/">
              <Login />
              Login
            </StyledNavLink>
          </MenuItem>
          <MenuItem>
            <StyledNavLink to="/cart">
              <StyledBadge badgeContent={cartCount} color="error">
                <ShoppingCartOutlined />
              </StyledBadge>
            </StyledNavLink>
          </MenuItem>
        </Right>
      </Wrapper>
    </Container>
  );
};

export default Navbar;