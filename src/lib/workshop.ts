const phone = '+7 (996) 727-35-72';
const email = 'citykey63@gmail.com';
const city = 'Тольятти';
const street = 'ул. Громовой, 25';
const address = `${city}, ${street}`;
const location = 'гипермаркет «Лента»';
const opens = '10:00';
const closes = '20:00';

export const workshop = {
  url: 'https://citykeytlt.ru/',
  name: 'City Key',
  phone,
  phoneLink: `tel:${phone.replace(/[^+0-9]/g, '')}`,
  email,
  emailLink: `mailto:${email}`,
  telegramLink: 'https://t.me/AD_customs63',
  opens, closes,
  hours: `${opens}–${closes}`,
  city, street,
  address: `${address}, ${location}`,
  mapLink: `https://yandex.ru/maps/?text=${encodeURIComponent(address)}`,
  service: 'Изготовление ключей при полной утере',
};

export const questions = [
  {
    question: 'Где сделать дубликат ключа в Тольятти?',
    answer: `Наш адрес — ${workshop.address}. Работаем ежедневно с ${opens} до ${closes}. Приносите оригинал дверного, гаражного или почтового ключа.`,
  },
  {
    question: 'Можно ли изготовить автоключ, если потеряны все ключи?',
    answer: 'Да, мы изготавливаем ключи при полной утере. Сообщите мастеру марку, модель и год выпуска автомобиля, чтобы уточнить стоимость и сроки.',
  },
  {
    question: 'Можно ли отремонтировать брелок сигнализации?',
    answer: 'Меняем кнопки, батарейки и корпуса брелоков. Если брелок перестал реагировать на нажатия, принесите его в мастерскую для проверки.',
  },
];
