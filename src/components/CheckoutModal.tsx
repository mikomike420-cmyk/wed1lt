import React, { useState } from 'react';
import { X, MessageCircle, Truck } from 'lucide-react';
import { Product } from '../data/products';
import { whatsappUtils } from '../lib/whatsapp';

interface CheckoutModalProps {
  product: Product;
  options: any;
  onClose: () => void;
}

export default function CheckoutModal({ product, options, onClose }: CheckoutModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalPrice = product.price * options.quantity;

  const handleCheckoutWithWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      whatsappUtils.sendProductOrder(product, options);

      setTimeout(() => {
        onClose();
      }, 500);
    } catch (error) {
      console.error('Error opening WhatsApp:', error);
      alert('Unable to open WhatsApp. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-vantablack/75 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-3d">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
          <h2 className="text-2xl font-bold text-vantablack">Complete Your Order</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleCheckoutWithWhatsApp} className="p-6">
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-vantablack mb-3">Order Summary</h3>
            <div className="flex items-center space-x-4 mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h4 className="font-medium text-vantablack">{product.name}</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  {options.color && <p>Color: {options.color}</p>}
                  {options.size && <p>Size: {options.size}</p>}
                  <p>Quantity: {options.quantity}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-vantablack">
                  KSh {totalPrice.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 pt-1">
                <MessageCircle className="text-blue-600" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Quick Checkout via WhatsApp</h3>
                <p className="text-sm text-blue-800">Click below to send your order details to our sales team on WhatsApp. We'll confirm your order and arrange fast delivery across Kenya.</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-xl p-4 mb-6 border border-green-200">
            <div className="flex items-center space-x-3 mb-3">
              <Truck className="text-green-700" size={20} />
              <h4 className="font-semibold text-green-900">Fast Delivery</h4>
            </div>
            <ul className="text-sm text-green-800 space-y-2">
              <li>✓ Same-day delivery in Nairobi</li>
              <li>✓ Next-day delivery to most counties</li>
              <li>✓ Pay on delivery available</li>
              <li>✓ Free installation service included</li>
            </ul>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg font-semibold text-vantablack">Total Amount:</span>
              <span className="text-2xl font-bold text-vantablack">
                KSh {totalPrice.toLocaleString()}
              </span>
            </div>

            <div className="flex space-x-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-white hover:bg-gray-50 text-vantablack font-medium py-3 px-6 rounded-xl transition-colors border border-gray-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-xl transition-colors shadow-3d hover:shadow-3d-hover disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Opening WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <MessageCircle size={16} />
                    <span>Order via WhatsApp</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}