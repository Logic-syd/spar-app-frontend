// src/components/shared/DealCard.tsx
import { Deal } from "@/types";
import Image from "next/image";

interface DealCardProps {
    deal: Deal;
}

export function DealCard({ deal }: DealCardProps) {
    return (
        <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 bg-white">
            <div className="relative w-full h-40">
                <Image
                    src={deal.imageUrl}
                    alt={deal.productName}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
            <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">{deal.productName}</h3>
                <p className="text-sm text-gray-500">{deal.productName_de}</p>
                <div className="mt-4 flex justify-between items-end">
                    <div>
                        <span className="text-2xl font-extrabold text-red-600">
                            {deal.price.toFixed(2)}€
                        </span>
                        <span className="text-gray-600"> / {deal.unit}</span>
                    </div>
                    <span className="font-semibold text-blue-700">{deal.supermarket}</span>
                </div>
                <p className="text-xs text-gray-400 mt-2">Gültig bis: {deal.validUntil}</p>
            </div>
        </div>
    );
}