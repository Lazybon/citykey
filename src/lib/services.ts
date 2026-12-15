import { Key, Car, Settings, Shield, Clock, Wrench } from 'lucide-react';
import { workshop } from '@/lib/workshop';

export const services = [
  {
    icon: Key,
    title: 'Изготовление ключей',
    description: `${workshop.service}. Дубликаты дверных, сейфовых, почтовых и гаражных ключей.`,
    price: 'от 150 ₽',
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50',
  },
  {
    icon: Car,
    title: 'Автоключи',
    description: 'Изготовление автоключей и дубликатов с чипом. Работаем с выкидными ключами и смарт-ключами.',
    price: 'от 800 ₽',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Settings,
    title: 'Ремонт брелоков',
    description: 'Профессиональный ремонт ключей и брелоков. Замена корпусов, кнопок, батареек.',
    price: 'от 300 ₽',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Shield,
    title: 'Автосигнализации',
    description: 'Установка, настройка и ремонт автосигнализаций. Диагностика и устранение неисправностей.',
    price: 'от 500 ₽',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50',
  },
  {
    icon: Wrench,
    title: 'Вскрытие замков',
    description: 'Аварийное вскрытие автомобилей, квартир, сейфов без повреждений. Быстро и аккуратно.',
    price: 'от 1000 ₽',
    color: 'from-red-500 to-rose-500',
    bgColor: 'bg-red-50',
  },
  {
    icon: Clock,
    title: 'Срочный выезд',
    description: 'Выезд мастера к клиенту в течение 30 минут. Работаем по всему городу и области.',
    price: 'от 500 ₽',
    color: 'from-indigo-500 to-violet-500',
    bgColor: 'bg-indigo-50',
  },
];
