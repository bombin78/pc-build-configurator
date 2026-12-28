import { cn } from "@/lib/utils";
import { Fan } from "@/components/home-illustration";

type Props = {
    className?: string,
}

// Рисунок для страницы ошибки: корпус ПК с выключенными деталями
// (вентиляторы стоят, синего цвета нет) и красный знак «внимание».
export function ErrorIllustration({ className }: Props) {
    return (
        <svg
            viewBox="0 0 160 220"
            fill="none"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={cn("h-auto w-48", className)}
        >
            {/* Корпус и две ножки под ним */}
            <rect x="10" y="10" width="140" height="196" rx="12" className="stroke-foreground"/>
            <rect x="20" y="20" width="120" height="176" rx="6" className="stroke-muted-foreground"/>
            <path d="M24 206v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5M118 206v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" className="stroke-foreground"/>

            {/* Материнская плата, кулер процессора и память */}
            <rect x="30" y="30" width="74" height="92" rx="3" className="stroke-foreground"/>
            <rect x="38" y="38" width="36" height="36" rx="4" className="stroke-foreground"/>
            <Fan cx={56} cy={56} r={14} stopped/>
            <path d="M82 38v36M89 38v36M96 38v36" className="stroke-muted-foreground"/>

            {/* Видеокарта с рёбрами радиатора. Заливка фоном закрывает линии платы под ней */}
            <rect x="26" y="84" width="102" height="28" rx="4" className="fill-background stroke-foreground"/>
            <path d="M37 91v14M47 91v14M57 91v14M67 91v14M77 91v14M87 91v14M97 91v14M107 91v14M117 91v14" className="stroke-muted-foreground"/>

            {/* Кожух блока питания, диск и блок питания */}
            <path d="M20 146h120" className="stroke-muted-foreground"/>
            <rect x="28" y="162" width="32" height="26" rx="3" className="stroke-foreground"/>
            <circle cx="44" cy="175" r="6" className="stroke-muted-foreground"/>
            <rect x="70" y="158" width="62" height="32" rx="4" className="stroke-foreground"/>
            <Fan cx={101} cy={174} r={12} stopped/>

            {/* Кабель от блока питания к плате: три провода и разъёмы на концах */}
            <path d="M103.5 152C103.5 143.4 89.5 139.4 89.5 128M106 152C106 142 92 138 92 128M108.5 152C108.5 140.6 94.5 136.6 94.5 128" className="stroke-muted-foreground"/>
            <path d="M100 157v-4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4M86 123v4a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-4" className="stroke-muted-foreground"/>

            {/* Знак «внимание» поверх угла корпуса */}
            <path d="M130.5 20.1a4 4 0 0 1 7 0l17 29.9a4 4 0 0 1-3.5 6h-34a4 4 0 0 1-3.5-6z" className="fill-background stroke-destructive"/>
            <path d="M134 30v12M134 48.5v.01" strokeWidth={2} className="stroke-destructive"/>
        </svg>
    );
}
