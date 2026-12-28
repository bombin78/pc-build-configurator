// Шаги для блока «Как это работает». Значки нарисованы так же, как
// HomeIllustration: тонкая линия, акцентный цвет у главной детали, цвета
// из CSS-переменных темы через классы stroke-*.
const STEPS = [
    {
        title: "Выбери детали",
        text: "Процессор, видеокарта, память и остальное: выбери модель для каждой части ПК.",
        // Процессор с плюсом
        icon: (
            <>
                <path d="M22 12V7M32 12V7M42 12V7M22 52v5M32 52v5M42 52v5M12 22H7M12 32H7M12 42H7M52 22h5M52 32h5M52 42h5" className="stroke-muted-foreground"/>
                <rect x="12" y="12" width="40" height="40" rx="4" className="stroke-foreground"/>
                <rect x="21" y="21" width="22" height="22" rx="2" className="stroke-primary"/>
                <path d="M32 27v10M27 32h10" className="stroke-primary"/>
            </>
        ),
    },
    {
        title: "Сохрани сборку",
        text: "Она появится в «Моих сборках». Её можно изменить или удалить в любой момент.",
        // Корпус с галочкой
        icon: (
            <>
                <rect x="7" y="7" width="34" height="46" rx="4" className="stroke-foreground"/>
                <path d="M12 53v4h7v-4M29 53v4h7v-4" className="stroke-foreground"/>
                <circle cx="20" cy="20" r="7" className="stroke-muted-foreground"/>
                <path d="M13 36h12M13 43h12" className="stroke-muted-foreground"/>
                <circle cx="41" cy="37" r="11" className="fill-background stroke-primary"/>
                <path d="M36 37l3.5 3.5L46 34" className="stroke-primary"/>
            </>
        ),
    },
    {
        title: "Поделись ею",
        text: "Сделай сборку публичной. Другие пользователи увидят её и смогут поставить лайк.",
        // Корпус и стрелки к двум людям
        icon: (
            <>
                <rect x="4" y="13" width="24" height="34" rx="4" className="stroke-foreground"/>
                <path d="M8 47v4h5v-4M19 47v4h5v-4" className="stroke-foreground"/>
                <circle cx="16" cy="23" r="5" className="stroke-muted-foreground"/>
                <path d="M10 35h12M10 41h12" className="stroke-muted-foreground"/>
                <path d="M33 28L42 21M37.5 21.2L42 21L40.6 25.3M33 36L42 43M37.5 42.8L42 43L40.6 38.7" className="stroke-primary"/>
                <circle cx="53" cy="13" r="4.5" className="stroke-foreground"/>
                <path d="M46 28a7 7 0 0 1 14 0" className="stroke-foreground"/>
                <circle cx="53" cy="41" r="4.5" className="stroke-foreground"/>
                <path d="M46 56a7 7 0 0 1 14 0" className="stroke-foreground"/>
            </>
        ),
    },
];

export function HomeSteps() {
    return (
        <section aria-labelledby="home-steps-title" className="w-full">
            <h2 id="home-steps-title" className="text-center text-2xl font-bold tracking-tight sm:text-3xl lg:text-left">
                Как это работает
            </h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
                {STEPS.map((step, index) => (
                    <li key={step.title} className="flex gap-4 rounded-xl border p-5 md:flex-col lg:p-6">
                        <svg
                            viewBox="0 0 64 64"
                            fill="none"
                            strokeWidth={1.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-16 shrink-0"
                        >
                            {step.icon}
                        </svg>
                        <div className="min-w-0">
                            <h3 className="text-lg font-semibold">
                                <span className="text-primary">{index + 1}.</span> {step.title}
                            </h3>
                            <p className="mt-1 text-pretty text-muted-foreground">{step.text}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
