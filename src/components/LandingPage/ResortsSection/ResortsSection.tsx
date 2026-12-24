import FeatureSection from '../FeatureSection';
import type { Feature } from '../FeatureSection';

const slides: [Feature, ...Feature[]] = [
  {
    title: 'Auberge | Australia',
    image: '/images/Australia/au-hotel.jpg',
    image2x: '/images/Australia/au-hotel@2x.jpg',
    detail: 'Excellent',
    decorations: [
      {
        image: '/images/Australia/au-hammock.png',
        image2x: '/images/Australia/au-hammock@2x.png',
        className: 'hammock',
      },
      {
        image: '/images/Australia/au-frangipani.png',
        image2x: '/images/Australia/au-frangipani@2x.png',
        className: 'flower',
      },
      {
        image: '/images/Australia/au-frangipani-small.png',
        image2x: '/images/Australia/au-frangipani-small@2x.png',
        className: 'smallFlower',
      },
    ],
    facts: [
      { label: 'Resort', value: 'Auberge Australia' },
      { label: 'Pricing', value: '$349 USD / night' },
    ],
  },
  {
    title: 'Island stay | Philippines',
    image: '/images/Philippines/ph-hotel.jpg',
    image2x: '/images/Philippines/ph-hotel@2x.jpg',
    detail: 'Excellent',
    decorations: [
      {
        image: '/images/Philippines/ph-seventh-heaven.png',
        image2x: '/images/Philippines/ph-seventh-heaven@2x.png',
        className: 'floatingResort',
      },
    ],
    facts: [
      { label: 'Resort', value: 'Siargao Philippines' },
      { label: 'Pricing', value: '$199 USD / night' },
    ],
  },
  {
    title: 'Island resort | Hawaii',
    image: '/images/Hawai/hi-hilton-hotel.jpg',
    image2x: '/images/Hawai/hi-hilton-hotel@2x.jpg',
    detail: 'Excellent',
    facts: [
      { label: 'Resort', value: 'Hilton Hawaii' },
      { label: 'Pricing', value: '$429 USD / night' },
    ],
  },
  {
    title: 'Overwater escape | Indonesia',
    image: '/images/Indonesia/id-hotel.jpg',
    image2x: '/images/Indonesia/id-hotel@2x.jpg',
    detail: 'Excellent',
    facts: [
      { label: 'Resort', value: 'Bali Indonesia' },
      { label: 'Pricing', value: '$289 USD / night' },
    ],
  },
  {
    title: 'Coastal hotel | USA',
    image: '/images/America/am-hotel.jpg',
    image2x: '/images/America/am-hotel@2x.jpg',
    detail: 'Excellent',
    facts: [
      { label: 'Resort', value: 'Malibu California' },
      { label: 'Pricing', value: '$319 USD / night' },
    ],
  },
  {
    title: 'Coastal stay | France',
    image: '/images/France/fr-hotel.jpg',
    image2x: '/images/France/fr-hotel@2x.jpg',
    detail: 'Excellent',
    facts: [
      { label: 'Resort', value: 'Hossegor France' },
      { label: 'Pricing', value: '$289 USD / night' },
    ],
  },
];

export default function ResortsSection() {
  return (
    <FeatureSection
      heading="Sleep"
      label="Resorts"
      detailLabel="Rating"
      slides={slides}
      stay
    />
  );
}
