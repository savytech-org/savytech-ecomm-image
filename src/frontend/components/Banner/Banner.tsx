
import { useEffect, useState } from 'react';
import Link from 'next/link';
import * as S from './Banner.styled';

const slides = [
  '/images/banner/galaxy.jpg',
  '/images/banner/saturn.jpg',
  '/images/banner/nebula.jpg',
];

const Banner = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const previousSlide = () => {
    setActiveSlide((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) =>
      (current + 1) % slides.length
    );
  };

  return (
    <S.Banner>
      <S.ImageContainer>
        {slides.map((image, index) => (
          <S.BannerImg
            key={image}
            $active={activeSlide === index}
            style={{ backgroundImage: `url("${image}")` }}
          />
        ))}

        <S.SliderArrow
          type="button"
          onClick={previousSlide}
          aria-label="Previous image"
        >
          &#10094;
        </S.SliderArrow>

        <S.SliderArrow
          type="button"
          onClick={nextSlide}
          aria-label="Next image"
        >
          &#10095;
        </S.SliderArrow>

        <S.SliderDots>
          {slides.map((image, index) => (
            <S.SliderDot
              key={image}
              type="button"
              $active={activeSlide === index}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </S.SliderDots>
      </S.ImageContainer>

      <S.TextContainer>
        <S.Eyebrow>YOUR JOURNEY STARTS HERE</S.Eyebrow>

        <S.Title>
          Discover the Universe Beyond.
        </S.Title>

        <S.Subtitle>
          Explore telescopes, binoculars and astronomy
          equipment designed to bring the wonders of
          the universe closer to you.
        </S.Subtitle>

        <Link href="#hot-products">
          <S.GoShoppingButton>
            Explore Our Collection
          </S.GoShoppingButton>
        </Link>

        <S.TrustText>
          EQUIPMENT FOR EVERY CURIOUS MIND
        </S.TrustText>
      </S.TextContainer>
    </S.Banner>
  );
};

export default Banner;
