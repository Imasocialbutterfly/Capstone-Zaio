import React from "react";
import * as S from "./ListingFooter.styled";

const ListingFooter = () => (
  <S.FooterSection>
    <S.FooterContent>
      <S.FooterGrid>
        <S.FooterColumn>
          <h4>Support</h4>
          <a href="/">Help Centre</a>
          <a href="/">AirCover</a>
          <a href="/">Anti-discrimination</a>
          <a href="/">Disability support</a>
          <a href="/">Cancellation options</a>
          <a href="/">Report neighbourhood concern</a>
        </S.FooterColumn>
        <S.FooterColumn>
          <h4>Community</h4>
          <a href="/">Airbnb.org</a>
          <a href="/">Support Afghan refugees</a>
          <a href="/">Combating discrimination</a>
          <a href="/">Diversity & belonging</a>
        </S.FooterColumn>
        <S.FooterColumn>
          <h4>Hosting</h4>
          <a href="/">Airbnb your home</a>
          <a href="/">AirCover for Hosts</a>
          <a href="/">Hosting resources</a>
          <a href="/">Community forum</a>
          <a href="/">Responsible hosting</a>
        </S.FooterColumn>
        <S.FooterColumn>
          <h4>Airbnb</h4>
          <a href="/">Newsroom</a>
          <a href="/">New features</a>
          <a href="/">Careers</a>
          <a href="/">Investors</a>
          <a href="/">Gift cards</a>
        </S.FooterColumn>
      </S.FooterGrid>
      <S.FooterBottom>
        © 2026 Airbnb, Inc. · Privacy · Terms · Sitemap
      </S.FooterBottom>
    </S.FooterContent>
  </S.FooterSection>
);

export default ListingFooter;
