import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../services/products"
import { useCartStore } from "../store/useStore"
import { Link } from "react-router-dom"
import Chart from "react-apexcharts"

export default function Products() {
  const add = useCartStore(state => state.add)
  
  const { data: products = [], isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  if (isLoading) return <div className="p-4">در حال بارگذاری...</div>
  if (isError) return <div className="p-4 text-red-500">خطا در بارگذاری محصولات</div>

  const chartData = {
    series: [{ data: products.map(p => p.price) }],
    options: {
      chart: { type: "bar" },
      xaxis: { categories: products.map(p => p.title.slice(0, 10)) },
    },
  }

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">محصولات</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-white p-4 rounded shadow flex flex-col">
            <img src={p.image} alt={p.title} className="h-40 object-contain" />
            <h2 className="font-semibold mt-2">{p.title}</h2>
            <p>${p.price}</p>
            <div className="mt-auto flex gap-2">
              <button
                onClick={() => add(p)}
                className="bg-green-500 text-white px-2 py-1 rounded"
              >
                افزودن
              </button>
              <Link
                to={`/products/${p.id}`}
                className="bg-blue-500 text-white px-2 py-1 rounded"
              >
                جزییات
              </Link>
            </div>
          </div>
        ))}
      </div>

      {products.length > 0 && (
        <Chart options={chartData.options} series={chartData.series} type="bar" height={350} />
      )}
    </div>
  )
}


