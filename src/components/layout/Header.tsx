import { ChevronDown } from "lucide-react";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-transparent bg-white/80 backdrop-blur-md transition-all duration-200">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-gray-900">
              adapty
            </span>
            <div className="flex items-center rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-bold text-gray-600">
              RU <ChevronDown className="ml-1 h-3 w-3" />
            </div>
          </a>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#"
              className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Продукт <ChevronDown className="ml-1 h-4 w-4" />
            </a>
            <a
              href="#"
              className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Кейсы <ChevronDown className="ml-1 h-4 w-4" />
            </a>
            <a
              href="#"
              className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Ресурсы <ChevronDown className="ml-1 h-4 w-4" />
            </a>
            <a
              href="#"
              className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Документация <ChevronDown className="ml-1 h-4 w-4" />
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Цены
            </a>
            <a
              href="#"
              className="text-sm font-bold text-orange-500 hover:text-orange-600"
            >
              web2app
            </a>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden text-sm font-medium text-gray-900 hover:text-indigo-600 md:block"
          >
            Войти
          </a>
          <Button variant="secondary" className="hidden md:inline-flex">
            Начать &gt;
          </Button>
          <Button>Запись на демо &gt;</Button>
        </div>
      </Container>
    </header>
  );
}
