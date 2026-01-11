import { Metadata } from "next"

import { ProductCard } from "@/components/product-card"

export const metadata = {
  title: "Products",
  description: "Browse our collection",
}

const products = [
  {
    id: "1",
    name: "Classic White Tee",
    category: "T-Shirts",
    price: 29.99,
    image: "/placeholder-clothing.jpg",
  },
  {
    id: "2",
    name: "Denim Jacket",
    category: "Outerwear",
    price: 89.99,
    image: "/placeholder-clothing.jpg",
  },
  {
    id: "3",
    name: "Slim Fit Jeans",
    category: "Pants",
    price: 59.99,
    image: "/placeholder-clothing.jpg",
  },
  {
    id: "4",
    name: "Pullover Hoodie",
    category: "Sweatshirts",
    price: 49.99,
    image: "/placeholder-clothing.jpg",
  },
  {
    id: "5",
    name: "Summer Shorts",
    category: "Shorts",
    price: 34.99,
    image: "/placeholder-clothing.jpg",
  },
  {
    id: "6",
    name: "Baseball Cap",
    category: "Accessories",
    price: 24.99,
    image: "/placeholder-clothing.jpg",
  },
  {
    id: "7",
    name: "Socks Pack (3)",
    category: "Accessories",
    price: 14.99,
    image: "/placeholder-clothing.jpg",
  },
  {
    id: "8",
    name: "Bomber Jacket",
    category: "Outerwear",
    price: 99.99,
    image: "/placeholder-clothing.jpg",
  },
]

export default function ProductsPage() {
  return (
    <div className="container py-12">
      <div className="flex flex-col items-start gap-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Products</h1>
        <p className="text-muted-foreground">
          Explore our latest collection of premium clothing.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
