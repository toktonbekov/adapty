import { ChevronRight } from "lucide-react";
import { Container } from "../components/ui/Container";
import { cn } from "../lib/utils";

interface FeatureBlockProps {
  title: string;
  description: string;
  linkText: string;
  imageSrc?: string;
  imageAlt?: string;
  isReversed?: boolean;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    logo: React.ReactNode;
    avatarUrl?: string;
  };
  customVisual?: React.ReactNode;
}

function FeatureBlock({
  title,
  description,
  linkText,
  imageSrc,
  imageAlt,
  isReversed = false,
  testimonial,
  customVisual,
}: FeatureBlockProps) {
  return (
    <div className="py-10">
      <Container>
        <div
          className={cn(
            "grid gap-16 lg:grid-cols-2 lg:items-center",
            isReversed && "lg:grid-flow-dense"
          )}
        >
          {/* Visual Side */}
          <div className={cn(isReversed && "lg:col-start-2")}>
            {customVisual ? (
              customVisual
            ) : (
              <div className="overflow-hidden rounded-3xl bg-gray-100 shadow-xl ring-1 ring-gray-900/5 transition-transform hover:scale-[1.02] duration-500">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Text Side */}
          <div className={cn(isReversed && "lg:col-start-1")}>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              {title}
            </h2>
            <p className="mb-8 text-lg text-gray-600">{description}</p>

            <button className="group mb-12 flex items-center gap-2 font-bold text-gray-900 transition-all duration-300 hover:scale-105 hover:text-indigo-600">
              {linkText}{" "}
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            {testimonial && (
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="mb-4 text-2xl font-bold text-gray-900">
                  {testimonial.logo}
                </div>
                <p className="mb-6 text-sm italic text-gray-600">
                  «{testimonial.quote}»
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-200">
                    {testimonial.avatarUrl ? (
                      <img
                        src={testimonial.avatarUrl}
                        alt={testimonial.author}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-gray-300" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">
                      {testimonial.author}
                    </div>
                    <div className="text-xs text-gray-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

// Logo Grid Component for the last block
function IntegrationsGrid() {
  const logos = [
    "Airbridge",
    "adjust",
    "amazon s3",
    "Amplitude",
    "Apple Ads",
    "AppsFlyer",
    "AppMetrica",
    "ASAPTY",
    "branch",
    "braze",
    "facebook",
    "Firebase",
    "Google Cloud",
    "mixpanel",
    "OneSignal",
    "PostHog",
    "PUSHWOOSH",
    "acquire",
    "singular",
    "stripe",
    "tenjin",
    "webhooks",
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#449FAB] p-8 shadow-xl">
      <div className="mb-8 text-center bg-white rounded-lg py-3 px-6 font-bold text-gray-900 shadow-sm mx-auto w-max max-w-full">
        События покупок в приложении
      </div>

      <div className="flex flex-col items-center gap-2 mb-8 text-white">
        <div className="text-2xl font-bold">adapty</div>
        <ChevronRight className="rotate-90 h-6 w-6" />
      </div>

      <div className="grid grid-cols-4 gap-3">
        {logos.map((logo, i) => (
          <div
            key={i}
            className="flex h-12 items-center justify-center rounded bg-white p-2 shadow-sm text-[10px] font-bold text-gray-600 uppercase tracking-tighter text-center"
          >
            {logo}
          </div>
        ))}
      </div>
    </div>
  );
}

export function FeatureRows() {
  return (
    <section className="bg-white pb-24">
      {/* 1. Paywall A/B Testing */}
      <FeatureBlock
        title="Тестируйте пейволлы без релизов приложения"
        description="Управляйте пейволлами, таргетируйте их, локализуйте и персонализируйте не выходя из браузера."
        linkText="Больше про A/B-тесты"
        imageSrc="https://adapty.io/assets/uploads/2025/05/paywall-ab-testing@2x.webp"
        isReversed={true}
        testimonial={{
          logo: (
            <span className="flex items-center gap-2">
              <div className="h-6 w-6 bg-black rounded-tl-lg rounded-br-lg"></div>{" "}
              smartist
            </span>
          ),
          quote:
            "Будь то A/B-тестирование пейволлов, прогнозирование LTV или анализ показателей подписки, Adapty — это идеальный набор инструментов для роста приложения.",
          author: "Ильгар Тали",
          role: "Основатель и директор по позиционированию",
        }}
      />

      {/* 2. Refund Rate */}
      <FeatureBlock
        title="Сократите ставку возврата на 40%"
        description="Перестаньте терять доход из-за возвратов – Adapty автоматически делится данными о действиях пользователей с Apple для запросов на возврат и уменьшает их."
        linkText="Настройка Refund Saver"
        imageSrc="https://adapty.io/assets/uploads/2025/05/refund-rate@2x-768x576.webp"
        testimonial={{
          logo: <span className="text-green-500">Fotorama</span>,
          quote:
            "Я никогда не думала, что возврат денег может иметь такое значение. Мы просто щелкнули выключателем, настроили его, и вдруг нам показалось, что мы перестали позволять деньгам ускользать.",
          author: "Берк Чагатай Албайрак",
          role: "Старший менеджер по продуктам",
        }}
      />

      {/* 3. Analytics */}
      <FeatureBlock
        title="Смотрите показатели подписок в любой момент"
        description="Следите за экономикой приложения в реальном времени, используя готовую систему аналитики с более чем 20 показателями."
        linkText="Больше об аналитике"
        imageSrc="https://adapty.io/assets/uploads/2024/01/app-monetization-strategies@2x.webp"
        isReversed={true}
        testimonial={{
          logo: (
            <span className="flex items-center gap-2 text-orange-500 font-bold">
              Moonly
            </span>
          ),
          quote:
            "Аналитика Adapty предоставляет неоценимые сведения об успешности нашего приложения. Благодаря подробным показателям дохода, оттока и ARPU, мы принимаем обоснованные решения для оптимизации нашей финансовой стратегии.",
          author: "Николай Чеботарев",
          role: "Руководитель UA в Moonly.app",
        }}
      />

      {/* 4. Paywall Builder */}
      <FeatureBlock
        title="Конструктор пейволлов"
        description="Создавайте красивые нативные пейволлы для iOS, Android, Flutter и React Native без единой строчки кода."
        linkText="Больше о создании пейволлов"
        imageSrc="https://adapty.io/assets/uploads/2024/01/no-code-paywall-builder@2x.webp"
        testimonial={{
          logo: <span className="text-blue-500">Moodworks Inc</span>,
          quote:
            "Конструктор пейволлов и инструменты A/B-тестирования Adapty в сочетании друг с другом — это революция для всех, кто пытается проводить много тестов и находить быстрые выигрышные решения.",
          author: "Майк МакСуини",
          role: "Директор по продукту",
        }}
      />

      {/* 5. FunnelFox */}
      <FeatureBlock
        title="Быстро увеличьте доход от приложения с помощью веб-воронок"
        description="Создавайте и запускайте веб-воронки для приложений, интегрируйте платежи, оптимизируйте с помощью A/B-тестирования и развивайтесь по всему миру — всё в одной платформе, без необходимости в программировании."
        linkText="Познакомьтесь с FunnelFox"
        imageSrc="https://adapty.io/assets/uploads/2025/04/funnelfox-feature@2x-768x631.webp"
        isReversed={true}
      />

      {/* 6. Integrations (Purchase Events) */}
      <FeatureBlock
        title="Синхронизируйте данные о покупках с другими сервисами"
        description="Отправляйте подписочные события в сервисы аналитики и атрибуции."
        linkText="Больше об интеграциях"
        customVisual={<IntegrationsGrid />}
        testimonial={{
          logo: <span className="text-blue-600 font-black">Bickster</span>,
          quote:
            "У них есть отличный внешний API, который позволяет легко передавать связанные события в другие инструменты аналитики, такие как Amplitude и Mixpanel.",
          author: "Крис Бик",
          role: "Основатель и генеральный директор",
        }}
      />
    </section>
  );
}
