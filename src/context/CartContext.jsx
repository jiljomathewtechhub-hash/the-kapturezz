import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";

const CartContext = createContext(null);

// pricing helpers (size multipliers + frame add-ons)
export const SIZE_OPTIONS = [
  { id: "8x10", label: "8x10 in", multiplier: 1.0 },
  { id: "12x18", label: "12x18 in", multiplier: 1.5 },
  { id: "16x24", label: "16x24 in", multiplier: 2.0 },
  { id: "24x36", label: "24x36 in", multiplier: 3.0 },
];

export const FRAME_OPTIONS = [
  { id: "unframed", label: "Unframed", add: 0 },
  { id: "black", label: "Black Frame", add: 25 },
  { id: "white", label: "White Frame", add: 25 },
  { id: "wood", label: "Wood Frame", add: 40 },
];

const defaultSize = SIZE_OPTIONS[1]; // 12x18
const defaultFrame = FRAME_OPTIONS[0]; // Unframed

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem("tkz_cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("tkz_cart", JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === product.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price, // base price in CAD
          thumb: product.thumb || product.src,
          qty,
          options: {
            size: defaultSize.id,
            frame: defaultFrame.id,
          },
        },
      ];
    });
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQty = useCallback((id, qty) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: Math.max(1, Number(qty) || 1) } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const updateOptions = useCallback((id, patch) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, options: { ...i.options, ...patch } } : i
      )
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const lineTotals = useCallback((i) => {
    const size = SIZE_OPTIONS.find((s) => s.id === i.options?.size) || defaultSize;
    const frame = FRAME_OPTIONS.find((f) => f.id === i.options?.frame) || defaultFrame;
    const unit = i.price * size.multiplier + frame.add;
    return { unit, line: unit * i.qty };
  }, []);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, i) => {
      const { line } = lineTotals(i);
      return sum + line;
    }, 0);
    return { subtotal };
  }, [items, lineTotals]);

  const value = useMemo(
    () => ({ items, addItem, removeItem, updateQty, updateOptions, clear, totals, SIZE_OPTIONS, FRAME_OPTIONS, lineTotals }),
    [items, addItem, removeItem, updateQty, updateOptions, clear, totals, lineTotals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
