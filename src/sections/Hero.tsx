import { ChevronRight } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FDFBF9] pt-32 pb-20 lg:pt-40 lg:pb-32">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
        {/* Left Content */}
        <div className="max-w-2xl">
          {/* Badge */}
          <a
            href="#"
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-100"
          >
            <span className="rounded bg-indigo-200 px-1.5 py-0.5 text-indigo-700">
              Гайд
            </span>
            Как вырасти до $100K | Скачать
            <ChevronRight className="h-3 w-3" />
          </a>

          <h1 className="mb-6 text-5xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-6xl">
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Платформа
            </span>{" "}
            <br />
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              для роста
            </span>{" "}
            <br />
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              мобильных
            </span>{" "}
            <br />
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              приложений
            </span>
          </h1>

          <p className="mb-8 text-lg leading-relaxed text-gray-600 sm:max-w-md">
            Сэкономьте месяцы на внедрении подписок и удвойте доход от
            приложения благодаря эффективному управлению пейволлами.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-xs">
              <input
                type="email"
                placeholder="Email адрес"
                className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-4 pr-32 text-sm outline-none ring-offset-2 focus:ring-2 focus:ring-indigo-500"
              />
              <div className="absolute top-1 right-1 bottom-1">
                <Button className="h-full px-6 rounded-md">
                  Начать <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
            <Button
              variant="link"
              className="font-semibold text-indigo-600 sm:w-auto"
            >
              Запись на демо <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right Content / Image */}
        <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
          {/* Abstract visual since we don't have the exact image asset yet */}
          <div className="relative z-10">
            {/* Main Dashboard Image */}
            <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-gray-900/10">
              <img
                src="https://adapty.io/assets/uploads/2025/02/adapty-overview@2x.webp"
                alt="Adapty Dashboard Overview"
                className="w-full h-auto"
              />
            </div>

            {/* Floating Phone Preview */}
            <div className="absolute -left-4 -bottom-10 w-[40%] max-w-[200px] lg:-left-12 lg:-bottom-12 lg:w-[45%]">
              <img
                src="https://adapty.io/assets/uploads/2025/02/adapty-paywall-demo-preview@2x.webp"
                alt="Paywall Demo"
                className="w-full h-auto drop-shadow-2xl rounded-[2rem] border-4 border-gray-900/90"
              />
            </div>
          </div>

          {/* Decor blobs */}
          <div className="absolute -top-20 -right-20 -z-10 h-[400px] w-[400px] rounded-full bg-indigo-50 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 -z-10 h-[400px] w-[400px] rounded-full bg-purple-50 blur-3xl" />
        </div>
      </Container>

      {/* Trusted By Section (Bottom of Hero) */}
      <Container className="mt-12 border-t border-gray-100 pt-10">
        <p className="text-center text-sm font-medium text-gray-500 mb-8">
          Доверяют более 15,000+ приложений и крупнейших мировых издателей
          приложений
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale transition-all hover:grayscale-0">
          {/* Text Placeholders for Logos */}
          <span className="text-xl font-black text-gray-800">FEELD</span>
          <span className="text-xl font-bold text-gray-800">bumble</span>
          <span className="text-xl font-medium text-gray-800">weewoo</span>
          <span className="text-xl font-bold text-gray-800">AppNation</span>
          <span className="text-xl font-bold text-gray-800">almus</span>
          <span className="text-xl font-medium text-gray-800">
            impala studios
          </span>
          <span className="text-xl font-black text-gray-800">HUBX</span>
        </div>
      </Container>
    </section>
  );
}
