// src/components/shared/DealsList.tsx
import { Deal } from "@/types";
import { DealCard } from "./DealCard";

interface DealsListProps {
    deals: Deal[];
}

export function DealsList({ deals }: DealsListProps) {
    if (!deals || deals.length === 0) {
        return <p>Keine Angebote gefunden.</p>;
    }
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {deals.map((deal) => (
                <DealCard key={deal.id} deal={deal} />
            ))}
        </div>
    );
}