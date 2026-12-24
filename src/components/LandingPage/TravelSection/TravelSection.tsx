import FeatureSection from '../FeatureSection';
import type { Feature } from '../FeatureSection';

const slides: [Feature, ...Feature[]] = [
  {
    title: 'Airlie Beach | Australia',
    image: '/images/Australia/au-virgin-australia.jpg',
    image2x: '/images/Australia/au-virgin-australia@2x.jpg',
    detail: 'Virgin Australia',
    detailLabel: 'Airline',
    airlineLogoSymbol: 'virgin-logo',
    airlineLogoClassName: 'virginLogo',
    decorations: [
      {
        image: '/images/Australia/au-plane-virgin.png',
        image2x: '/images/Australia/au-plane-virgin@2x.png',
        className: 'planeRight',
      },
      {
        image: '/images/Australia/au-cocktail.png',
        image2x: '/images/Australia/au-cocktail@2x.png',
        className: 'cocktail',
        placement: 'afterFacts',
      },
    ],
    facts: [
      { label: 'Destination', value: 'Queensland Australia' },
      { label: 'Distance', value: '7,065 miles' },
      { label: 'Travel time', value: '23 hours 5 minutes' },
      { label: 'Pricing', value: '$1,976 USD' },
    ],
  },
  {
    title: 'Malibu Beach | USA',
    image: '/images/America/am-malibu-beach.jpg',
    image2x: '/images/America/am-malibu-beach@2x.jpg',
    detail: 'British Airways',
    detailLabel: 'Airline',
    airlineLogo: '/images/America/am-british-airways-logo.png',
    airlineLogoClassName: 'britishLogo',
    decorations: [
      {
        image: '/images/America/am-plane-british-airways.png',
        image2x: '/images/America/am-plane-british-airways@2x.png',
        className: 'planeRight',
      },
      {
        image: '/images/America/am-malibu-temple.jpg',
        image2x: '/images/America/am-malibu-temple@2x.jpg',
        className: 'destinationFeature',
        placement: 'afterFacts',
      },
    ],
    facts: [
      { label: 'Destination', value: 'California USA' },
      { label: 'Distance', value: '5,440 miles' },
      { label: 'Travel time', value: '15 hours 20 minutes' },
      { label: 'Pricing', value: '$1,240 USD' },
    ],
  },
  {
    title: 'Cloud Nine | Philippines',
    image: '/images/Philippines/ph-claud-nine.jpg',
    image2x: '/images/Philippines/ph-claud-nine@2x.jpg',
    detail: 'Etihad Airways',
    detailLabel: 'Airline',
    airlineLogo: '/images/Philippines/ph-960px-Etihad-airways-logo.svg.png',
    airlineLogoClassName: 'etihadLogo',
    decorations: [
      {
        image: '/images/Philippines/ph-plane-etihad.png',
        image2x: '/images/Philippines/ph-plane-etihad@2x.png',
        className: 'planeRight',
      },
      {
        image: '/images/Philippines/ph-seventh-heaven.png',
        image2x: '/images/Philippines/ph-seventh-heaven@2x.png',
        className: 'floatingResort',
        placement: 'afterFacts',
      },
    ],
    facts: [
      { label: 'Destination', value: 'Siargao Philippines' },
      { label: 'Distance', value: '7,120 miles' },
      { label: 'Travel time', value: '22 hours 35 minutes' },
      { label: 'Pricing', value: '$1,685 USD' },
    ],
  },
  {
    title: 'Maui | Hawaii',
    image: '/images/Hawai/hi-maui.jpg',
    image2x: '/images/Hawai/hi-maui@2x.jpg',
    detail: 'Emirates',
    detailLabel: 'Airline',
    detailAlignment: 'right',
    airlineLogoSymbol: 'emirates-logo',
    airlineLogoClassName: 'emiratesLogo',
    decorations: [
      {
        image: '/images/Hawai/hi-plane-emirates.png',
        image2x: '/images/Hawai/hi-plane-emirates@2x.png',
        className: 'planeLeft',
      },
      {
        image: '/images/Hawai/hi-hula-show.png',
        image2x: '/images/Hawai/hi-hula-show@2x.png',
        className: 'travelPoster',
        placement: 'afterFacts',
      },
    ],
    facts: [
      { label: 'Destination', value: 'Maui Hawaii' },
      { label: 'Distance', value: '2,600 miles' },
      { label: 'Travel time', value: '5 hours 40 minutes' },
      { label: 'Pricing', value: '$650 USD' },
    ],
  },
];

export default function TravelSection() {
  return (
    <FeatureSection
      heading="Travel"
      label="Shore"
      detailLabel="Destination"
      slides={slides}
    />
  );
}
