import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Search, Heart, User, Menu } from "lucide-react"

export default function HomePage() {
  const featuredProducts = [
    { id: 1, name: "Classic White Shirt", price: 49.99, image: "/white-dress-shirt.jpg", category: "Shirts" },
    { id: 2, name: "Slim Fit Jeans", price: 79.99, image: "/blue-slim-fit-jeans.jpg", category: "Pants" },
    { id: 3, name: "Leather Jacket", price: 199.99, image: "/black-leather-jacket.png", category: "Outerwear" },
    { id: 4, name: "Summer Dress", price: 89.99, image: "/floral-summer-dress.png", category: "Dresses" },
    { id: 5, name: "Wool Sweater", price: 69.99, image: "/gray-wool-sweater.jpg", category: "Knitwear" },
    { id: 6, name: "Running Shoes", price: 129.99, image: "/white-running-sneakers.jpg", category: "Footwear" },
    { id: 7, name: "Cotton T-Shirt", price: 29.99, image: "/black-cotton-tshirt.jpg", category: "Shirts" },
    { id: 8, name: "Denim Jacket", price: 99.99, image: "/blue-denim-jacket.jpg", category: "Outerwear" },
  ]

  const categories = [
    { name: "New Arrivals", image: "/fashion-new-arrivals-clothing.jpg", count: "120+ items" },
    { name: "Men", image: "/mens-fashion.png", count: "250+ items" },
    { name: "Women", image: "/womens-fashion.png", count: "300+ items" },
    { name: "Accessories", image: "/fashion-accessories-bags-belts.jpg", count: "80+ items" },
  ]

  return (
    <div className="min-h-screen bg-background">

      <section className="relative bg-muted/30">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-foreground text-background text-xs font-semibold px-3 py-1 rounded-full mb-4">
                NEW COLLECTION
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance mb-6">Discover Your Style</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Explore our curated collection of premium clothing. From timeless classics to the latest trends, find
                pieces that express your unique style.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg">Shop Now</Button>
                <Button size="lg" variant="outline">
                  View Collection
                </Button>
              </div>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <img src="/fashion-model-wearing-modern-clothing.jpg" alt="Fashion model" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`#${category.name.toLowerCase().replace(" ", "-")}`}
              className="group relative h-64 rounded-lg overflow-hidden bg-muted"
            >
              <img
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                <p className="text-sm text-white/80">{category.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Button variant="ghost">View All</Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden mb-3">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Quick Add
                </Button>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">{product.category}</p>
                <h3 className="font-medium text-sm">{product.name}</h3>
                <p className="font-semibold">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-foreground rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                  />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Free Shipping</h3>
              <p className="text-sm text-muted-foreground">On orders over $100</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-foreground rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A8.001 8.001 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Easy Returns</h3>
              <p className="text-sm text-muted-foreground">30-day return policy</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-foreground rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Secure Payment</h3>
              <p className="text-sm text-muted-foreground">100% secure transactions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">Shop</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Best Sellers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Sale
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Help</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Customer Service
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    My Account
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Shipping Info
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">About</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-sm text-muted-foreground text-center">
            © 2025 Clothing Management. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
