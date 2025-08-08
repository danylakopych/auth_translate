"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { toast } from "sonner";

type Product = {
  id: string;
  name: string;
  price: number;
};

interface ProductsListProps {
  initialProducts: Product[];
}

export default function ProductsList({ initialProducts }: ProductsListProps) {
  const [products, setProducts] = useState(initialProducts);

  const t = useTranslations('ProductsList');

  useEffect(() => {
    if (products.length === 0) {
      toast("No products found");
    }
  }, [products]);

  return (
    <>
      {products.length === 0 ? (
        <p>{t("notFound")}</p>
      ) : (
        <ul className="space-y-2">
          {products.map((product) => (
            <li key={product.id} className="border p-2 rounded">
              <p><strong>{product.name}</strong></p>
              <p className="text-sm text-gray-500">{t("price")}: ${product.price}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
