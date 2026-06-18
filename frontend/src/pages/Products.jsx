import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { Search, Filter } from "lucide-react";
const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};
const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pages, setPages] = useState(1);
  const query = useQuery();
  const navigate = useNavigate();
  const currentCategory = query.get("category") || "";
  const currentKeyword = query.get("keyword") || "";
  const currentPage = query.get("pageNumber") || 1;
  const [searchInput, setSearchInput] = useState(currentKeyword);
  const [categoryInput, setCategoryInput] = useState(currentCategory);
  
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (currentKeyword) params.append('keyword', currentKeyword);
        if (currentCategory) params.append('category', currentCategory);
        if (currentPage) params.append('pageNumber', currentPage);
        
        const { data } = await api.get(`/products?${params.toString()}`);
        setProducts(data.products || []);
        setPages(data.pages || 1);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [currentKeyword, currentCategory, currentPage]);
  const handleSearch = (e) => {
    e.preventDefault();
    let url = `/products?pageNumber=1`;
    if (searchInput) url += `&keyword=${searchInput}`;
    if (categoryInput) url += `&category=${categoryInput}`;
    navigate(url);
  };
  const categories = [
    "Electronics",
    "Clothing",
    "Books",
    "Home",
    "Beauty",
    "Sports",
    "Other",
  ];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      {" "}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        {" "}
        <div>
          {" "}
          <h1 className="text-3xl font-bold text-gray-900">
            All Products
          </h1>{" "}
          <p className="text-gray-500 mt-1">
            Showing results for your search
          </p>{" "}
        </div>{" "}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-2 w-full md:w-auto"
        >
          {" "}
          <div className="relative">
            {" "}
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />{" "}
            <input
              type="text"
              placeholder="Search products..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />{" "}
          </div>{" "}
          <div className="relative">
            {" "}
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />{" "}
            <select
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white w-full"
              value={categoryInput}
              onChange={(e) => setCategoryInput(e.target.value)}
            >
              {" "}
              <option value="">All Categories</option>{" "}
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}{" "}
            </select>{" "}
          </div>{" "}
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {" "}
            Apply{" "}
          </button>{" "}
        </form>{" "}
      </div>{" "}
      {loading ? (
        <div className="flex justify-center py-20">
          {" "}
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>{" "}
        </div>
      ) : error ? (
        <div className="text-center py-20 bg-red-50 dark:bg-red-900/20 rounded-2xl border border-red-100 dark:border-red-800">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">
            Failed to load products
          </h2>
          <p className="text-red-500 dark:text-red-300">
            {error}
          </p>
        </div>
      ) : !products || products.length === 0 ? (
        <div className="text-center py-20">
          {" "}
          <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            No products found
          </h2>{" "}
          <p className="text-gray-500">
            Try adjusting your search or filters.
          </p>{" "}
        </div>
      ) : (
        <>
          {" "}
          {products && products.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {" "}
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}{" "}
            </div>
          )}{" "}
          {pages > 1 && (
            <div className="flex justify-center mt-12">
              {" "}
              <div className="flex space-x-2">
                {" "}
                {[...Array(pages).keys()].map((x) => (
                  <button
                    key={x + 1}
                    onClick={() => {
                      let url = `/products?pageNumber=${x + 1}`;
                      if (currentKeyword) url += `&keyword=${currentKeyword}`;
                      if (currentCategory)
                        url += `&category=${currentCategory}`;
                      navigate(url);
                    }}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-medium transition-colors ${Number(currentPage) === x + 1 ? "bg-blue-600 text-white" : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"}`}
                  >
                    {" "}
                    {x + 1}{" "}
                  </button>
                ))}{" "}
              </div>{" "}
            </div>
          )}{" "}
        </>
      )}{" "}
    </div>
  );
};
export default Products;
