import { Linkedin, Github, Youtube } from "lucide-react";
import { Container } from "../ui/Container";

// Custom X icon since lucide-react might default to generic Twitter or Close icon
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

// Discord icon
function DiscordIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z" />
    </svg>
  );
}

// Columns Data
const columns = [
  {
    title: "Менеджмент пейволлов",
    links: [
      "Конструктор пейволлов",
      "Конструктор онбординга",
      "AI генератор",
      "A/B тестирование",
      "Автопилот",
      "Таргетинг",
      "Локализация",
      "Удаленная конфигурация",
    ],
  },
  {
    title: "Роли",
    links: ["Для разработчиков", "Для маркетологов", "Для владельцев"],
  },
  {
    title: "Сравнение",
    links: ["RevenueCat", "Purchasely", "Qonversion", "Superwall"],
  },
  {
    title: "Ресурсы",
    links: [
      "Блог",
      "Гайды",
      "Подкасты",
      "Вебинары",
      "Мероприятия",
      "Глоссарий",
      "Документация",
      "Галерея пейволлов",
      "Модель прогнозирования LTV",
      "Финансовый календарь Apple",
      "Проверка чеков Apple",
      "Калькулятор подписки",
      "Калькулятор экономии с возвратов",
      "Отчеты по рынку подписок",
      "Сообщество",
    ],
  },
  {
    title: "Аналитика",
    links: [
      "Аналитика доходов",
      "Аналитика LTV",
      "Прогнозирование",
      "Менеджер Apple Ads",
    ],
  },
  {
    title: "Инфраструктура",
    links: [
      "SDK для подписок",
      "Синхронизация",
      "Резервные пейволлы",
      "Контроль возвратов",
      "Интеграции",
    ],
  },
  {
    title: "Уровни",
    links: ["Инди", "Стартапы", "Издательство", "Предприятие"],
  },
  {
    title: "SDK",
    links: [
      "iOS",
      "Android",
      "React Native",
      "Flutter",
      "FlutterFlow",
      "Kotlin Multiplatform",
      "Capacitor",
      "Unity",
      "Stripe",
    ],
  },
  {
    title: "Кейсы клиентов",
    links: [
      "Интеграция подписок",
      "Увеличение доходов",
      "Производительность",
      "Читать кейсы клиентов",
    ],
  },
  {
    title: "Компания",
    links: [
      "О нас",
      "Контакты",
      "Карьера",
      "Условия",
      "Конфиденциальность",
      "Защита данных",
      "Состояние системы",
      "Соответствие SOC2",
      "Партнёрство",
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10">
      <Container>
        {/* CTA Section */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between pb-20 border-b border-white/10">
          <h2 className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl text-white">
            Начните сегодня или запланируйте демонстрацию для вашего личного
            онбординга
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="rounded-md border border-white px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-black transition-colors uppercase">
              Начать бесплатно
            </button>
            <button className="rounded-md bg-[#6C38FF] px-6 py-3 text-sm font-bold text-white hover:bg-[#5829d6] transition-colors uppercase">
              Записаться на <br className="hidden sm:block" /> демонстрацию
            </button>
          </div>
        </div>

        {/* Logo and Socials */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between py-12">
          <div className="text-2xl font-bold flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-black rounded-sm transform rotate-45" />
            </div>
            adapty
          </div>

          <div className="flex gap-6">
            <a
              href="#"
              className="text-white hover:text-[#6C38FF] transition-colors"
            >
              <XIcon className="h-6 w-6" />
            </a>
            <a
              href="#"
              className="text-white hover:text-[#6C38FF] transition-colors"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="#"
              className="text-white hover:text-[#6C38FF] transition-colors"
            >
              <DiscordIcon className="h-6 w-6" />
            </a>
            <a
              href="#"
              className="text-white hover:text-[#6C38FF] transition-colors"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="#"
              className="text-white hover:text-[#6C38FF] transition-colors"
            >
              <Youtube className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5 text-sm mb-20">
          {/* Column 1 */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-bold text-white mb-4">{columns[0].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[0].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">{columns[5].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[5].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-bold text-white mb-4">{columns[1].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[1].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">{columns[6].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[6].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">{columns[8].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[8].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-bold text-white mb-4">{columns[2].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[2].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">{columns[7].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[7].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-bold text-white mb-4">{columns[3].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[3].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 5 */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-bold text-white mb-4">{columns[4].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[4].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">{columns[9].title}</h3>
              <ul className="space-y-2 text-gray-400">
                {columns[9].links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <div>© 2025 Adapty Tech Inc.</div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 cursor-pointer transition-colors text-gray-300">
            <img
              src="https://flagcdn.com/w20/ru.png"
              alt="Russian"
              className="w-4 h-3"
            />
            Русский
          </div>
        </div>
      </Container>
    </footer>
  );
}
