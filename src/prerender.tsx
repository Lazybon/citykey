import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import { workshop as shop, questions } from './lib/workshop';
import { services } from './lib/services';

const title = `Изготовление и ремонт ключей в Тольятти | ${shop.name}`;
const description = `${shop.address}. Ежедневно ${shop.hours}. Автоключи при полной утере, вскрытие автомобилей, дубликаты ключей и ремонт брелоков.`;
const image = new URL('logo.png', shop.url).href;
const id = shop.url + '#workshop';
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Locksmith', '@id': id, name: shop.name, url: shop.url,
      description, image, logo: image, telephone: shop.phoneLink.slice(4), email: shop.email,
      address: {
        '@type': 'PostalAddress', streetAddress: shop.street,
        addressLocality: shop.city, addressRegion: 'Самарская область', addressCountry: 'RU',
      },
      areaServed: { '@type': 'City', name: shop.city },
      hasMap: shop.mapLink,
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification', opens: shop.opens, closes: shop.closes,
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      },
    },
    ...services.map(service => ({
      '@type': 'Service', name: service.title, description: service.description,
      provider: { '@id': id }, areaServed: shop.city,
    })),
    {
      '@type': 'FAQPage',
      mainEntity: questions.map(({question, answer}) => ({
        '@type': 'Question', name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

export const head = renderToStaticMarkup(<>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={shop.url} />
  <meta name="geo.region" content="RU-SAM" />
  <meta name="geo.placename" content={shop.city} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="ru_RU" />
  <meta property="og:site_name" content={shop.name} />
  <meta property="og:url" content={shop.url} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1280" />
  <meta property="og:image:height" content="530" />
  <meta property="og:image:alt" content="Логотип City Key с автомобилем и ключом" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={image} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replaceAll('<', '\\u003c')}} />
</>);
export const body = renderToString(<App />);
export const canonical = shop.url;
