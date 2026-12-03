import styled from "styled-components";

export const Button = ({ setProduct, produkt }) => {
  return (
    <StyledButton
      onClick={() => {
        setProduct(produkt);
      }}
    >
      Buy
    </StyledButton>
  );
};

const StyledButton = styled.button`
  appearance: none;
  border: none;
  background: hotpink;
  padding: 0.5rem;
`;
