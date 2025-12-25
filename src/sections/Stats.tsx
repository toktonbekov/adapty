import { Container } from "../components/ui/Container";
import { SectionHeader } from "../components/ui/SectionHeader";

export function Stats() {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionHeader className="mx-auto max-w-3xl mb-16">
          Adapty обрабатывает доход от подписок <br />с самым высоким SLA
          уровнем в индустрии
        </SectionHeader>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="text-center">
            <div className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
              $2 млрд.
            </div>
            <div className="mt-2 text-sm font-medium text-gray-500">
              обрабатываемого дохода
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
              99.99%
            </div>
            <div className="mt-2 text-sm font-medium text-gray-500">
              времени безотказной <br /> работы
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
              2.5 млрд.
            </div>
            <div className="mt-2 text-sm font-medium text-gray-500">
              обслуживаемых <br /> пользователей
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
              60 млрд.
            </div>
            <div className="mt-2 text-sm font-medium text-gray-500">
              обращений к API / месяц
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
