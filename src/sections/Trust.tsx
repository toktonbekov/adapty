import { Star } from "lucide-react";
import { Container } from "../components/ui/Container";
import { SectionHeader } from "../components/ui/SectionHeader";

export function Trust() {
  const stars = Array(5).fill(0);
  const badges = [
    "https://adapty.io/assets/uploads/2025/03/g2-best_results-winter_2025.svg",
    "https://adapty.io/assets/uploads/2025/03/g2-high_performer-winter_2025.svg",
    "https://adapty.io/assets/uploads/2025/03/g2-best_usability-winter_2025.svg",
    "https://adapty.io/assets/uploads/2025/03/g2-best_relationship-winter_2025.svg",
    "https://adapty.io/assets/uploads/2025/03/g2-most_implementable-winter_2025.svg",
  ];

  return (
    <section className="bg-[#FDFBF9] py-24">
      <Container className="text-center">
        <SectionHeader className="mb-10">
          Доверие к удобству и обслуживанию клиентов
        </SectionHeader>

        <div className="mb-12 flex items-center justify-center gap-2">
          <div className="flex text-gray-400">
            {stars.map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <span className="text-sm text-gray-500">На основе 500+ отзывов</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          {badges.map((src, i) => (
            <div
              key={i}
              className="w-24 opacity-90 hover:opacity-100 transition-opacity"
            >
              <img src={src} alt="G2 Badge" className="w-full" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
