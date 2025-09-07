import { create } from "zustand"

export const useAuthStore = create(set => ({
  user: null,
  login: (email) => set({ user: { email } }),
  logout: () => set({ user: null }),
}))

export const useCartStore = create((set, get) => ({
  items: [],
  add: (product) => {
    const exists = get().items.find(i => i.id === product.id)
    if (exists) {
      set({
        items: get().items.map(i =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        ),
      })
    } else {
      set({ items: [...get().items, { ...product, qty: 1 }] })
    }
  },
  remove: (id) => set({ items: get().items.filter(i => i.id !== id) }),
  inc: (id) =>
    set({
      items: get().items.map(i =>
        i.id === id ? { ...i, qty: i.qty + 1 } : i
      ),
    }),
  dec: (id) =>
    set({
      items: get().items
        .map(i => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter(i => i.qty > 0),
    }),
  total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
}))
