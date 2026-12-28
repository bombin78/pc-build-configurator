import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
    name: string;
    price: number;
    onClick?: () => void;
}

export function ComponentCard({
    name,
    price,
    onClick
}: Props) {
    return (
        <Card size="sm" className="transition-shadow hover:ring-foreground/25">
            <CardHeader className="min-h-0 flex-1 pb-2">
                <CardTitle className="text-base font-medium leading-tight">{name}</CardTitle>
                <CardDescription className="text-base font-bold text-foreground tabular-nums">
                    { new Intl.NumberFormat('ru-RU').format(price) }
                </CardDescription>
            </CardHeader>
            {/* Кнопка занимает всю плашку. Рамка фокуса — внутрь (ring-inset):
                снаружи её обрезал бы overflow-hidden у Card */}
            <CardFooter className="p-0">
                <Button
                    variant="ghost"
                    className="h-11 w-full rounded-t-none rounded-b-xl border-0 text-foreground/60 hover:bg-foreground/5 hover:text-foreground/80 focus-visible:ring-inset active:not-aria-[haspopup]:translate-y-0 dark:hover:bg-foreground/5"
                    onClick={onClick}
                >
                    <Plus className="h-4 w-4"/>
                    Добавить
                </Button>
            </CardFooter>
        </Card>
    );
}
