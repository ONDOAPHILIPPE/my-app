// src/pages/Home.jsx
import { useState } from "react"
import { products } from "../data/products"
import ProductCard from "../components/ProductCard"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../context/LanguageContext"
import { useAuth } from "../context/AuthContext"

const Home = () => {
  const [email, setEmail] = useState("")
  const { t } = useLanguage()
  const { user } = useAuth()
  const navigate = useNavigate()

  const featuredProducts = products.filter((product) => product.featured).slice(0, 8)

  const handleProtectedClick = (path) => {
    if (!user) {
      navigate("/signin", { state: { from: { pathname: path } } })
    } else {
      navigate(path)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto text-center space-y-8">
          <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4">
            {t("home.newArrivals")}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white text-balance leading-tight">
            {t("home.heroTitle")}
            <br />
            <span className="text-yellow-300">{t("home.heroTitleHighlight")}</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            {t("home.heroSubtitle")}
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <button
              onClick={() => handleProtectedClick("/products")}
              className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold text-lg hover:bg-yellow-300 hover:text-purple-700 transition-all transform hover:scale-105 shadow-lg"
            >
              {t("home.shopNow")}
            </button>
            <button
              onClick={() => handleProtectedClick("/products")}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white rounded-full font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all"
            >
              {t("home.viewAll")}
            </button>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-background">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">{t("home.featured")}</h2>
          <p className="text-lg text-muted-foreground">{t("home.featuredSubtitle")}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} featured={true} />
          ))}
        </div>
        <div className="text-center mt-12">
          <button
            onClick={() => handleProtectedClick("/products")}
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            {t("home.viewAll")}
          </button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">{t("home.categories")}</h2>
          <p className="text-lg text-muted-foreground">{t("home.categoriesSubtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            onClick={() => handleProtectedClick("/products")}
            className="cursor-pointer group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-8 h-64 flex items-end hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-2">{t("home.smartphones")}</h3>
              <p className="text-white/90 text-lg">{t("home.smartphonesDesc")}</p>
            </div>
          </div>
          <div
            onClick={() => handleProtectedClick("/products")}
            className="cursor-pointer group relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-500 to-orange-500 p-8 h-64 flex items-end hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-2">{t("home.laptops")}</h3>
              <p className="text-white/90 text-lg">{t("home.laptopsDesc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-16 px-4 my-16">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white">{t("home.newsletter")}</h2>
          <p className="text-xl text-white/90">{t("home.newsletterDesc")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder={t("home.emailPlaceholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-yellow-300"
            />
            <button className="px-8 py-4 bg-yellow-400 text-purple-900 rounded-full font-bold hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-lg">
              {t("home.subscribe")}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

