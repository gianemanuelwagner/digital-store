import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, Grid, List, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

// Productos de ejemplo para mostrar cuando no hay conexión a MongoDB
const sampleProducts = [
  {
    _id: '1',
    title: "Guía Completa de React 2024",
    description: "Aprende React desde cero hasta avanzado. Incluye hooks, context, routing, y mejores prácticas.",
    price: 29.99,
    category: "ebook",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop",
    author: "Carlos Rodríguez",
    tags: ["react", "javascript", "frontend"],
    featured: true,
    rating: 4.8,
    salesCount: 1250
  },
  {
    _id: '2',
    title: "Curso de Node.js y Express",
    description: "Desarrollo backend completo con Node.js, Express, MongoDB y JWT. Construye APIs RESTful profesionales.",
    price: 49.99,
    category: "course",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop",
    author: "María González",
    tags: ["nodejs", "express", "mongodb"],
    featured: true,
    rating: 4.9,
    salesCount: 890
  },
  {
    _id: '3',
    title: "Template WordPress Premium",
    description: "Template moderno y responsive para WordPress. Incluye múltiples layouts, SEO optimizado.",
    price: 19.99,
    category: "template",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=300&fit=crop",
    author: "Ana Martínez",
    tags: ["wordpress", "template", "responsive"],
    featured: false,
    rating: 4.6,
    salesCount: 567
  },
  {
    _id: '4',
    title: "Licencia de Iconos Premium",
    description: "Pack de 1000+ iconos vectoriales en formato SVG y PNG. Perfecto para proyectos web y móviles.",
    price: 9.99,
    category: "license",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    author: "Luis Fernández",
    tags: ["iconos", "svg", "vector"],
    featured: false,
    rating: 4.7,
    salesCount: 2340
  },
  {
    _id: '5',
    title: "Ebook: JavaScript Avanzado",
    description: "Domina JavaScript moderno con ES6+, async/await, módulos y patrones de diseño avanzados.",
    price: 24.99,
    category: "ebook",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop",
    author: "Pedro Sánchez",
    tags: ["javascript", "es6", "async"],
    featured: true,
    rating: 4.8,
    salesCount: 1567
  },
  {
    _id: '6',
    title: "Curso de Python para Data Science",
    description: "Aprende Python, pandas, numpy, matplotlib y scikit-learn para análisis de datos y machine learning.",
    price: 39.99,
    category: "course",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=300&fit=crop",
    author: "Sofia López",
    tags: ["python", "data science", "pandas"],
    featured: true,
    rating: 4.9,
    salesCount: 723
  }
];

const sampleCategories = ['ebook', 'course', 'template', 'license'];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [viewMode, setViewMode] = useState('grid');

  // Get URL parameters
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [search, category, sort, currentPage]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/products/categories/list');
      setCategories(response.data);
    } catch (error) {
      console.log('Usando categorías de ejemplo (sin conexión a MongoDB)');
      setCategories(sampleCategories);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 12,
        ...(search && { search }),
        ...(category && { category }),
        ...(sort && { sort })
      });

      const response = await axios.get(`/api/products?${params}`);
      setProducts(response.data.products);
      setTotalPages(response.data.totalPages);
      setTotalProducts(response.data.total);
    } catch (error) {
      console.log('Usando productos de ejemplo (sin conexión a MongoDB)');
      
      // Filtrar productos de ejemplo basado en los parámetros
      let filteredProducts = [...sampleProducts];
      
      if (search) {
        filteredProducts = filteredProducts.filter(product =>
          product.title.toLowerCase().includes(search.toLowerCase()) ||
          product.description.toLowerCase().includes(search.toLowerCase()) ||
          product.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
        );
      }
      
      if (category) {
        filteredProducts = filteredProducts.filter(product => product.category === category);
      }
      
      // Ordenar productos
      if (sort === 'price-asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
      } else if (sort === 'rating') {
        filteredProducts.sort((a, b) => b.rating - a.rating);
      } else if (sort === 'sales') {
        filteredProducts.sort((a, b) => b.salesCount - a.salesCount);
      }
      
      setProducts(filteredProducts);
      setTotalPages(1);
      setTotalProducts(filteredProducts.length);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const searchValue = formData.get('search');
    
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (searchValue) {
        newParams.set('search', searchValue);
      } else {
        newParams.delete('search');
      }
      newParams.delete('page');
      return newParams;
    });
    setCurrentPage(1);
  };

  const handleCategoryChange = (selectedCategory) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (selectedCategory) {
        newParams.set('category', selectedCategory);
      } else {
        newParams.delete('category');
      }
      newParams.delete('page');
      return newParams;
    });
    setCurrentPage(1);
  };

  const handleSortChange = (sortValue) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (sortValue) {
        newParams.set('sort', sortValue);
      } else {
        newParams.delete('sort');
      }
      newParams.delete('page');
      return newParams;
    });
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchParams({});
    setCurrentPage(1);
  };

  const getCategoryLabel = (cat) => {
    const labels = {
      ebook: 'Ebooks',
      course: 'Cursos',
      license: 'Licencias',
      template: 'Templates'
    };
    return labels[cat] || cat;
  };

  const getSortLabel = (sortValue) => {
    const labels = {
      'price-asc': 'Precio: Menor a Mayor',
      'price-desc': 'Precio: Mayor a Menor',
      'rating': 'Mejor Valorados',
      'sales': 'Más Vendidos'
    };
    return labels[sortValue] || 'Más Recientes';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Productos Digitales
          </h1>
          <p className="text-gray-600">
            {totalProducts} productos encontrados
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="search"
                    placeholder="Buscar productos..."
                    defaultValue={search}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Buscar
              </button>
            </div>
          </form>

          <div className="flex flex-wrap gap-4 items-center">
            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Todas las categorías</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {getCategoryLabel(cat)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Ordenar por:</span>
              <select
                value={sort}
                onChange={(e) => handleSortChange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Más Recientes</option>
                <option value="price-asc">Precio: Menor a Mayor</option>
                <option value="price-desc">Precio: Mayor a Menor</option>
                <option value="rating">Mejor Valorados</option>
                <option value="sales">Más Vendidos</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 ml-auto">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-primary-100 text-primary-600' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-primary-100 text-primary-600' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>

            {/* Clear Filters */}
            {(search || category || sort) && (
              <button
                onClick={clearFilters}
                className="text-gray-500 hover:text-gray-700 text-sm"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          {/* Active Filters */}
          {(search || category || sort) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {search && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800">
                  Búsqueda: {search}
                </span>
              )}
              {category && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                  Categoría: {getCategoryLabel(category)}
                </span>
              )}
              {sort && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                  Orden: {getSortLabel(sort)}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Products Grid */}
        {loading ? (
          <LoadingSpinner />
        ) : products.length > 0 ? (
          <>
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 rounded-lg border ${
                        currentPage === page
                          ? 'bg-primary-600 text-white border-primary-600'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No se encontraron productos
            </h3>
            <p className="text-gray-600">
              Intenta ajustar tus filtros de búsqueda
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
