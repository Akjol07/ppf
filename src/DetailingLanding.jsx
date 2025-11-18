import { useState } from "react";
import {
  Menu,
  X,
  Star,
  Shield,
  Sparkles,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  Award,
  Users,
  Zap,
  AudioLines,
  Instagram,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { toast } from "react-toastify";
import { IMaskInput } from "react-imask";

import logo from "../public/ppf.jpg";
import car1 from "../public/car1.jpg";
import car2 from "../public/car2.jpg";
import car3 from "../public/car3.jpg";
import car4 from "../public/car4.jpg";

// const cc =
//   "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920";

const tel = "+996 704 06 04 06";

export default function DetailingLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
      breakpoints: {
        "(min-width: 768px)": { slidesToScroll: 2 },
        "(min-width: 1024px)": { slidesToScroll: 3 },
      },
    },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  );

  const handleSubmit = () => {
    if (!phone.trim() || phone.replace(/\D/g, "").length < 12) {
      toast.warning("Пожалуйста, введите корректный номер телефона");
      return;
    }

    if (!comment.trim()) {
      toast.warning("Пожалуйста, напишите комментарий");
      return;
    }

    const whatsappNumber = tel.replace(/\s/g, "");
    let message = `Новая заявка с сайта PPF ZONE\n\n📱 Телефон: ${phone}\n💬 Комментарий: ${comment}`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");

    setPhone("");
    setComment("");
  };

  const services = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Оклейка PPF пленкой",
      description:
        "Антигравийная защита кузова полиуретановой пленкой премиум-класса",
      price: "от 110 000 сом",
    },
    {
      icon: <AudioLines className="w-12 h-12" />,
      title: "Шумоизоляция",
      description: "Тишина и спокойствие в салоне",
      price: "от 60 000 сом",
    },
    // {
    //   icon: <Sparkles className="w-12 h-12" />,
    //   title: "Керамическое покрытие",
    //   description: "Долговременная защита лакокрасочного покрытия на 3-5 лет",
    //   price: "от 25 000 ₽",
    // },
    // {
    //   icon: <Droplets className="w-12 h-12" />,
    //   title: "Детейлинг мойка",
    //   description: "Профессиональная многоступенчатая мойка с полировкой",
    //   price: "от 3 500 ₽",
    // },
    {
      icon: <Star className="w-12 h-12" />,
      title: "Полировка кузова",
      description: "Восстановление блеска и удаление царапин",
      price: "от 15 000 сом",
    },
    // {
    //   icon: <Shield className="w-12 h-12" />,
    //   title: "Химчистка салона",
    //   description: "Глубокая очистка всех поверхностей и текстиля салона",
    //   price: "от 8 000 ₽",
    // },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Тонировка",
      description: "Установка качественной тонировочной пленки",
      price: "от 3 000 сом",
    },
  ];

  const whyUs = [
    {
      icon: <Award className="w-16 h-16" />,
      title: "Опыт 3 года",
      description:
        "Работаем с 2022 года. Тысячи довольных клиентов и идеальных автомобилей",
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
      image: car1,
    },
    {
      image: car2,
    },
    {
      image: car3,
    },
    {
      image: car4,
    },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-black/95 backdrop-blur-md z-50 border-b border-blue-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="PPF ZONE Logo"
                className="w-12 h-12 rounded-lg"
              />
              <span className="text-2xl md:text-3xl font-bold">
                <span className="text-blue-500">PPF</span>
                <span className="text-white"> ZONE</span>
              </span>
            </div>

            <div className="hidden md:flex space-x-8">
              {["Главная", "Услуги", "О нас", "Работы", "Контакты"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-blue-500 transition-colors duration-300 font-medium"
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
          <div className="md:hidden bg-gray-900/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {["Главная", "Услуги", "О нас", "Работы", "Контакты"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block px-3 py-2 text-gray-300 hover:text-blue-500 transition-colors"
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
        <div
          className={`absolute inset-0 bg-[url('../public/car.jpg')] bg-cover bg-center opacity-15`}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 via-transparent to-black/50"></div>
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="text-blue-500">PPF</span>
              <span className="text-white"> ZONE</span>
            </h1>
            <p className="text-2xl md:text-3xl text-white mb-4 font-semibold">
              Профессиональная защита вашего автомобиля
            </p>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Антигравийная пленка PPF • Керамическое покрытие • Детейлинг
              премиум-класса
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#контакты"
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/50"
              >
                Записаться на услугу
              </a>
              <a
                href="#услуги"
                className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 px-10 py-5 rounded-lg text-lg font-semibold transition-all duration-300"
              >
                Наши услуги
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: <CheckCircle className="w-8 h-8" />,
                number: "3+",
                text: "года опыта",
              },
              {
                icon: <Users className="w-8 h-8" />,
                number: "1000+",
                text: "довольных клиентов",
              },
              {
                icon: <Star className="w-8 h-8" />,
                number: "7",
                text: "лет гарантии на пленку",
              },
              {
                icon: <Clock className="w-8 h-8" />,
                number: "24/7",
                text: "работаем для вас",
              },
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="text-blue-500 mb-3">{feature.icon}</div>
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
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4">
            <span className="text-blue-500">Наши</span>
            <span className="text-white"> услуги</span>
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Полный спектр услуг по защите и уходу за вашим автомобилем
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20"
              >
                <div className="text-blue-500 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <p className="text-2xl font-bold text-blue-500">
                  {service.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="о нас" className="py-20 px-4 bg-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4">
            <span className="text-blue-500">Почему</span>
            <span className="text-white"> выбирают нас</span>
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Мы предлагаем лучшие условия и качество обслуживания в городе
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300 text-center group"
              >
                <div className="text-blue-500 mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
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
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4">
            <span className="text-blue-500">Наши</span>
            <span className="text-white"> работы</span>
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Примеры выполненных проектов на премиум автомобилях
          </p>

          <div className="embla overflow-hidden" ref={emblaRef}>
            <div className="embla__container flex gap-6">
              {works.map((work, idx) => (
                <div
                  key={idx}
                  className="embla__slide flex-[0_0_100%] md:flex-[0_0_48%] lg:flex-[0_0_32%] min-w-0"
                >
                  <div className="group relative overflow-hidden rounded-xl h-80 border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* <div className="absolute inset-0 bg-gradient-to-t from-blue-900/95 via-blue-900/50 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-6 w-full">
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {work.title}
                        </h3>
                        <div className="w-16 h-1 bg-blue-500 rounded"></div>
                      </div>
                    </div> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="контакты" className="py-20 px-4 bg-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4">
            <span className="text-blue-500">Свяжитесь</span>
            <span className="text-white"> с нами</span>
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Готовы записаться? Выберите удобный способ связи
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300 text-center group">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <Phone className="w-10 h-10 text-blue-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Телефон</h3>
              <a
                href={`tel:${tel}`}
                className="text-gray-300 hover:text-blue-500 transition-colors text-lg"
              >
                {tel}
              </a>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300 text-center group">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <Instagram className="w-10 h-10 text-blue-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Instagram</h3>
              <a
                href="https://www.instagram.com/ppf.zone/"
                target="_blank"
                className="text-gray-300 hover:text-blue-500 transition-colors text-lg"
              >
                @ppf.zone
              </a>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300 text-center group">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <MapPin className="w-10 h-10 text-blue-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Адрес</h3>
              <p className="text-gray-300 text-lg">
                г. Бишкек
                <br />
                Азия молл - 2 этаж
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300 text-center group">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <Clock className="w-10 h-10 text-blue-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">
                Режим работы
              </h3>
              <p className="text-gray-300 text-lg">
                Ежедневно
                <br />
                10:00 - 22:00
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4">
            <span className="text-blue-500">Оставьте</span>
            <span className="text-white"> заявку</span>
          </h2>
          <p className="text-center text-gray-400 text-lg mb-12">
            Заполните форму и мы свяжемся с вами в WhatsApp
          </p>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-blue-500/20">
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-white font-medium mb-2"
                >
                  Номер телефона <span className="text-blue-500">*</span>
                </label>
                <IMaskInput
                  mask="+996 000 00 00 00"
                  value={phone}
                  unmask={false}
                  onAccept={(value) => setPhone(value)}
                  placeholder="+996 XXX XX XX XX"
                  className="w-full px-4 py-3 bg-gray-700/50 border border-blue-500/30 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="comment"
                  className="block text-white font-medium mb-2"
                >
                  Комментарий <span className="text-blue-500">*</span>
                </label>
                <textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="4"
                  placeholder="Расскажите о вашем автомобиле и интересующих услугах..."
                  className="w-full px-4 py-3 bg-gray-700/50 border border-blue-500/30 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 transition-colors resize-none"
                ></textarea>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/30"
              >
                Отправить в WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 px-4 border-t border-blue-500/30">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src={logo} alt="PPF ZONE" className="w-10 h-10 rounded-lg" />
            <span className="text-2xl font-bold">
              <span className="text-blue-500">PPF</span>
              <span className="text-white"> ZONE</span>
            </span>
          </div>
          <p className="text-gray-400 mb-2">
            Профессиональная защита и детейлинг автомобилей
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 PPF ZONE. Все права защищены.
          </p>
        </div>
      </footer>
    </div>
  );
}
