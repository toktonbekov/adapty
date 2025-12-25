import { ChevronRight } from "lucide-react";
import { Container } from "../components/ui/Container";
import { SectionHeader } from "../components/ui/SectionHeader";

interface FeatureCardProps {
  title: string;
  textColor?: string;
  children: React.ReactNode;
  tags: string[];
}

function FeatureCard({
  title,
  textColor = "text-gray-900",
  children,
  tags,
}: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center">
      {/* Visual Content Area */}
      <div className="mb-8 flex h-[300px] w-full max-w-[400px] items-center justify-center overflow-hidden rounded-3xl bg-gray-50 p-6 shadow-sm ring-1 ring-gray-900/5">
        {children}
      </div>

      {/* Title */}
      <button
        className={`group mb-6 flex items-center gap-2 text-2xl font-bold ${textColor}`}
      >
        {title}{" "}
        <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
      </button>

      {/* Tags */}
      <div className="flex flex-col gap-3">
        {tags.map((tag) => (
          <div
            key={tag}
            className="rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-gray-700 shadow-sm ring-1 ring-gray-200 transition-shadow hover:shadow-md cursor-default"
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section className="py-[100px]">
      <Container>
        <SectionHeader className="mb-20">
          Управляйте своим подписочным бизнесом. <br />
          Быстрее и дешевле.
        </SectionHeader>

        <div className="grid gap-16 lg:grid-cols-3">
          {/* Developers Card */}
          <FeatureCard
            title="Для разработчиков"
            tags={[
              "Подписки SDK",
              "Сбережение на возвратах",
              "Удалённая конфигурация",
              "Резервные пейволлы",
            ]}
          >
            {/* Visual: Code Steps */}
            {/* Visual: Code Steps */}
            <img
              src="https://adapty.io/assets/uploads/2025/02/img-card-cover-sdk-install@2x.webp"
              alt="SDK Installation Features"
              className="h-full w-full object-cover"
            />
          </FeatureCard>

          {/* Owners Card */}
          <FeatureCard
            title="Для владельцев"
            textColor="text-purple-600"
            tags={[
              "Аналитика доходов",
              "Аналитика LTV",
              "Прогнозы ИИ для LTV и доходов",
            ]}
          >
            {/* Visual: Chart */}
            {/* Visual: Chart */}
            <img
              src="https://adapty.io/assets/uploads/2025/02/img-card-cover-charts@2x.webp"
              alt="Revenue Analytics Charts"
              className="h-full w-full object-cover"
            />
          </FeatureCard>

          {/* Marketers Card */}
          <FeatureCard
            title="Для маркетологов"
            tags={[
              "А/B тестирование",
              "Конструктор без кода",
              "Локализации",
              "Ориентирование",
            ]}
          >
            {/* Visual: Phones */}
            {/* Visual: Paywalls */}
            <img
              src="https://adapty.io/assets/uploads/2025/02/img-card-cover-paywalls@2x.webp"
              alt="Paywall A/B Testing"
              className="h-full w-full object-cover" // Removed object-cover to fit better if needed, but object-cover usually best for card backgrounds. Kept for consistency.
            />
          </FeatureCard>
        </div>
      </Container>
    </section>
  );
}
