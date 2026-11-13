import styled from "styled-components";

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
`;

export const Card = styled.div`
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

export const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

export const Content = styled.div`
  padding: 1.5rem;
`;

export const Title = styled.h3`
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
  color: #333;
`;

export const Description = styled.p`
  color: #666;
  margin: 0 0 1rem 0;
  font-size: 0.9rem;
`;

export const Price = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #ff385c;
  margin-bottom: 1rem;
`;

export const MetaRow = styled.div`
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 1rem;
  display: flex;
  gap: 1rem;
  align-items: center;
`;

export const MetaItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
`;

export const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

export const ActionButton = styled.button`
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ddd;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;

  &:hover {
    background-color: #f7f7f7;
  }
`;

export const DeleteButton = styled(ActionButton)`
  border-color: #ff385c;
  color: #ff385c;

  &:hover {
    background-color: #fff5f5;
  }
`;

export const EmptyState = styled.div`
  background-color: white;
  padding: 3rem;
  text-align: center;
  border-radius: 8px;
  color: #666;
`;

export const EmptyStateButton = styled.button`
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  background-color: #ff385c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #e31c5f;
  }
`;

export const LoadingState = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: #ff385c;
`;