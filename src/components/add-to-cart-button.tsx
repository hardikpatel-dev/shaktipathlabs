"use client";

import { useCart, type CartItem } from "@/lib/cart-store";
import { toast } from "@/lib/toast-store";
import { HiOutlineShoppingBag } from "react-icons/hi";

export function AddToCartButton({ item }: { item: Omit<CartItem, "qty"> }) {
  const { add } = useCart();
  return (
    <button
      onClick={() => {
        add(item);
        toast.success("Added to cart", item.name);
      }}
      className="btn-primary w-full text-base"
    >
      <HiOutlineShoppingBag /> Add to cart
    </button>
  );
}
