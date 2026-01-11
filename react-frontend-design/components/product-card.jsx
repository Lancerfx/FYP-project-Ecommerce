import Image from "next/image"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ProductCard({ product }) {
  return (
    <Card className="overflow-hidden group">
      <CardContent className="p-0">
        <div className="aspect-[3/4] relative bg-muted">
          {/* Placeholder for image - using grayscale logic or actual image if available */}
          <div className="absolute inset-0 flex items-center justify-center bg-secondary text-secondary-foreground text-lg font-medium">
            {product.name.charAt(0)}
          </div>

          {/* If we had real images:
           <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          /> 
          */}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start p-4 gap-2">
        <div className="flex justify-between w-full items-start">
          <div>
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-sm text-muted-foreground">{product.category}</p>
          </div>
          <Badge variant="secondary">${product.price.toFixed(2)}</Badge>
        </div>

        <Button className="w-full mt-2" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
