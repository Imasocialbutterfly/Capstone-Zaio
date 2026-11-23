import React from "react";
import * as S from "./ListingImageGallery.styled";

const getGallery = (images) => {
  const imgs = images?.length ? images : [];
  if (imgs.length === 0) {
    const placeholder = { url: "/placeholder.jpg", caption: "No image" };
    return { main: placeholder, small: Array(4).fill(placeholder) };
  }
  const main = imgs[0];
  const small = [];
  for (let i = 1; i <= 4; i++) {
    small.push(imgs[i % imgs.length]);
  }
  return { main, small };
};

const ListingImageGallery = ({ images }) => {
  const { main, small } = getGallery(images);

  return (
    <S.ImageGallery>
      <S.MainImage src={main.url} alt={main.caption || "Main view"} />
      <S.SmallImagesGrid>
        {small.map((img, idx) => (
          <S.SmallImage
            key={idx}
            src={img.url}
            alt={img.caption || `View ${idx + 1}`}
          />
        ))}
      </S.SmallImagesGrid>
    </S.ImageGallery>
  );
};

export default ListingImageGallery;