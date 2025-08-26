import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const getCategoryLabel = (category) => {
    const labels = {
      ebook: 'Ebook',
      course: 'Curso',
      license: 'Licencia',
      template: 'Template'
    };
    return labels[category] || category;
  };

  const getCategoryColor = (category) => {
    const colors = {
      ebook: 'bg-blue-100 text-blue-800',
      course: 'bg-green-100 text-green-800',
      license: 'bg-purple-100 text-purple-800',
      template: 'bg-orange-100 text-orange-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="card-hover group">
      <div className="relative">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(product.category)}`}>
            {getCategoryLabel(product.category)}
          </span>
        </div>
        {product.featured && (
          <div className="absolute top-2 right-2">
            <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
              Destacado
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
            {product.title}
          </h3>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600 ml-1">
              {product.rating.toFixed(1)} ({product.reviews?.length || 0})
            </span>
          </div>
          <span className="text-sm text-gray-500">
            {product.salesCount} ventas
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary-600">
            {formatPrice(product.price)}
          </span>
          
          <div className="flex space-x-2">
            <Link
              to={`/products/${product._id}`}
              className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
              title="Ver detalles"
            >
              <Eye className="h-5 w-5" />
            </Link>
            
            {!isInCart(product._id) ? (
              <button
                onClick={handleAddToCart}
                className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                title="Agregar al carrito"
              >
                <ShoppingCart className="h-5 w-5" />
              </button>
            ) : (
              <span className="p-2 text-green-600" title="Ya en el carrito">
                ✓
              </span>
            )}
          </div>
        </div>

        <div className="mt-3 text-xs text-gray-500">
          <span>Por {product.author}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
