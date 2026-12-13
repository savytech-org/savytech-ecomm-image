
'use client';

import { useState } from 'react';
import { CypressFields } from '../../utils/enums/CypressFields';
import { Product } from '../../protos/demo';
import ProductCard from '../ProductCard';
import * as S from './ProductList.styled';

interface IProps {
  productList: Product[];
}

const filters = [
  { label: 'All Products', value: 'all' },
  { label: 'Telescopes', value: 'telescopes' },
  { label: 'Binoculars', value: 'binoculars' },
  { label: 'Accessories', value: 'accessories' },
  { label: 'Books', value: 'books' },
];

const ProductList = ({ productList }: IProps) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts =
    activeCategory === 'all'
      ? productList
      : productList.filter(product =>
          product.categories?.some(
            category => category.toLowerCase() === activeCategory
          )
        );

  return (
    <>
      <S.FilterBar aria-label="Filter products by category">
        {filters.map(filter => (
          <S.FilterButton
            key={filter.value}
            type="button"
            $active={activeCategory === filter.value}
            aria-pressed={activeCategory === filter.value}
            onClick={() => setActiveCategory(filter.value)}
          >
            {filter.label}
          </S.FilterButton>
        ))}
      </S.FilterBar>

      <S.ProductList data-cy={CypressFields.ProductList}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found in this category.</p>
        )}
      </S.ProductList>
    </>
  );
};

export default ProductList;
