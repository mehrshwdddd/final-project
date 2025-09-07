import { useCartStore } from "../store/useStore"

export default function Cart() {
  const { items, inc, dec, remove, total } = useCartStore()

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">سبد خرید</h1>
      {items.length === 0 ? (
        <div className="bg-white p-4 rounded shadow text-center">سبد خرید خالی است</div>
      ) : (
        <div className="space-y-2">
          {items.map(i => (
            <div key={i.id} className="flex items-center justify-between bg-white p-2 rounded shadow">
              <div className="flex items-center gap-2">
                <img src={i.image} alt={i.title} className="w-12 h-12 object-contain" />
                <div>
                  <p className="font-semibold">{i.title}</p>
                  <p className="text-sm text-gray-500">
                    ${i.price} × {i.qty} = ${(i.price * i.qty).toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => dec(i.id)} className="px-2 py-1 bg-gray-200 rounded">-</button>
                <span className="w-6 text-center">{i.qty}</span>
                <button onClick={() => inc(i.id)} className="px-2 py-1 bg-gray-200 rounded">+</button>
                <button onClick={() => remove(i.id)} className="px-2 py-1 bg-red-500 text-white rounded">
                  حذف
                </button>
              </div>
            </div>
          ))}
          <div className="text-right font-bold">مجموع: ${total().toFixed(2)}</div>
        </div>
      )}
    </div>
  )
}
