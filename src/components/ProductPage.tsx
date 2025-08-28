import React, { useState, useEffect } from 'react';
import Header from './Header';
import ImageGallery from './ImageGallery';
import ProductInfo from './ProductInfo';
import PurchaseOptions from './PurchaseOptions';
import SpecsTable from './SpecsTable';
import Reviews from './Reviews';

interface ProductData {
  id: string;
  sku: string;
  name: string;
  brand: string;
  model: string;
  images: string[];
  price: {
    current: number;
    original: number;
    currency: string;
    discount: number;
    usd_price: number;
    usd_original: number;
  };
  colors: Array<{
    name: string;
    code: string;
    selected: boolean;
    images: string[];
  }>;
  storage: Array<{
    capacity: string;
    price: number;
    selected: boolean;
    checkout_url?: string;
  }>;
  specifications: any;
  features: string[];
  shipping: any;
  warranty: any;
  seller: any;
  checkout_url: string;
  reviews: any;
}

const ProductPage: React.FC = () => {
  const [productData, setProductData] = useState<ProductData | null>(null);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [selectedColor, setSelectedColor] = useState<string>('white-titanium');
  const [selectedStorage, setSelectedStorage] = useState<string>('512GB');
  const [loading, setLoading] = useState<boolean>(true);

  // Get current images based on selected color
  const getCurrentImages = (): string[] => {
    if (!productData) return [];
    const selectedColorData = productData.colors.find(color => color.code === selectedColor);
    return selectedColorData?.images || productData.images || [];
  };

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const response = await fetch('/data/product-data.json');
        const data = await response.json();
        setProductData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading product data:', error);
        setLoading(false);
      }
    };

    fetchProductData();
  }, []);

  const handleColorChange = (colorCode: string) => {
    setSelectedColor(colorCode);
    setSelectedImage(0); // Reset to first image when color changes
  };

  const handleStorageChange = (capacity: string) => {
    setSelectedStorage(capacity);
  };

  const handleBuyNow = () => {
    if (productData) {
      window.open(productData.checkout_url, '_blank');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-gray-200 h-96 rounded-lg"></div>
              <div className="space-y-4">
                <div className="bg-gray-200 h-8 rounded"></div>
                <div className="bg-gray-200 h-4 rounded w-3/4"></div>
                <div className="bg-gray-200 h-6 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error al cargar el producto</h2>
          <p className="text-gray-600">Por favor, intenta recargar la página.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Product Section */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
            {/* Image Gallery */}
            <ImageGallery
              images={getCurrentImages()}
              productName={productData.name}
              selectedImage={selectedImage}
              onImageChange={setSelectedImage}
            />

            {/* Product Info & Purchase Options */}
            <div className="space-y-6">
              <ProductInfo
                name={productData.name}
                brand={productData.brand}
                model={productData.model}
                price={productData.price}
                reviews={productData.reviews}
                seller={productData.seller}
              />

              <PurchaseOptions
                colors={productData.colors}
                storage={productData.storage}
                selectedColor={selectedColor}
                selectedStorage={selectedStorage}
                shipping={productData.shipping}
                warranty={productData.warranty}
                onColorChange={handleColorChange}
                onStorageChange={handleStorageChange}
                onBuyNow={handleBuyNow}
              />
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-lg shadow-sm mb-8 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Características principales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {productData.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Specifications */}
        <SpecsTable specifications={productData.specifications} />

        {/* Reviews */}
        <Reviews reviews={productData.reviews} />
      </main>
    </div>
  );
};

export default ProductPage;