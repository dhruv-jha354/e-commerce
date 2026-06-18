import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, X, SlidersHorizontal, Search } from "lucide-react";
import api from "../../services/api";
import ProductCard from "../../components/ProductCard";
const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const categoryQuery = searchParams.get("category") || "";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([
    "Electronics",
    "Clothing",
    "Home",
    "Sports",
    "Books",
    "Toys",
    "Beauty",
    "Grocery",
  ]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  // Price filter state
  const minPriceQuery = searchParams.get("minPrice") || "";
  const maxPriceQuery = searchParams.get("maxPrice") || "";
  const [minPrice, setMinPrice] = useState(minPriceQuery);
  const [maxPrice, setMaxPrice] = useState(maxPriceQuery);
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (searchQuery) params.append("keyword", searchQuery); // Backend expects keyword, not search
        if (categoryQuery) params.append("category", categoryQuery);
        if (minPriceQuery) params.append("minPrice", minPriceQuery);
        if (maxPriceQuery) params.append("maxPrice", maxPriceQuery);
        const { data } = await api.get(`/products?${params.toString()}`);
        setProducts(data.products || data || []);
        if (data.categories) setCategories(data.categories);
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchQuery, categoryQuery, minPriceQuery, maxPriceQuery]);
  const handleCategoryChange = (category) => {
    if (category === categoryQuery) {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }
    setSearchParams(searchParams);
  };
  const handlePriceFilter = (e) => {
    e.preventDefault();
    if (minPrice) searchParams.set("minPrice", minPrice);
    else searchParams.delete("minPrice");
    if (maxPrice) searchParams.set("maxPrice", maxPrice);
    else searchParams.delete("maxPrice");
    setSearchParams(searchParams);
  };
  const clearFilters = () => {
    setSearchParams({});
    setMinPrice("");
    setMaxPrice("");
  };
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-10 transition-colors duration-300">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        {/* Header */}{" "}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-gray-200 dark:border-gray-800">
          {" "}
          <div>
            {" "}
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center">
              {" "}
              {searchQuery ? (
                <>
                  <Search className="mr-3 text-blue-500" size={32} /> Results
                  for "{searchQuery}"
                </>
              ) : categoryQuery ? (
                categoryQuery
              ) : (
                "All Premium Products"
              )}{" "}
            </h1>{" "}
            <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">
              {products.length} products available
            </p>{" "}
          </div>{" "}
          <button
            className="md:hidden mt-4 inline-flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium px-4 py-2.5 rounded-full transition-colors active:scale-95"
            onClick={() => setIsFilterOpen(true)}
          >
            {" "}
            <SlidersHorizontal className="h-5 w-5 mr-2" /> Filters{" "}
          </button>{" "}
        </div>{" "}
        <div className="flex flex-col md:flex-row gap-8">
          {" "}
          {/* Filters Sidebar (Desktop) */}{" "}
          <div className="hidden md:block w-72 flex-shrink-0">
            {" "}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 sticky top-24 transition-colors duration-300">
              {" "}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100 dark:border-gray-700">
                {" "}
                <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center">
                  {" "}
                  <Filter className="w-5 h-5 mr-2 text-blue-500" /> Filters{" "}
                </h3>{" "}
                {(searchQuery ||
                  categoryQuery ||
                  minPriceQuery ||
                  maxPriceQuery) && (
                  <button
                    onClick={clearFilters}
                    className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                  >
                    {" "}
                    Reset All{" "}
                  </button>
                )}{" "}
              </div>{" "}
              <div className="mb-8">
                {" "}
                <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-4 uppercase tracking-wider text-xs">
                  Categories
                </h4>{" "}
                <div className="space-y-3">
                  {" "}
                  {categories.map((cat) => (
                    <label
                      key={cat}
                      className="flex items-center cursor-pointer group"
                    >
                      {" "}
                      <input
                        type="checkbox"
                        checked={categoryQuery === cat}
                        onChange={() => handleCategoryChange(cat)}
                        className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 mr-3 h-5 w-5 transition-colors cursor-pointer"
                      />{" "}
                      <span className="text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 font-medium transition-colors">
                        {cat}
                      </span>{" "}
                    </label>
                  ))}{" "}
                </div>{" "}
              </div>{" "}
              <div className="mb-6">
                {" "}
                <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-4 uppercase tracking-wider text-xs">
                  Price Range
                </h4>{" "}
                <form onSubmit={handlePriceFilter} className="space-y-4">
                  {" "}
                  <div className="flex items-center space-x-3">
                    {" "}
                    <div className="relative w-1/2">
                      {" "}
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                        $
                      </span>{" "}
                      <input
                        type="number"
                        placeholder="Min"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        className="w-full pl-7 pr-3 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white transition-all outline-none"
                      />{" "}
                    </div>{" "}
                    <span className="text-gray-400 dark:text-gray-500">-</span>{" "}
                    <div className="relative w-1/2">
                      {" "}
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                        $
                      </span>{" "}
                      <input
                        type="number"
                        placeholder="Max"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="w-full pl-7 pr-3 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white transition-all outline-none"
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                  <button
                    type="submit"
                    className="w-full text-center bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-400 py-2.5 rounded-lg text-sm font-bold transition-all active:scale-95"
                  >
                    {" "}
                    Apply Filter{" "}
                  </button>{" "}
                </form>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* Product Grid */}{" "}
          <div className="flex-grow">
            {" "}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {" "}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="animate-pulse bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-96"
                  >
                    {" "}
                    <div className="bg-gray-200 dark:bg-gray-700 h-56 rounded-xl mb-4"></div>{" "}
                    <div className="bg-gray-200 dark:bg-gray-700 h-6 w-3/4 mb-3 rounded"></div>{" "}
                    <div className="bg-gray-200 dark:bg-gray-700 h-4 w-1/2 mb-4 rounded"></div>{" "}
                    <div className="bg-gray-200 dark:bg-gray-700 h-10 w-full rounded mt-auto"></div>{" "}
                  </div>
                ))}{" "}
              </div>
            ) : products && products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {" "}
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}{" "}
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-dashed border-gray-200 dark:border-gray-700 p-16 text-center animate-fade-in">
                {" "}
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                  {" "}
                  <Search className="w-10 h-10 text-gray-400 dark:text-gray-500" />{" "}
                </div>{" "}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  No products found
                </h3>{" "}
                <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                  Try adjusting your search terms or clearing the filters to
                  explore more of our premium collection.
                </p>{" "}
                <button
                  onClick={clearFilters}
                  className="mt-8 btn-primary px-8 py-3 rounded-full"
                >
                  {" "}
                  Clear All Filters{" "}
                </button>{" "}
              </div>
            )}{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Mobile Filter Drawer */}{" "}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 flex">
          {" "}
          <div
            className="fixed inset-0 bg-gray-900 backdrop-blur-sm transition-opacity"
            onClick={() => setIsFilterOpen(false)}
          ></div>{" "}
          <div className="relative ml-auto w-full max-w-xs bg-white dark:bg-gray-900 h-full shadow-2xl flex flex-col animate-slide-up sm:animate-none sm:translate-x-0 transition-transform">
            {" "}
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              {" "}
              <h2 className="text-xl font-bold dark:text-white">
                Filters
              </h2>{" "}
              <button
                onClick={() => setIsFilterOpen(false)}
                className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {" "}
                <X className="h-5 w-5 text-gray-600 dark:text-gray-400" />{" "}
              </button>{" "}
            </div>{" "}
            <div className="p-6 flex-grow overflow-y-auto">
              {" "}
              <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-4 uppercase tracking-wider text-xs">
                Categories
              </h4>{" "}
              <div className="space-y-4 mb-10">
                {" "}
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center">
                    {" "}
                    <input
                      type="checkbox"
                      checked={categoryQuery === cat}
                      onChange={() => handleCategoryChange(cat)}
                      className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 mr-4 h-6 w-6"
                    />{" "}
                    <span className="text-gray-700 dark:text-gray-300 font-medium text-lg">
                      {cat}
                    </span>{" "}
                  </label>
                ))}{" "}
              </div>{" "}
              <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-4 uppercase tracking-wider text-xs">
                Price Range
              </h4>{" "}
              <form
                onSubmit={(e) => {
                  handlePriceFilter(e);
                  setIsFilterOpen(false);
                }}
                className="space-y-4"
              >
                {" "}
                <div className="flex items-center space-x-3">
                  {" "}
                  <div className="relative w-1/2">
                    {" "}
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                      $
                    </span>{" "}
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="w-full pl-7 pr-3 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-base dark:text-white"
                    />{" "}
                  </div>{" "}
                  <span className="text-gray-400">-</span>{" "}
                  <div className="relative w-1/2">
                    {" "}
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                      $
                    </span>{" "}
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-full pl-7 pr-3 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-base dark:text-white"
                    />{" "}
                  </div>{" "}
                </div>{" "}
                <button
                  type="submit"
                  className="w-full btn-primary py-3 rounded-xl text-base"
                >
                  {" "}
                  Apply Filter{" "}
                </button>{" "}
              </form>{" "}
            </div>{" "}
            <div className="p-6 border-t border-gray-100 dark:border-gray-800 flex gap-4 bg-gray-50 dark:bg-gray-800">
              {" "}
              <button
                onClick={clearFilters}
                className="w-1/3 py-3 text-gray-700 dark:text-gray-300 font-bold bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                {" "}
                Clear{" "}
              </button>{" "}
              <button
                onClick={() => setIsFilterOpen(false)}
                className="w-2/3 btn-primary py-3 rounded-xl text-base"
              >
                {" "}
                Show Results{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </div>
      )}{" "}
    </div>
  );
};
export default ProductList;
