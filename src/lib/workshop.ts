const phone = '+7 (996) 727-35-72';
const email = 'citykey63@gmail.com';
const address = 'Тольятти, ул. Громовой, 25';

export const workshop = {
  phone,
  phoneLink: `tel:${phone.replace(/[^+0-9]/g, '')}`,
  email,
  emailLink: `mailto:${email}`,
  telegramLink: 'https://t.me/AD_customs63',
  hours: '10:00–20:00',
  address: `${address}, гипермаркет «Лента»`,
  mapLink: `https://yandex.ru/maps/?text=${encodeURIComponent(address)}`,
  service: 'Изготовление ключей при полной утере',
};
