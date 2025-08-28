import React from 'react';
import { Star, Heart } from 'lucide-react';

const RelatedProducts: React.FC = () => {
  const relatedProducts = [
    {
      id: 1,
      name: "Apple iPhone 15 Pro Max 256GB - Titanio Natural",
      image: "/images/iphone-pro-white-titanium-front-view.jpg",
      price: 31999,
      originalPrice: 35999,
      discount: 11,
      rating: 4.6,
      reviews: 834,
      shipping: "Envío gratis"
    },
    {
      id: 2,
      name: "Apple iPhone 16 Plus 256GB - Rosa",
      image: "/images/iPhone-Pro-White-Titanium-Dual-Angle-Product-Image.jpg",
      price: 24999,
      originalPrice: 27999,
      discount: 11,
      rating: 4.5,
      reviews: 612,
      shipping: "Envío gratis"
    },
    {
      id: 3,
      name: "Apple iPhone 16 Pro 256GB - Titanio Negro",
      image: "/images/iPhone-16-Pro-White-Titanium-Side-View-Product-Image.jpg",
      price: 31999,
      originalPrice: 33999,
      discount: 6,
      rating: 4.8,
      reviews: 445,
      shipping: "Envío gratis"
    },
    {
      id: 4,
      name: "Apple MacBook Air M3 13 pulgadas 256GB",
      image: "/images/iphone-pro-white-titanium-front-view.jpg",
      price: 29999,
      originalPrice: 32999,
      discount: 9,
      rating: 4.7,
      reviews: 892,
      shipping: "Envío gratis"
    }
  ];

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-3 h-3 fill-current text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-3 h-3 fill-current text-yellow-400" />);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-3 h-3 text-gray-300" />);
    }
    
    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm mb-8">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Productos relacionados</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                {/* Product Image */}
                <div className="relative aspect-square bg-gray-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-4"
                  />
                  
                  {/* Discount Badge */}
                  {product.discount > 0 && (
                    <div className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {product.discount}% OFF
                    </div>
                  )}
                  
                  {/* Favorite Button */}
                  <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
                    <Heart className="w-4 h-4 text-gray-400 hover:text-red-500" />
                  </button>
                  
                  {/* Shipping Badge */}
                  <div className="absolute bottom-2 left-2 bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
                    {product.shipping}
                  </div>
                </div>
                
                {/* Product Info */}
                <div className="p-4 space-y-2">
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    <div className="flex">
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-xs text-gray-500">
                      ({product.reviews})
                    </span>
                  </div>
                  
                  {/* Price */}
                  <div className="space-y-1">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-lg font-bold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-gray-500 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-green-600 font-medium">
                      Hasta 12 cuotas sin interés
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* See More Button */}
        <div className="text-center mt-8">
          <button className="text-blue-600 hover:text-blue-800 font-medium px-6 py-2 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
            Ver más productos relacionados
          </button>
        </div>
      </div>
    </div>
  );
};

export default RelatedProducts;