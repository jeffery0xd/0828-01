import React, { useState } from 'react';
import { Star, StarHalf, ThumbsUp, ThumbsDown, Filter } from 'lucide-react';

interface ReviewsProps {
  reviews: {
    average: number;
    total: number;
    distribution: Record<string, number>;
  };
}

const Reviews: React.FC<ReviewsProps> = ({ reviews }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [showAllReviews, setShowAllReviews] = useState<boolean>(false);

  const renderStars = (rating: number, size: string = 'w-4 h-4') => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className={`${size} fill-current text-yellow-400`} />);
    }
    
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className={`${size} fill-current text-yellow-400`} />);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className={`${size} text-gray-300`} />);
    }
    
    return stars;
  };

  const getRatingPercentage = (stars: string) => {
    const count = reviews.distribution[stars] || 0;
    return (count / reviews.total) * 100;
  };

  // Sample reviews data
  const sampleReviews = [
    {
      id: 1,
      user: "Carlos M.",
      rating: 5,
      date: "Hace 2 días",
      comment: "Excelente teléfono, la calidad de la cámara es impresionante. El color titanio blanco se ve muy elegante. Llego muy rápido y bien empaquetado.",
      helpful: 15,
      verified: true
    },
    {
      id: 2,
      user: "Ana G.",
      rating: 4,
      date: "Hace 1 semana",
      comment: "Me encanta el diseño y la velocidad. La batería dura todo el día. El único inconveniente es que es un poco pesado, pero se acostumbra uno.",
      helpful: 8,
      verified: true
    },
    {
      id: 3,
      user: "Roberto L.",
      rating: 5,
      date: "Hace 2 semanas",
      comment: "Upgrade desde iPhone 13 Pro y la diferencia es notable. El procesador A18 Pro es increíblemente rápido. Las fotos nocturnas han mejorado mucho.",
      helpful: 22,
      verified: true
    },
    {
      id: 4,
      user: "Maria P.",
      rating: 5,
      date: "Hace 3 semanas",
      comment: "Perfecto. La pantalla se ve espectacular y los 512GB son más que suficientes. El vendedor fue muy profesional.",
      helpful: 12,
      verified: true
    },
    {
      id: 5,
      user: "Diego R.",
      rating: 4,
      date: "Hace 1 mes",
      comment: "Muy buen teléfono, aunque el precio es alto. La calidad justifica la inversión. El sistema de cámaras es lo mejor que he usado.",
      helpful: 6,
      verified: true
    }
  ];

  const displayedReviews = showAllReviews ? sampleReviews : sampleReviews.slice(0, 3);

  return (
    <div className="bg-white rounded-lg shadow-sm mb-8">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Opiniones del producto</h2>

        {/* Rating Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Average Rating */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
              <span className="text-4xl font-bold text-gray-900">{reviews.average}</span>
              <div className="flex">
                {renderStars(reviews.average, 'w-6 h-6')}
              </div>
            </div>
            <p className="text-gray-600 mb-4">
              Promedio entre {reviews.total.toLocaleString()} opiniones
            </p>
            <div className="text-sm text-gray-500">
              El 89% de los compradores recomiendan este producto
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 w-12">
                  <span className="text-sm text-gray-600">{stars}</span>
                  <Star className="w-3 h-3 text-yellow-400" />
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${getRatingPercentage(stars.toString())}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">
                  {reviews.distribution[stars.toString()] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Options */}
        <div className="flex items-center space-x-4 mb-6 pb-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filtrar por:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', '5', '4', '3', '2', '1'].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedFilter === filter
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter === 'all' ? 'Todas' : `${filter} estrellas`}
              </button>
            ))}
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-6">
          {displayedReviews.map((review) => (
            <div key={review.id} className="border-b border-gray-100 pb-6 last:border-b-0">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {review.user.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {review.user}
                      {review.verified && (
                        <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Compra verificada
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500">{review.date}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  {renderStars(review.rating)}
                </div>
              </div>
              
              <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>
              
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                  <ThumbsUp className="w-4 h-4" />
                  <span>Útil ({review.helpful})</span>
                </button>
                <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                  <ThumbsDown className="w-4 h-4" />
                  <span>No útil</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        {!showAllReviews && sampleReviews.length > 3 && (
          <div className="text-center mt-6">
            <button
              onClick={() => setShowAllReviews(true)}
              className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              Ver todas las opiniones ({sampleReviews.length})
            </button>
          </div>
        )}

        {/* Write Review CTA */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">¿Compraste este producto?</h3>
            <p className="text-gray-600 mb-4">Contanos tu experiencia para ayudar a otros compradores</p>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2 rounded-lg transition-colors">
              Escribir opinión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;