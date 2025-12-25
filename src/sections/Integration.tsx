import {
  ChevronRight,
  Copy,
  Terminal,
  Layers,
  Code2,
  Globe,
  CreditCard,
  Smartphone,
} from "lucide-react";
import { Container } from "../components/ui/Container";
import { SectionHeader } from "../components/ui/SectionHeader";

interface SdkCardProps {
  icon: React.ReactNode;
  name: string;
}

function SdkCard({ icon, name }: SdkCardProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10 hover:border-white/20 cursor-pointer group">
      <div className="text-gray-400 transition-colors group-hover:text-white">
        {icon}
      </div>
      <div className="text-sm font-medium text-gray-300 group-hover:text-white">
        {name}
      </div>
    </div>
  );
}

export function Integration() {
  return (
    <section className="bg-[#111111] py-24 text-white">
      <Container>
        <SectionHeader className="mx-auto max-w-3xl mb-20 text-white">
          Интегрируйте покупки в приложении <br />с помощью нескольких строк
          кода
        </SectionHeader>

        <div className="mb-24 grid gap-12 lg:grid-cols-2">
          {/* Left Side */}
          <div className="flex flex-col justify-center">
            <p className="mb-8 text-lg text-gray-400">
              Интегрируйте IAP за несколько часов без серверного кодирования с
              помощью простого и удобного SDK. А дальше, Adapty будет управлять
              работой и состоянием каждой вашей подписки – от активации, до
              возврата.
            </p>

            <a
              href="#"
              className="mb-12 inline-flex items-center text-sm font-bold text-white hover:text-indigo-400"
            >
              Быстрая интеграция <ChevronRight className="ml-1 h-4 w-4" />
            </a>

            {/* Testimonial Card */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="mb-4 flex items-center gap-2 text-xl font-bold text-pink-500">
                <span className="text-2xl">🌸</span> Smitten
              </div>
              <p className="mb-6 text-sm italic text-gray-300">
                «С SDK Adapty, добавить покупки в приложение оказалось проще
                простого. С помощью всего нескольких строк кода я смог без
                проблем добавить подписки как для iOS, так и для Android.»
              </p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-orange-400" />{" "}
                {/* Avatar placeholder */}
                <div>
                  <div className="text-sm font-bold">Магнус Олафссон</div>
                  <div className="text-xs text-gray-500">
                    Главный технический директор в Smitten
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Code Block */}
          {/* Using div instead of screenshot as requested */}
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#1e1e1e] shadow-2xl">
            {/* Tab Bar */}
            <div className="flex items-center border-b border-white/5 bg-[#252526] px-4">
              <div className="mr-8 flex gap-6 overflow-x-auto py-3 text-xs font-medium text-gray-400 scrollbar-hide">
                <button className="text-white border-b-2 border-indigo-500 pb-2.5 -mb-3">
                  Swift
                </button>
                <button className="hover:text-white transition-colors">
                  Kotlin
                </button>
                <button className="hover:text-white transition-colors">
                  React Native
                </button>
                <button className="hover:text-white transition-colors">
                  Flutter
                </button>
                <button className="hover:text-white transition-colors">
                  Unity
                </button>
              </div>
              <div className="ml-auto text-gray-500">
                <Copy className="h-4 w-4 cursor-pointer hover:text-white" />
              </div>
            </div>

            {/* Code Content */}
            <div className="p-6 font-mono text-xs leading-relaxed overflow-x-auto">
              <div className="grid grid-cols-[20px_1fr] gap-4">
                <div className="text-right text-gray-600 select-none">
                  1<br />2<br />3<br />4<br />5<br />6<br />7<br />8<br />9
                  <br />
                  10
                  <br />
                  11
                  <br />
                  12
                  <br />
                  13
                  <br />
                  14
                  <br />
                  15
                </div>
                <div className="text-gray-300">
                  <span className="text-gray-500">// Your app's code</span>{" "}
                  <br />
                  <span className="text-purple-400">import</span> Adapty <br />
                  <br />
                  <span className="text-purple-400">do</span> {"{"} <br />
                  {"  "}
                  <span className="text-purple-400">try await</span>{" "}
                  Adapty.activate(
                  <span className="text-green-400">"PUBLIC_SDK_KEY"</span>)
                  <br />
                  <br />
                  {"  "}
                  <span className="text-gray-500">
                    // Make a purchase, Adapty handles the rest
                  </span>{" "}
                  <br />
                  {"  "}
                  <span className="text-purple-400">let</span> purchaseResult ={" "}
                  <span className="text-purple-400">try await</span> Adapty.
                  <span className="text-blue-400">
                    makePurchase
                  </span>(product) <br />
                  {"  "}
                  <span className="text-gray-500">
                    // successful purchase
                  </span>{" "}
                  <br />
                  {"}"} <span className="text-purple-400">catch</span> {"{"}{" "}
                  <br />
                  {"  "}
                  <span className="text-gray-500">
                    // handle the error
                  </span>{" "}
                  <br />
                  {"}"} <br />
                  <br />
                  <br />
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="flex items-center justify-between border-t border-white/5 bg-[#252526] px-4 py-2 text-[10px] text-gray-400">
              <div className="flex items-center gap-1.5">
                <Terminal className="h-3 w-3" />
                GitHub <span className="text-gray-600">100% Open Source</span>
              </div>
              <div className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors">
                Go to GitHub <ChevronRight className="h-3 w-3" />
              </div>
            </div>
          </div>
        </div>

        <h3 className="mb-10 text-center text-2xl font-bold">
          Установите SDK для своей платформы
        </h3>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          <SdkCard
            icon={<Smartphone className="h-8 w-8 text-orange-500" />}
            name="Swift SDK"
          />
          <SdkCard
            icon={<Smartphone className="h-8 w-8 text-purple-500" />}
            name="Kotlin SDK"
          />
          <SdkCard
            icon={<Code2 className="h-8 w-8 text-blue-400" />}
            name="React Native SDK"
          />
          <SdkCard
            icon={<Layers className="h-8 w-8 text-white" />}
            name="Unity SDK"
          />
          <SdkCard
            icon={<Layers className="h-8 w-8 text-cyan-400" />}
            name="Flutter SDK"
          />

          <SdkCard
            icon={<Layers className="h-8 w-8 text-blue-500" />}
            name="Capacitor SDK"
          />
          <SdkCard
            icon={<Smartphone className="h-8 w-8 text-purple-400" />}
            name="Kotlin Multiplatform"
          />
          <SdkCard
            icon={<Layers className="h-8 w-8 text-purple-500" />}
            name="FlutterFlow"
          />
          <SdkCard
            icon={<Globe className="h-8 w-8 text-blue-300" />}
            name="Web API"
          />
          <SdkCard
            icon={<CreditCard className="h-8 w-8 text-indigo-400" />}
            name="Stripe"
          />
        </div>
      </Container>
    </section>
  );
}
