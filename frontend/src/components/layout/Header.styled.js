import styled from "styled-components";

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 1000;
  background: white;
  border-bottom: 1px solid #ebebeb;
`;

export const Container = styled.div`
  max-width: 1280px;
  height: 80px;
  margin: 0 auto;
  padding: 0 40px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 24px;
`;

export const Logo = styled.img`
  height: 32px;
  cursor: pointer;
`;

export const Center = styled.div`
  justify-self: center;
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  justify-self: end;
`;

export const GlobeButton = styled.button`
  border: none;
  background: transparent;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background: #f7f7f7;
  }
`;