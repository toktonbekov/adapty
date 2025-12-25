import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "../components/ui/Container";
import { SectionHeader } from "../components/ui/SectionHeader";

const testimonials = [
  {
    image: "https://adapty.io/assets/uploads/2024/02/Kyle2.webp",
    quote:
      "Платформа Adapty позволяет неразработчикам легко создавать и управлять A/B тестами, пейволлами, ассортиментом продуктов и ценовой структурой. У них есть отличный внешний API, который облегчает передачу связанных событий в другие аналитические инструменты.",
    author: "Кайл Смит",
    role: "Руководитель отдела данных в Smitten Dating",
    company: "Smitten",
    logoColor: "text-pink-500",
  },
  {
    image: "https://adapty.io/assets/uploads/2023/12/photo-Chris-Bick.webp",
    quote:
      "Мы работаем с Adapty с 2021 года, и я не мог бы быть более счастливым от этого. У них лучшие аналитические инструменты на рынке и все интеграции, о которых вы можете подумать. Если вы хотите увеличить доход вашего приложения, я определенно рекомендую Adapty.",
    author: "Крис Бик",
    role: "Основатель и генеральный директор, Bickster",
    company: "Bickster",
    logoColor: "text-blue-500",
  },
  {
    image: "https://adapty.io/assets/uploads/2024/02/Asman.webp",
    quote:
      "Мы выбрали Adapty за мощные возможности A/B тестирования пейволлов, которые помогли нам эффективно оптимизировать нашу стратегию монетизации. Удобная платформа, гибкое ценообразование и исключительная поддержка делают Adapty превосходным выбором.",
    author: "Ялчин Оздемир",
    role: "Основатель и генеральный директор, AppNation",
    company: "AppNation",
    logoColor: "text-white",
  },
  {
    image: "https://adapty.io/assets/uploads/2023/12/photo-Roi-Mulia.webp",
    quote:
      "Благодаря A/B тестированию Adapty, мы смогли удвоить наш месячный доход. Я не был уверен, что один инструмент может оказать такое влияние, но я стал свидетелем этого сам.",
    author: "Рой Мулия",
    role: "Основатель и генеральный директор, SocialKit",
    company: "SocialKit",
    logoColor: "text-white",
  },
  {
    image: "https://adapty.io/assets/uploads/2023/12/photo-Cem-Ortabas.webp",
    quote:
      "Мы выбрали Adapty, потому что верим, что они – лучший партнер для нашего роста. Оглядываясь назад, это было правильное решение. Команда Adapty всегда была рядом, чтобы помочь нам во время миграции и после, и их поддержка на высшем уровне.",
    author: "Джем Ортабаш",
    role: "Соучредитель и генеральный директор, HubX",
    company: "HUBX",
    logoColor: "text-white",
  },
];

export function CaseStudies() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="bg-[#111111] py-24 text-white">
      <Container>
        <SectionHeader className="mx-auto max-w-4xl mb-16 text-white">
          От Indie до Enterprise — Adapty помогает увеличить доход приложениям
          любого уровня
        </SectionHeader>

        <div className="relative mx-auto max-w-5xl">
          {/* Main Content */}
          <div className="overflow-hidden rounded-2xl bg-[#111111]">
            <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
              {/* Image */}
              <div className="relative h-[400px] w-full shrink-0 overflow-hidden rounded-xl lg:h-[450px] lg:w-[350px]">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].author}
                  className="h-full w-full object-cover transition-opacity duration-500"
                  key={`img-${currentIndex}`}
                />
              </div>

              {/* Text */}
              <div className="flex-1 py-4 animate-in fade-in slide-in-from-right-4 duration-500 key={currentIndex}">
                <p className="mb-8 text-lg font-medium leading-relaxed text-gray-200">
                  «{testimonials[currentIndex].quote}»
                </p>
                <div className="mb-2 text-xl font-bold text-white">
                  {testimonials[currentIndex].author}
                </div>
                <div className="mb-6 text-sm text-gray-500">
                  {testimonials[currentIndex].role}
                </div>
                <div
                  className={`text-2xl font-black ${testimonials[currentIndex].logoColor}`}
                >
                  {testimonials[currentIndex].company}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute -left-12 top-1/2 hidden -translate-y-1/2 p-2 text-white transition-transform hover:scale-110 md:block hover:bg-white/10 rounded-full"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute -right-12 top-1/2 hidden -translate-y-1/2 p-2 text-white transition-transform hover:scale-110 md:block hover:bg-white/10 rounded-full"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-10 w-10" />
          </button>

          {/* Pagination Dots */}
          <div className="mt-12 flex justify-center gap-3">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-4 bg-white"
                    : "bg-gray-600 hover:bg-gray-500"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
