import { Container } from "../components/ui/Container";
import { SectionHeader } from "../components/ui/SectionHeader";

export function Enterprise() {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionHeader className="mb-20">
          Платформа уровня Enterprise
        </SectionHeader>

        <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
          {/* Security */}
          <div className="pl-6">
            <h3 className="mb-6 text-xl font-bold text-gray-900">
              Безопасность
            </h3>
            <ul className="flex flex-col gap-4 text-gray-600 font-medium">
              <li>Сертификация SOC2</li>
              <li>Шифрование данных</li>
              <li>Круглосуточный мониторинг мошенничества</li>
            </ul>
          </div>

          {/* Reliability */}
          <div className="border-l-2 border-indigo-600 pl-6">
            <h3 className="mb-6 text-xl font-bold text-gray-900">Надежность</h3>
            <ul className="flex flex-col gap-4 text-gray-600 font-medium">
              <li>
                <span className="border-b border-gray-900 pb-0.5">
                  99.99% SLA
                </span>
              </li>
              <li>$500 млн. в год обработанных платежей в приложениях</li>
            </ul>
          </div>

          {/* Responsiveness */}
          <div className="border-l-2 border-indigo-600 pl-6">
            <h3 className="mb-6 text-xl font-bold text-gray-900">
              Отзывчивость
            </h3>
            <ul className="flex flex-col gap-4 text-gray-600 font-medium">
              <li>Выделенный менеджер по работе с клиентами</li>
              <li>Прямая связь через Slack</li>
              <li>Онлайн-чат на сайте</li>
              <li>Четыре способа связаться с нами</li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
