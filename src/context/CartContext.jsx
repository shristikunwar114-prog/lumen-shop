import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'lumen.cart.v1'

function readStored() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((i) => i.id === action.product.id)
      if (existing) {
        return state.map((i) =>
          i.id === action.product.id
            ? { ...i, qty: Math.min(i.qty + (action.qty ?? 1), 99) }
            : i,
        )
      }
      return [
        ...state,
        {
          id: action.product.id,
          title: action.product.title,
          price: action.product.price,
          image: action.product.image,
          category: action.product.category,
          accent: action.product.accent ?? null,
          brand: action.product.brand ?? null,
          qty: action.qty ?? 1,
        },
      ]
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id)
    case 'SET_QTY':
      return state
        .map((i) =>
          i.id === action.id ? { ...i, qty: Math.max(1, Math.min(action.qty, 99)) } : i,
        )
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], readStored)
  const [isDrawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* ignore quota */
    }
  }, [items])

  const addItem = useCallback((product, qty = 1) => {
    dispatch({ type: 'ADD', product, qty })
    setDrawerOpen(true)
  }, [])

  const removeItem = useCallback((id) => dispatch({ type: 'REMOVE', id }), [])
  const setQty = useCallback((id, qty) => dispatch({ type: 'SET_QTY', id, qty }), [])
  const clear = useCallback(() => dispatch({ type: 'CLEAR' }), [])

  const openDrawer = useCallback(() => setDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const value = useMemo(() => {
    const count = items.reduce((n, i) => n + i.qty, 0)
    const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0)
    const shipping = subtotal === 0 ? 0 : subtotal > 75 ? 0 : 7.5
    const tax = +(subtotal * 0.08).toFixed(2)
    const total = +(subtotal + shipping + tax).toFixed(2)
    return {
      items,
      count,
      subtotal: +subtotal.toFixed(2),
      shipping,
      tax,
      total,
      addItem,
      removeItem,
      setQty,
      clear,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
    }
  }, [items, addItem, removeItem, setQty, clear, isDrawerOpen, openDrawer, closeDrawer])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
