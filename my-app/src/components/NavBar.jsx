import { Link } from "react-router-dom"
import { useAuthStore, useCartStore } from "../store/useStore"

export default function NavBar() {
  const { user, logout } = useAuthStore()
  const cartCount = useCartStore(state => state.items.length)

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <div className="flex gap-4">
        <Link to="/">محصولات</Link>
        <Link to="/cart">سبد خرید ({cartCount})</Link>
      </div>
      <div>
        {user ? (
          <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">
            خروج
          </button>
        ) : (
          <Link to="/login">ورود</Link>
        )}
      </div>
    </nav>
  )
}
