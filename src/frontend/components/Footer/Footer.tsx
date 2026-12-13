
// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { useEffect, useState } from 'react';
import * as S from './Footer.styled';
import SessionGateway from '../../gateways/Session.gateway';
import { CypressFields } from '../../utils/enums/CypressFields';
import PlatformFlag from '../PlatformFlag';

const currentYear = new Date().getFullYear();
const { userId } = SessionGateway.getSession();

const Footer = () => {
  const [sessionId, setSessionId] = useState('');

  useEffect(() => {
    setSessionId(userId);
  }, []);

  return (
    <S.Footer>
      <S.FooterContent>
        <S.BrandSection>
          <S.BrandName>✦ ASTRONOMY SHOP</S.BrandName>
          <S.Description>
            Explore the universe with quality telescopes,
            binoculars and astronomy equipment.
          </S.Description>
        </S.BrandSection>

        <S.FooterSection>
          <S.SectionTitle>EXPLORE</S.SectionTitle>
          <S.FooterLink href="#hot-products">Telescopes</S.FooterLink>
          <S.FooterLink href="#hot-products">Binoculars</S.FooterLink>
          <S.FooterLink href="#hot-products">Accessories</S.FooterLink>
        </S.FooterSection>

        <S.FooterSection>
          <S.SectionTitle>OUR MISSION</S.SectionTitle>
          <S.Description>
            Bringing the wonders of space closer to
            curious minds everywhere.
          </S.Description>
        </S.FooterSection>
      </S.FooterContent>

      <S.BottomSection>
        <S.Copyright>
          © {currentYear} Astronomy Shop. All rights reserved.
        </S.Copyright>

        <S.SessionInfo>
          <span data-cy={CypressFields.SessionId}>
            session-id: {sessionId}
          </span>
        </S.SessionInfo>
      </S.BottomSection>

      <PlatformFlag />
    </S.Footer>
  );
};

export default Footer;
