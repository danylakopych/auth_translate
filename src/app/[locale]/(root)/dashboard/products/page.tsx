// app/dashboard/products/page.tsx
import ProductsList from "@/components/ProductsList";
import { getProducts } from "@/lib/actions/product.actions";
import { getCurrentUser } from "@/lib/actions/user.actions";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";


export default async function ProductsPage() {
  const user = await getCurrentUser();
  const t = await getTranslations('Products');

  if (!user) {
    redirect("/sign-in");
  }

  const products = await getProducts();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{t("title")}</h1>
      <ProductsList initialProducts={products} />
    </div>
  );
}