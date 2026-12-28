import { Button } from "@/components/ui/button";
import { NotFoundIllustration } from "@/components/not-found-illustration";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex w-full flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
      <NotFoundIllustration/>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
        Страница не найдена
      </h1>
      <p className="mt-3 max-w-md text-lg text-pretty text-muted-foreground">
        Возможно, адрес введён с ошибкой или страницу удалили.
      </p>
      <Button size="lg" className="mt-8 h-11 px-6 text-base" asChild>
        <Link href="/">На главную</Link>
      </Button>
    </main>
  );
}
