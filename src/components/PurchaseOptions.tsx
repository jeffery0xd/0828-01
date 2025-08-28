import React from 'react';
import { Truck, Shield, RotateCcw, CreditCard } from 'lucide-react';

interface Color {
  name: string;
  code: string;
  selected: boolean;
  images: string[];
}

interface Storage {
  capacity: string;
  price: number;
  selected: boolean;
  checkout_url?: string;
}

interface PurchaseOptionsProps {
  colors: Color[];
  storage: Storage[];
  selectedColor: string;
  selectedStorage: string;
  shipping: any;
  warranty: any;
  onColorChange: (colorCode: string) => void;
  onStorageChange: (capacity: string) => void;
  onBuyNow: () => void;
}

const PurchaseOptions: React.FC<PurchaseOptionsProps> = ({
  colors,
  storage,
  selectedColor,
  selectedStorage,
  shipping,
  warranty,
  onColorChange,
  onStorageChange,
  onBuyNow
}) => {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount);
  };

  const getColorClass = (colorCode: string) => {
    const colorMap: { [key: string]: string } = {
      'white-titanium': 'bg-gray-100 border-gray-300',
      'black-titanium': 'bg-gray-900 border-gray-700',
      'natural-titanium': 'bg-yellow-100 border-yellow-300',
      'desert-titanium': 'bg-yellow-200 border-yellow-400'
    };
    return colorMap[colorCode] || 'bg-gray-100 border-gray-300';
  };

  const selectedStorageItem = storage.find(item => item.capacity === selectedStorage);
  const currentPrice = selectedStorageItem?.price || 0;
  const checkoutUrl = selectedStorageItem?.checkout_url || '';

  const handleBuyNow = () => {
    if (checkoutUrl) {
      window.location.href = checkoutUrl;
    }
  };

  const handleAddToCart = () => {
    if (checkoutUrl) {
      window.location.href = checkoutUrl;
    }
  };

  return (
    <div className="space-y-6">
      {/* Color Selection */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Color: <span className="font-normal">{colors.find(c => c.code === selectedColor)?.name}</span></h3>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color.code}
              onClick={() => onColorChange(color.code)}
              className={`relative p-1 rounded-full transition-all ${
                selectedColor === color.code
                  ? 'ring-2 ring-blue-500 ring-offset-2'
                  : 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-2'
              }`}
              title={color.name}
            >
              <div className={`w-12 h-12 rounded-full border-2 ${getColorClass(color.code)}`}></div>
            </button>
          ))}
        </div>
      </div>

      {/* Storage Selection */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Almacenamiento</h3>
        <div className="grid grid-cols-2 gap-3">
          {storage.map((item) => (
            <button
              key={item.capacity}
              onClick={() => onStorageChange(item.capacity)}
              className={`p-4 border-2 rounded-lg text-left transition-all ${
                selectedStorage === item.capacity
                  ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="font-semibold text-gray-900">{item.capacity}</div>
              <div className="text-sm font-medium text-gray-700">{formatPrice(item.price)}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleBuyNow}
          className="w-full bg-[#3483FA] hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg"
        >
          Comprar ahora
        </button>
        
        <button 
          onClick={handleAddToCart}
          className="w-full bg-[#FFE600] hover:bg-yellow-400 text-[#2D3277] font-bold py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02]"
        >
          Agregar al carrito
        </button>
      </div>

      {/* Shipping & Services */}
      <div className="space-y-4 pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 text-sm">
          <Truck className="w-5 h-5 text-green-500" />
          <div>
            <div className="font-medium text-gray-900">
              {shipping.free ? 'Envío gratis' : 'Envío pagado'}
            </div>
            <div className="text-gray-600">
              Llega {shipping.same_day ? 'hoy' : `en ${shipping.estimated_days}`}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-sm">
          <RotateCcw className="w-5 h-5 text-blue-500" />
          <div>
            <div className="font-medium text-gray-900">Devolución gratis</div>
            <div className="text-gray-600">{warranty.return_policy}</div>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-sm">
          <Shield className="w-5 h-5 text-purple-500" />
          <div>
            <div className="font-medium text-gray-900">Garantía</div>
            <div className="text-gray-600">
              {warranty.manufacturer} • {warranty.extended}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-sm">
          <CreditCard className="w-5 h-5 text-green-500" />
          <div>
            <div className="font-medium text-gray-900">Medios de pago</div>
            <div className="text-gray-600">
              Hasta 12 cuotas sin interés
            </div>
          </div>
        </div>
      </div>

      {/* Price Summary */}
      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Subtotal (1 producto)</span>
          <span className="font-medium">{formatPrice(currentPrice)}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Envío</span>
          <span className="font-medium text-green-600">Gratis</span>
        </div>
        <div className="border-t border-gray-200 pt-2">
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-gray-900">Total</span>
            <span className="text-lg font-bold text-gray-900">{formatPrice(currentPrice)}</span>
          </div>
        </div>
      </div>

      {/* Trust Messages */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
        <div className="text-sm text-green-800">
          <div className="font-medium mb-1">✓ Compra 100% segura</div>
          <div>Tus datos están protegidos y tu compra garantizada</div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOptions;