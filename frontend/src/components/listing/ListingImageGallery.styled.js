import styled from "styled-components";

export const ImageGallery = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 8px;
  margin-bottom: 24px;
  border-radius: 20px;
  overflow: hidden;
  background: #f7f7f7;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

export const MainImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  aspect-ratio: 1 / 1;
  cursor: pointer;
  transition: transform 0.25s ease;

  &:hover {
    transform: scale(1.02);
  }

  @media (min-width: 769px) {
    aspect-ratio: auto;
    min-height: 100%;
    grid-row: span 2;
  }
`;

export const SmallImagesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const SmallImage = styled.img`
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.25s ease;

  &:hover {
    transform: scale(1.03);
  }
`;