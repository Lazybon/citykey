import { KeyRound, CarFront, Radio, DoorOpen, Truck } from 'lucide-react';

export const services = [
  {
    icon: KeyRound,
    title: 'Изготовление автоключей',
    description: 'Дубликат с чипом, смарт-ключ или новый ключ при полной утере.',
    price: 'от 5 000 ₽',
  },
  {
    icon: Radio,
    title: 'Ремонт брелоков',
    description: 'Заменим корпус, кнопки или батарейку брелока сигнализации.',
    price: 'от 300 ₽',
  },
  {
    icon: CarFront,
    title: 'Вскрытие автомобилей',
    description: 'Поможем, если ключ остался в салоне или дверь машины не открывается.',
    price: 'от 2 500 ₽',
  },
  {
    icon: DoorOpen,
    title: 'Изготовление ключей',
    description: 'Дубликаты дверных, сейфовых, почтовых и гаражных ключей.',
    price: 'от 150 ₽',
  },
  {
    icon: Truck,
    title: 'Срочный выезд',
    description: 'Приедем к автомобилю. Уточните адрес и время выезда у мастера.',
    price: 'от 500 ₽',
  },
];

export type ServiceSelection = {
  service: string;
  onSelect: (service: string) => void;
};
