import { useState } from 'react';
import type { CSSProperties } from 'react';

import styles from './FeatureSection.module.css';
import { SectionHeading, SectionLabel, SliderArrows } from './SectionParts';

export type Feature = {
  title: string;
  image: string;
  image2x: string;
  detail: string;
  detailLabel?: string;
  detailAlignment?: 'left' | 'right';
  airlineLogo?: string;
  airlineLogoSymbol?: string;
  airlineLogoClassName?: string;
  facts: { label: string; value: string }[];
  decorations?: {
    image: string;
    image2x: string;
    className: string;
    placement?: 'afterFacts';
  }[];
};

type Props = {
  heading: string;
  label: string;
  detailLabel: string;
  slides: [Feature, ...Feature[]];
  stay?: boolean;
};

export default function FeatureSection({
  heading,
  label,
  detailLabel,
  slides,
  stay = false,
}: Props) {
  const [index, setIndex] = useState(0);
  const [nights, setNights] = useState(5);
  const [guests, setGuests] = useState(4);
  const [bookingMessage, setBookingMessage] = useState('');
  const slide = slides[index] ?? slides[0];
  const bookingType = stay ? 'Stay' : 'Flight';
  const hasAirlineLogo =
    slide.airlineLogo !== undefined || slide.airlineLogoSymbol !== undefined;
  const hasAfterFactsDecorations = slides.some(
    item =>
      item.decorations?.some(
        decoration => decoration.placement === 'afterFacts'
      ) ?? false
  );
  const renderDecorations = (placement: 'overlay' | 'afterFacts') =>
    slide.decorations?.map((decoration, decorationIndex) => {
      const afterFacts = decoration.placement === 'afterFacts';
      if ((afterFacts ? 'afterFacts' : 'overlay') !== placement) return null;

      return (
        <img
          key={`${slide.title}-${decorationIndex}`}
          className={`${styles.decoration} ${afterFacts ? styles.afterFactsDecoration : ''} ${styles[decoration.className]}`}
          src={decoration.image}
          srcSet={`${decoration.image2x} 2x`}
          alt=""
          aria-hidden="true"
        />
      );
    });

  return (
    <section className={styles.section}>
      <SectionHeading title={heading} />
      <div
        key={slide.title}
        className={styles.visual}
        style={
          {
            '--image': `url("${slide.image}")`,
            '--image-2x': `url("${slide.image2x}")`,
          } as CSSProperties
        }
      />
      <div className={styles.container}>
        <div className={styles.intro}>
          <SectionLabel>{label}</SectionLabel>
          <h3>{slide.title}</h3>
          <SliderArrows
            label={heading.toLowerCase()}
            current={index + 1}
            total={slides.length}
            onPrevious={() =>
              setIndex((index + slides.length - 1) % slides.length)
            }
            onNext={() => setIndex((index + 1) % slides.length)}
          />
        </div>
        <div
          className={`${styles.detail} ${hasAirlineLogo ? styles.detailWithLogo : ''} ${slide.detailAlignment === 'right' ? styles.detailRight : ''}`}
        >
          <SectionLabel>{slide.detailLabel ?? detailLabel}</SectionLabel>
          {slide.airlineLogoSymbol !== undefined ? (
            <svg
              className={`${styles.airlineLogo} ${styles.airlineLogoSymbol} ${slide.airlineLogoClassName !== undefined ? styles[slide.airlineLogoClassName] : ''}`}
              role="img"
              aria-label={slide.detail}
            >
              <use href={`/icons.svg#${slide.airlineLogoSymbol}`} />
            </svg>
          ) : slide.airlineLogo !== undefined ? (
            <img
              className={`${styles.airlineLogo} ${slide.airlineLogoClassName !== undefined ? styles[slide.airlineLogoClassName] : ''}`}
              src={slide.airlineLogo}
              alt={slide.detail}
            />
          ) : (
            <h3>
              {slide.detail}{' '}
              {stay && (
                <span className={styles.stars} aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
              )}
            </h3>
          )}
        </div>
        {renderDecorations('overlay')}
        <div className={styles.facts}>
          {slide.facts.map(fact => (
            <div className={styles.fact} key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </div>
          ))}
          {stay && (
            <>
              <div className={styles.fact}>
                <span># of nights</span>
                <strong>
                  {nights} {nights === 1 ? 'night' : 'nights'}
                </strong>
                <div className={styles.counter}>
                  <button
                    type="button"
                    aria-label="Remove night"
                    disabled={nights <= 1}
                    onClick={() => setNights(nights - 1)}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    aria-label="Add night"
                    onClick={() => setNights(nights + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className={styles.fact}>
                <span># of guests</span>
                <strong>
                  {guests} {guests === 1 ? 'guest' : 'guests'}
                </strong>
                <div className={styles.counter}>
                  <button
                    type="button"
                    aria-label="Remove guest"
                    disabled={guests <= 1}
                    onClick={() => setGuests(guests - 1)}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    aria-label="Add guest"
                    onClick={() => setGuests(guests + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
        {hasAfterFactsDecorations && (
          <div className={styles.afterFactsDecorations}>
            {renderDecorations('afterFacts')}
          </div>
        )}
        <div className={styles.bookingAction}>
          <button
            type="button"
            className={styles.bookingButton}
            aria-label={`Book ${bookingType.toLowerCase()}`}
            onClick={() =>
              setBookingMessage(`${bookingType} booking is coming soon.`)
            }
          >
            <span>Book</span>
            <span className={styles.bookingDivider} aria-hidden="true">
              —
            </span>
            <span className={styles.bookingTarget}>
              {bookingType}
              <span className={styles.bookingArrow} aria-hidden="true">
                →
              </span>
            </span>
          </button>
        </div>
        <p className={styles.note} role="status" aria-live="polite">
          {bookingMessage ||
            'Destinations and prices are illustrative. Booking is not available yet.'}
        </p>
      </div>
    </section>
  );
}
