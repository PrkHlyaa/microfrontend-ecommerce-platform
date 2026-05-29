import React from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../hooks/useRxJSStore";

const Wishlist: React.FC = () => {
  const { wishlistItems, wishlistCount, removeFromWishlist } = useWishlist();

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-wider uppercase text-rose-600">
            Favorites
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900">Wishlist</h1>
          <p className="mt-2 text-gray-600">
            {wishlistCount > 0
              ? `${wishlistCount} item tersimpan di wishlist.`
              : "Belum ada produk yang disimpan ke wishlist."}
          </p>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white transition-colors rounded-md bg-primary-600 hover:bg-primary-700"
        >
          Lihat Products
        </Link>
      </section>

      {wishlistItems.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {wishlistItems.map((product) => (
            <article
              key={product.id}
              className="overflow-hidden bg-white border border-gray-200 shadow-sm rounded-2xl"
            >
              <div className="flex items-center justify-center h-56 p-6 bg-gray-50">
                <img
                  src={product.image}
                  alt={product.title}
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold tracking-wide uppercase text-gray-500">
                      {product.category}
                    </p>
                    <h2 className="mt-1 text-lg font-semibold text-gray-900 line-clamp-2">
                      {product.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product)}
                    className="inline-flex items-center justify-center flex-shrink-0 w-10 h-10 text-rose-600 transition-colors border border-rose-200 rounded-full bg-rose-50 hover:bg-rose-100"
                    title="Hapus dari wishlist"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.53L12 21.35z" />
                    </svg>
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary-600">
                    ${product.price.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-1 text-sm text-yellow-500">
                    <span>★</span>
                    <span className="font-medium text-gray-700">
                      {product.rating.rate}
                    </span>
                    <span className="text-gray-500">({product.rating.count})</span>
                  </div>
                </div>

                <p className="text-sm leading-6 text-gray-600 line-clamp-3">
                  {product.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="p-8 text-center bg-white border border-dashed border-gray-300 shadow-sm rounded-2xl">
          <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-rose-50 text-rose-500">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.53L12 21.35z" />
            </svg>
          </div>
          <h2 className="mt-4 text-xl font-semibold text-gray-900">
            Wishlist masih kosong
          </h2>
          <p className="mt-2 text-gray-600">
            Tambahkan produk favorit dari halaman Products untuk melihatnya di sini.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-4 py-2 mt-6 text-sm font-medium text-white transition-colors rounded-md bg-primary-600 hover:bg-primary-700"
          >
            Mulai pilih produk
          </Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;