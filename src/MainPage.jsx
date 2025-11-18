import { useState } from "react";
import {
  Menu,
  X,
  Star,
  Droplets,
  Shield,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  Award,
  Users,
  Zap,
} from "lucide-react";

import logo from "../public/ppf.jpg";

export default function MainPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const services = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Оклейка PPF пленкой",
      description:
        "Антигравийная защита кузова полиуретановой пленкой премиум-класса",
      price: "от 35 000 ₽",
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Керамическое покрытие",
      description: "Долговременная защита лакокрасочного покрытия на 3-5 лет",
      price: "от 25 000 ₽",
    },
    {
      icon: <Droplets className="w-12 h-12" />,
      title: "Детейлинг мойка",
      description: "Профессиональная многоступенчатая мойка с полировкой",
      price: "от 3 500 ₽",
    },
    {
      icon: <Star className="w-12 h-12" />,
      title: "Полировка кузова",
      description: "Восстановление блеска и удаление царапин",
      price: "от 15 000 ₽",
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Химчистка салона",
      description: "Глубокая очистка всех поверхностей и текстиля салона",
      price: "от 8 000 ₽",
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Тонировка стекол",
      description: "Установка качественной тонировочной пленки",
      price: "от 7 000 ₽",
    },
  ];

  const whyUs = [
    {
      icon: <Award className="w-16 h-16" />,
      title: "Опыт более 10 лет",
      description:
        "Работаем с 2013 года. Тысячи довольных клиентов и идеальных автомобилей",
    },
    {
      icon: <Shield className="w-16 h-16" />,
      title: "Премиум материалы",
      description:
        "Используем только оригинальные материалы от мировых производителей",
    },
    {
      icon: <Users className="w-16 h-16" />,
      title: "Сертифицированные мастера",
      description: "Команда профессионалов с международными сертификатами",
    },
    {
      icon: <CheckCircle className="w-16 h-16" />,
      title: "Гарантия качества",
      description: "Предоставляем официальную гарантию на все виды работ",
    },
    {
      icon: <Zap className="w-16 h-16" />,
      title: "Быстрое выполнение",
      description: "Соблюдаем сроки и ценим ваше время",
    },
    {
      icon: <Star className="w-16 h-16" />,
      title: "Индивидуальный подход",
      description: "Учитываем все пожелания и особенности вашего автомобиля",
    },
  ];

  const works = [
    {
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop",
      title: "BMW M5 - PPF оклейка",
    },
    {
      image:
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop",
      title: "Mercedes AMG - Керамика",
    },
    {
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop",
      title: "Porsche 911 - Полировка",
    },
    {
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
      title: "Audi RS6 - Детейлинг",
    },
    {
      image:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop",
      title: "Tesla Model S - PPF",
    },
    {
      image:
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop",
      title: "Lamborghini - Премиум детейлинг",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-slate-900/95 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="PPF ZONE Logo"
                className="w-12 h-12 rounded-full"
              />
              <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                PPF ZONE
              </span>
            </div>

            <div className="hidden md:flex space-x-8">
              {["Главная", "Услуги", "О нас", "Работы", "Контакты"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-purple-400 transition-colors duration-300 font-medium"
                  >
                    {item}
                  </a>
                )
              )}
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-800/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {["Главная", "Услуги", "О нас", "Работы", "Контакты"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block px-3 py-2 text-gray-300 hover:text-purple-400 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="главная"
        className="relative pt-32 pb-20 px-4 overflow-hidden min-h-screen flex items-center"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920')] bg-cover bg-center opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              PPF ZONE
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-semibold">
              Профессиональная защита вашего автомобиля
            </p>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
              Антигравийная пленка PPF • Керамическое покрытие • Детейлинг
              премиум-класса
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#контакты"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-5 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/50"
              >
                Записаться на услугу
              </a>
              <a
                href="#услуги"
                className="border-2 border-purple-500 text-purple-400 hover:bg-purple-500/10 px-10 py-5 rounded-full text-lg font-semibold transition-all duration-300"
              >
                Наши услуги
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: <CheckCircle className="w-8 h-8" />,
                number: "10+",
                text: "Лет опыта",
              },
              {
                icon: <Users className="w-8 h-8" />,
                number: "5000+",
                text: "Довольных клиентов",
              },
              {
                icon: <Star className="w-8 h-8" />,
                number: "100%",
                text: "Гарантия качества",
              },
              {
                icon: <Clock className="w-8 h-8" />,
                number: "24/7",
                text: "Работаем для вас",
              },
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="text-purple-400 mb-3">{feature.icon}</div>
                <p className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {feature.number}
                </p>
                <p className="text-gray-300 font-medium">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="услуги" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Наши услуги
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Полный спектр услуг по защите и уходу за вашим автомобилем
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                <div className="text-purple-400 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <p className="text-2xl font-bold text-purple-400">
                  {service.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="о нас" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Почему выбирают нас
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Мы предлагаем лучшие условия и качество обслуживания в городе
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-center group"
              >
                <div className="text-purple-400 mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="работы" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Наши работы
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Примеры выполненных проектов на премиум автомобилях
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {works.map((work, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl h-80"
              >
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/95 via-purple-900/50 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 w-full">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {work.title}
                    </h3>
                    <div className="w-16 h-1 bg-purple-400 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="контакты" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Свяжитесь с нами
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Готовы записаться? Выберите удобный способ связи
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-center group">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                  <Phone className="w-10 h-10 text-purple-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Телефон</h3>
              <a
                href="tel:+79991234567"
                className="text-gray-300 hover:text-purple-400 transition-colors text-lg"
              >
                +7 (999) 123-45-67
              </a>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-center group">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                  <Mail className="w-10 h-10 text-purple-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Email</h3>
              <a
                href="mailto:info@ppfzone.ru"
                className="text-gray-300 hover:text-purple-400 transition-colors text-lg"
              >
                info@ppfzone.ru
              </a>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-center group">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                  <MapPin className="w-10 h-10 text-purple-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Адрес</h3>
              <p className="text-gray-300 text-lg">
                г. Москва
                <br />
                ул. Автомобильная, 1
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-center group">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                  <Clock className="w-10 h-10 text-purple-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">
                Режим работы
              </h3>
              <p className="text-gray-300 text-lg">
                Ежедневно
                <br />
                9:00 - 21:00
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-8 px-4 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src={logo} alt="PPF ZONE" className="w-10 h-10 rounded-full" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              PPF ZONE
            </span>
          </div>
          <p className="text-gray-400 mb-2">
            Профессиональная защита и детейлинг автомобилей
          </p>
          <p className="text-gray-500 text-sm">
            © 2024 PPF ZONE. Все права защищены.
          </p>
        </div>
      </footer>
    </div>
  );
}
