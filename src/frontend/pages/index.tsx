// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { NextPage } from 'next';
import Head from 'next/head';
import Layout from '../components/Layout';
import ProductList from '../components/ProductList';
import * as S from '../styles/Home.styled';
import { useQuery } from '@tanstack/react-query';
import ApiGateway from '../gateways/Api.gateway';
import Banner from '../components/Banner';
import { CypressFields } from '../utils/enums/CypressFields';
import { useCurrency } from '../providers/Currency.provider';
import previewProducts from '../data/previewProducts';


const Home: NextPage = () => {
  const { selectedCurrency } = useCurrency();
  const { data: productList = [] } = useQuery({
    queryKey: ['products', selectedCurrency],
    queryFn: () => ApiGateway.listProducts(selectedCurrency),
  });

 const displayedProducts =
    process.env.NODE_ENV === 'development'
      ? previewProducts
      : productList;  

  return (
    <Layout>
      <Head>
  <title>Astronomy Shop | Explore the Universe</title>
  <meta
    name="description"
    content="Discover telescopes, binoculars and astronomy equipment at Astronomy Shop."
  />
</Head>
      <S.Home data-cy={CypressFields.HomePage}>
        <Banner />
        <S.Container>
          <S.Row>
            <S.Content>
              <S.HotProducts>
                <S.HotProductsTitle data-cy={CypressFields.HotProducts} id="hot-products">
  Explore Our Collection
</S.HotProductsTitle>

<p>
  Discover quality equipment for your next journey through the universe.
</p>
                <ProductList productList={displayedProducts} />
              </S.HotProducts>
            </S.Content>
          </S.Row>
        </S.Container>
      </S.Home>
    </Layout>
  );
};

export default Home;
