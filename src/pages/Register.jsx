import styled from "styled-components";
import Navbar from "../components/Navbar";
import { NavLink } from "react-router-dom";
import Footer from "../components/Footer";
import { PersonAdd, Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";

const Container = styled.div`
  width: 100vw;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 600px;
  padding: 40px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 30px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const InputRow = styled.div`
  display: flex;
  gap: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const InputContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
`;

const Input = styled.input`
  height: 45px;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  padding: 0 15px;
  font-size: 16px;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
  }
  
  &::placeholder {
    color: #bdc3c7;
  }
`;

const PasswordContainer = styled.div`
  position: relative;
`;

const PasswordInput = styled(Input)`
  padding-right: 50px;
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #7f8c8d;
  
  &:hover {
    color: #3498db;
  }
`;

const Agreement = styled.div`
  font-size: 14px;
  color: #7f8c8d;
  line-height: 1.6;
  margin: 20px 0;
  
  b {
    color: #3498db;
    cursor: pointer;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const Button = styled.button`
  width: 100%;
  height: 50px;
  border: none;
  padding: 15px 20px;
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.2s ease;
  
  &:hover {
    background: linear-gradient(135deg, #2980b9, #1f5f8b);
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const LoginLink = styled.div`
  text-align: center;
  margin-top: 20px;
  color: #7f8c8d;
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

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add registration logic here
  };

  return (
    <>
      <Navbar/>
      <Container>
        <Wrapper>
          <Title>
            <PersonAdd />
            Create an Account
          </Title>
          <Form onSubmit={handleSubmit}>
            <InputRow>
              <InputContainer>
                <Label>First Name</Label>
                <Input placeholder="Enter your first name" required />
              </InputContainer>
              <InputContainer>
                <Label>Last Name</Label>
                <Input placeholder="Enter your last name" required />
              </InputContainer>
            </InputRow>
            
            <InputContainer>
              <Label>Username</Label>
              <Input placeholder="Choose a username" required />
            </InputContainer>
            
            <InputContainer>
              <Label>Email</Label>
              <Input type="email" placeholder="Enter your email" required />
            </InputContainer>
            
            <InputContainer>
              <Label>Password</Label>
              <PasswordContainer>
                <PasswordInput 
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password" 
                  required 
                />
                <PasswordToggle 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </PasswordToggle>
              </PasswordContainer>
            </InputContainer>
            
            <InputContainer>
              <Label>Confirm Password</Label>
              <PasswordContainer>
                <PasswordInput 
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password" 
                  required 
                />
                <PasswordToggle 
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </PasswordToggle>
              </PasswordContainer>
            </InputContainer>
            
            <Agreement>
              By creating an account, I consent to the processing of my personal
              data in accordance with the <b>PRIVACY POLICY</b>
            </Agreement>
            
            <Button type="submit">Create Account</Button>
          </Form>
          
          <LoginLink>
            Already have an account? <NavLink to="/">Sign in here</NavLink>
          </LoginLink>
        </Wrapper>
      </Container>
      <Footer/>
    </>
  );
};

export default Register;