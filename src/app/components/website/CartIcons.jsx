"use client";

export default function CartIcon() {
  return (
    <div className="relative cursor-pointer">
      <span className="text-2xl">🛒</span>
      <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
        0
      </span>
    </div>
  );
}
