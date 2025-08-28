import React from 'react';
import { Star, StarHalf, Truck, Shield, Award } from 'lucide-react';

interface ProductInfoProps {
  name: string;
  brand: string;
  model: string;
  price: {
    current: number;
    original: number;
    currency: string;
    discount: number;
    usd_price: number;
    usd_original: number;
  };
  reviews: {
    average: number;
    total: number;
    distribution: Record<string, number>;
  };
  seller: {
    name: string;
    reputation: string;
    rating: number;
    sales: string;
  };
}

const ProductInfo: React.FC<ProductInfoProps> = ({
  name,
  brand,
  model,
  price,
  reviews,
  seller
}) => {
  const formatPrice = (amount: number, currency: string = 'MXN') => {
    if (currency === 'MXN') {
      return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
      }).format(amount);
    }
    return `$${amount.toLocaleString('en-US')} USD`;
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-current text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className="w-4 h-4 fill-current text-yellow-400" />);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }
    
    return stars;
  };

  return (
    <div className="space-y-6">
      {/* Title and Brand */}
      <div>
        <div className="text-sm text-gray-500 mb-1">{brand}</div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
          {name}
        </h1>
      </div>

      {/* Rating and Reviews */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1">
          {renderStars(reviews.average)}
          <span className="ml-2 text-sm font-medium text-gray-700">
            {reviews.average}
          </span>
        </div>
        <div className="text-sm text-gray-500">
          ({reviews.total.toLocaleString()} calificaciones)
        </div>
        <div className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
          Ver opiniones
        </div>
      </div>

      {/* Price Section */}
      <div className="space-y-3">
        <div className="flex items-baseline space-x-3">
          <span className="text-3xl lg:text-4xl font-bold text-gray-900">
            {formatPrice(price.current)}
          </span>
        </div>
        
        <div className="text-sm text-green-600 font-medium">
          ¡Últimas 3 disponibles!
        </div>
      </div>

      {/* Seller Information */}
      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium text-gray-900">{seller.name}</div>
            <div className="text-sm text-gray-600">{seller.sales}</div>
          </div>
          <div className="flex items-center space-x-1">
            <Award className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-medium text-blue-600">{seller.reputation}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-1">
          {renderStars(seller.rating)}
          <span className="ml-2 text-sm text-gray-600">
            {seller.rating} calificación del vendedor
          </span>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Truck className="w-5 h-5 text-green-500" />
          <span>Envío gratis</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Shield className="w-5 h-5 text-blue-500" />
          <span>Compra protegida</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Award className="w-5 h-5 text-yellow-500" />
          <span>MercadoLíder</span>
        </div>
      </div>

      {/* Quick Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          ¡Oferta especial! Por el próximo lanzamiento del iPhone 17, liquidamos inventario del iPhone 16 Pro - ¡Precios especiales por tiempo limitado!
        </p>
      </div>
    </div>
  );
};

export default ProductInfo;