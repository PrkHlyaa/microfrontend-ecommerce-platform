import React, { useEffect, useState } from "react";
import { useWishlistNotifications } from "../hooks/useRxJSStore";

const WishlistToast: React.FC = () => {
  const event = useWishlistNotifications();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!event) {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [event]);

  if (!event || !visible) {
    return null;
  }

  return (
    <div className="fixed z-50 flex items-center max-w-sm px-4 py-3 space-x-3 text-white rounded-lg shadow-lg top-4 right-4 bg-slate-900">
      <div className="flex items-center justify-center w-9 h-9 rounded-full bg-rose-500">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.53L12 21.35z" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-semibold">
          {event.isInWishlist ? "Wishlist updated" : "Removed from wishlist"}
        </p>
        <p className="text-sm text-slate-200">{event.product.title}</p>
      </div>
    </div>
  );
};

export default WishlistToast;