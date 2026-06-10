import { useProductStore } from "../store/product.js";
import { useEffect } from "react";
import ProductCard from "../components/ProductCard.jsx";

const HomePage = () => {
  const { fetchProducts, products } = useProductStore()

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  // console.log('products =>', products)

  return (
    <div className="flex flex-wrap gap-8 my-8 mx-auto justify-center">
      {
        products.length === 0
          ? <h1 className="text-4xl font-bold mt-50">No products found 😢</h1>
          : products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
      }
    </div>
  )
}
export default HomePage