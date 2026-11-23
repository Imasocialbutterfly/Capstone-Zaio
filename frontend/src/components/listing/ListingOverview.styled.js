import styled from "styled-components";

export const HostSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px 0;
  border-bottom: 1px solid #ebebeb;
  gap: 24px;

  @media (max-width: 768px) {
    align-items: flex-start;
  }
`;

export const HostHeading = styled.h2`
  font-size: 22px;
  font-weight: 600;
  line-height: 28px;
  color: #222;
  margin: 0 0 8px;
`;

export const PropertyDetails = styled.div`
  font-size: 16px;
  color: #222;
  line-height: 24px;
`;

export const HostAvatar = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow:
    0 6px 16px rgba(0, 0, 0, 0.12),
    0 2px 6px rgba(0, 0, 0, 0.08);
`;

export const FeatureList = styled.div`
  padding: 32px 0;
  border-bottom: 1px solid #ebebeb;
`;

export const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: #222;
  }
`;

export const FeatureContent = styled.div`
  flex: 1;
`;

export const FeatureTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #222;
  margin: 0 0 4px;
`;

export const FeatureDescription = styled.p`
  font-size: 14px;
  color: #717171;
  line-height: 1.4;
  margin: 0;
`;

export const DescriptionSection = styled.div`
  padding-bottom: 32px;
  border-bottom: 1px solid #ebebeb;
`;

export const DescriptionHeading = styled.h2`
  font-size: 22px;
  font-weight: 600;
  margin: 32px 0 16px;
  color: #222;
`;

export const Description = styled.p`
  font-size: 16px;
  line-height: 1.65;
  color: #222;
  margin: 0;
  white-space: pre-line;
`;

export const AmenitiesSection = styled.div`
  margin-top: 1rem;
`;

export const SectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin: 1.5rem 0 1rem 0;
`;

export const AmenitiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 0.5rem;
`;

export const AmenityItem = styled.div`
  font-size: 0.9rem;
`;