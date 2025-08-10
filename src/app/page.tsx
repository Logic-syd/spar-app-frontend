// src/app/page.tsx
import { DealsList } from "@/components/shared/DealsList";
import { Deal } from "@/types";

// 这是一个模拟的API调用，未来会替换成真实的fetch
async function getDeals(): Promise<Deal[]> {
  // 模拟数据
  const mockDeals: Deal[] = [
    {
      id: "1",
      productName: "Chicken Breast",
      productName_de: "Hähnchenbrustfilet",
      supermarket: "Lidl",
      price: 5.99,
      unit: "kg",
      imageUrl: "https://images.unsplash.com/photo-1606842528581-8175a95a5347?q=80&w=2070&auto=format&fit=crop", // 使用占位图
      validUntil: "2025-08-16",
    },
    {
      id: "2",
      productName: "Monster Energy Drink",
      productName_de: "Monster Energy (0,5l Dose)",
      supermarket: "Kaufland",
      price: 0.88,
      unit: "Stück",
      imageUrl: "https://images.unsplash.com/photo-1622543925917-763c34d1a12a?q=80&w=1925&auto=format&fit=crop",
      validUntil: "2025-08-13",
    },
    {
      id: "3",
      productName: "Organic Eggs",
      productName_de: "Bio Eier (10 Stück)",
      supermarket: "Rewe",
      price: 2.99,
      unit: "Packung",
      imageUrl: "https://images.unsplash.com/photo-1598965775454-b6733f1a65a2?q=80&w=2070&auto=format&fit=crop",
      validUntil: "2025-08-16",
    },
    {
      id: "4",
      productName: "Avocado",
      productName_de: "Avocado, Hass",
      supermarket: "Aldi",
      price: 0.99,
      unit: "Stück",
      imageUrl: "https://images.unsplash.com/photo-1587825359194-dba41b6c1342?q=80&w=1974&auto=format&fit=crop",
      validUntil: "2025-08-16",
    },
  ];
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockDeals;
}

export default async function HomePage() {
  const deals = await getDeals();

  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Aktuelle Angebote</h1>
        <p className="text-lg text-gray-600 mt-2">Die besten Preise in deiner Nähe.</p>
      </header>

      <DealsList deals={deals} />

    </main>
  );
}