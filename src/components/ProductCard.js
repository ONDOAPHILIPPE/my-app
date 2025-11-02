import { Link } from "react-router-dom"

const ProductCard = ({ product, featured = false }) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className={`group relative bg-card rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95 ${
        featured ? "ring-2 ring-primary" : "border border-border"
      }`}
    >
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-2 left-2 z-10 px-2 py-1 text-xs sm:px-3 sm:py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-full shadow-lg">
          <span className="hidden sm:inline">⭐ FEATURED</span>
          <span className="sm:hidden">⭐</span>
        </div>
      )}

      {/* Brand Badge */}
      {product.brand && (
        <div className="absolute top-2 right-2 z-10 px-2 py-1 text-xs sm:px-3 bg-card/90 backdrop-blur-sm text-card-foreground font-semibold rounded-full shadow-md">
          {product.brand}
        </div>
      )}

      {/* Image Container */}
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-secondary to-muted relative">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-5 space-y-2 sm:space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-primary font-semibold uppercase tracking-wider bg-primary/10 px-2 py-1 sm:px-3 rounded-full">
            {product.category}
          </span>
        </div>
        <h3 className="font-bold text-base sm:text-lg text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {product.price} FCFA
          </p>
          {product.price < 500 && (
            <span className="text-xs text-green-600 font-semibold bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded">
              Great Deal
            </span>
          )}
        </div>
        {/* Quick view button */}
        <button className="w-full py-2 sm:py-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold rounded-xl sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 hover:shadow-lg active:scale-95">
          View Details
        </button>
      </div>
    </Link>
  )
}

export default ProductCard
