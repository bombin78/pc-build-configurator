'use client' // error.tsx должен быть клиентским компонентом

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ErrorIllustration } from "@/components/error-illustration";

// Next.js показывает этот компонент вместо страницы, если при её отрисовке
// возникла ошибка. Шапка из app/layout.tsx остаётся на месте.
export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  return (
    <main className="flex w-full flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
      <ErrorIllustration/>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
        Что-то пошло не так
      </h1>
      <p className="mt-3 max-w-md text-lg text-pretty text-muted-foreground">
        Не получилось загрузить страницу. Попробуй ещё раз через минуту.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button size="lg" className="h-11 px-6 text-base" onClick={() => unstable_retry()}>
          Попробовать снова
        </Button>
        <Button size="lg" variant="outline" className="h-11 px-6 text-base" asChild>
          <Link href="/">На главную</Link>
        </Button>
      </div>
      {/* По этому коду ошибку можно найти в выводе сервера: docker compose logs app */}
      {error.digest && (
        <p className="mt-6 text-xs text-muted-foreground">
          Код ошибки: {error.digest}
        </p>
      )}
    </main>
  );
}
