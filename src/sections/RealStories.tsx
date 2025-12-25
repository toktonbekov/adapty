import {
  ChevronRight,
  CheckSquare,
  Image as ImageIcon,
  Map,
  Newspaper,
  Ghost,
  Heart,
  Smile,
  ScanFace,
  Camera,
} from "lucide-react";
import { Container } from "../components/ui/Container";
import { SectionHeader } from "../components/ui/SectionHeader";
import { cn } from "../lib/utils";

interface StoryCardProps {
  icon: React.ReactNode;
  title: string;
  category: string;
  metric: string;
  metricColor?: string;
  description: string;
}

function StoryCard({
  icon,
  title,
  category,
  metric,
  metricColor = "text-indigo-600",
  description,
}: StoryCardProps) {
  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 duration-300">
      <div className="mb-4 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 border border-gray-100">
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-gray-900">{title}</h3>
          <p className="text-xs text-gray-500">{category}</p>
        </div>
      </div>

      <div className={cn("mb-2 text-xl font-bold", metricColor)}>{metric}</div>

      <p className="mb-8 flex-1 text-sm text-gray-600">{description}</p>

      <button className="mt-auto w-full rounded-lg border border-gray-200 py-2.5 text-center text-sm font-bold text-gray-900 hover:bg-gray-50 hover:border-gray-300 transition-colors flex items-center justify-center group">
        Подробнее{" "}
        <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
}

const stories = [
  {
    icon: <CheckSquare className="text-blue-500" />,
    title: "Productivity app",
    category: "Продуктивность",
    metric: "+50% общей выручки",
    metricColor: "text-blue-600",
    description: "Как ценовые тесты раскрыли потенциал",
  },
  {
    icon: <ImageIcon className="text-purple-500" />,
    title: "Text on Pic",
    category: "Фото и видео",
    metric: "Рост MRR более 30%",
    metricColor: "text-purple-600",
    description: "Как увеличить доход с помощью правильных тестов",
  },
  {
    icon: <Map className="text-indigo-500" />,
    title: "Trip planning",
    category: "Путешествия",
    metric: "+102% рост ARPU",
    metricColor: "text-indigo-600",
    description: "Новая онбординг удвоила доход с пользователя",
  },
  {
    icon: <Newspaper className="text-gray-900" />,
    title: "Going Merry",
    category: "Издатель приложения",
    metric: "Рост MRR в 5 раз",
    metricColor: "text-blue-600",
    description:
      "Как масштабировать доход от подписок с помощью Paywall Builder",
  },
  {
    icon: <Ghost className="text-cyan-500" />,
    title: "Shmoody",
    category: "Ментальное здоровье",
    metric: "ARR вырос с $0 до $2M",
    metricColor: "text-green-600",
    description: "Как вырасти от бесплатного приложения до $2M ARR с Adapty",
  },
  {
    icon: <Heart className="text-orange-500" />,
    title: "Lively",
    category: "Здоровье и фитнес",
    metric: "На 83% меньше возвратов",
    metricColor: "text-orange-600",
    description: "Сэкономлено 82% потенциально дохода",
  },
  {
    icon: <Smile className="text-pink-500" />,
    title: "Glam AI",
    category: "Макияж и красота",
    metric: "ROAS от Adapty – 108%",
    metricColor: "text-pink-600",
    description: "До 1.2 млн долларов в год за 3 месяца",
  },
  {
    icon: <ScanFace className="text-red-500" />,
    title: "Pepapp",
    category: "Здоровье и фитнес",
    metric: "Окупаемость – 400%",
    metricColor: "text-red-600",
    description: "Как сделать Adapty бесплатным с помощью Refund Saver",
  },
  {
    icon: <Camera className="text-green-500" />,
    title: "Fotorama",
    category: "Фото и видео",
    metric: "-40% возвратов",
    metricColor: "text-green-600",
    description: "Как снизить уровень возвратов с помощью Adapty",
  },
];

export function RealStories() {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionHeader className="mb-16">
          Реальные истории роста наших клиентов
        </SectionHeader>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story, i) => (
            <StoryCard key={i} {...story} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#"
            className="inline-flex items-center font-bold text-gray-900 hover:text-indigo-600 transition-colors"
          >
            Открыть все кейсы <ChevronRight className="ml-1 h-4 w-4" />
          </a>
        </div>
      </Container>
    </section>
  );
}
