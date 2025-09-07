import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getProduct } from "../services/products"
import { useCartStore } from "../store/useStore"

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const add = useCartStore(state => state.add)

  useEffect(() => {
    getProduct(id).then(setProduct)
  }, [id])

  if (!product) return <div className="p-4">در حال بارگذاری...</div>

  return (
    <div className="p-4">
      <div className="bg-white shadow rounded p-6 flex gap-6">
        <img src={product.image} alt={product.title} className="w-48 h-48 object-contain" />
        <div>
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-lg font-semibold mt-2">${product.price}</p>
          <button
            onClick={() => add(product)}
            className="bg-green-600 text-white px-4 py-2 rounded mt-4"
          >
            افزودن به سبد
          </button>
        </div>
      </div>
    </div>
  )
}
