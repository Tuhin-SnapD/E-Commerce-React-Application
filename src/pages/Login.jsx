import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { Login as LoginIcon, Visibility, VisibilityOff } from "@mui/icons-material";

const App = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 20px;
  height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const LoginForm = styled.div`
  background: white;
  padding: 3rem;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 400px;
  text-align: center;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 30px;
  color: #2c3e50;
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

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: left;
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

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 10px;
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 45px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  background: linear-gradient(135deg, #3498db, #2980b9);
  border: none;
  color: white;
  padding: 12px 20px;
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

const Error = styled.div`
  color: #e74c3c;
  font-size: 14px;
  background: #fdf2f2;
  border: 1px solid #fecaca;
  padding: 10px;
  border-radius: 6px;
  margin-top: 5px;
`;

const Success = styled.div`
  color: #27ae60;
  font-size: 16px;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
  
  a {
    color: #3498db;
    text-decoration: none;
    font-weight: 600;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const RegisterLink = styled.div`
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

function Login() {
  const [errorMessages, setErrorMessages] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // User Login info
  const database = [
    {
      username: "user1",
      password: "pass1"
    },
    {
      username: "user2",
      password: "pass2"
    }
  ];

  const errors = {
    uname: "Invalid username",
    pass: "Invalid password"
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    var { uname, pass } = document.forms[0];

    // Find user login info
    const userData = database.find((user) => user.username === uname.value);

    // Compare user info
    if (userData) {
      if (userData.password !== pass.value) {
        // Invalid password
        setErrorMessages({ name: "pass", message: errors.pass });
      } else {
        setIsSubmitted(true);
      }
    } else {
      // Username not found
      setErrorMessages({ name: "uname", message: errors.uname });
    }
  };

  // Generate JSX code for error message
  const renderErrorMessage = (name) =>
    name === errorMessages.name && (
      <Error>{errorMessages.message}</Error>
    );

  // JSX code for login form
  const renderForm = (
    <Form onSubmit={handleSubmit}>
      <InputContainer>
        <Label>Username</Label>
        <Input type="text" name="uname" placeholder="Enter your username" required />
        {renderErrorMessage("uname")}
      </InputContainer>
      <InputContainer>
        <Label>Password</Label>
        <PasswordContainer>
          <PasswordInput 
            type={showPassword ? "text" : "password"} 
            name="pass" 
            placeholder="Enter your password" 
            required 
          />
          <PasswordToggle 
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <VisibilityOff /> : <Visibility />}
          </PasswordToggle>
        </PasswordContainer>
        {renderErrorMessage("pass")}
      </InputContainer>
      <ButtonContainer>
        <SubmitButton type="submit">Sign In</SubmitButton>
      </ButtonContainer>
    </Form>
  );

  return (
    <App>
      <LoginForm>
        <Title>
          <LoginIcon />
          Sign In
        </Title>
        {isSubmitted ? (
          <Success>
            User is successfully logged in!
            <br />
            <NavLink to="/home">
              Visit Website
            </NavLink>
          </Success>
        ) : (
          renderForm
        )}
        <RegisterLink>
          Don't have an account? <NavLink to="/register">Register here</NavLink>
        </RegisterLink>
      </LoginForm>
    </App>
  );
}

export default Login;