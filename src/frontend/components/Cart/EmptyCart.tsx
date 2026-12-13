
import Link from 'next/link';
import * as S from '../../styles/Cart.styled';

const EmptyCart = () => {
  return (
    <S.EmptyCartContainer>
      <S.Title>Your shopping cart is empty!</S.Title>
      <S.Subtitle>
        Looks like you haven't added anything to your cart yet.
        Explore our collection and find something you'll love.
      </S.Subtitle>

      <S.ButtonContainer>
        <Link href="/">
          <S.EmptyCartButton type="button">
            Explore Our Collection
          </S.EmptyCartButton>
        </Link>
      </S.ButtonContainer>
    </S.EmptyCartContainer>
  );
};

export default EmptyCart;

