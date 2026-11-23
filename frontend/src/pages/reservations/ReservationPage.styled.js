import styled from "styled-components";

export const Container = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 2rem 1.5rem 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial,
    sans-serif;
  color: #222222;
`;

export const Content = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
`;

export const LeftColumn = styled.div`
  flex: 2;
  min-width: 280px;
`;

export const RightColumn = styled.div`
  flex: 1;
  min-width: 320px;
`;

export const LoadingSpinner = styled.div`
  border: 4px solid #f3f3f3;
  border-top: 4px solid #ff5a5f;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  animation: spin 1s linear infinite;
  margin: 4rem auto;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

export const ErrorMessage = styled.div`
  text-align: center;
  color: #e00b41;
  font-size: 1.2rem;
  margin-top: 4rem;
`;

export const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 8px 8px 20px;
  border: 1px solid #dddddd;
  border-radius: 40px;
  background: white;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  }
`;

export const SearchText = styled.span`
  font-size: 14px;
  font-weight: 500;
`;

export const Divider = styled.div`
  width: 1px;
  height: 20px;
  background: #dddddd;
`;

export const SearchButton = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: #ff385c;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;