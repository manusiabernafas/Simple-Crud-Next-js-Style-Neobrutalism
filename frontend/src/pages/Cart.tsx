import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }
    
    toast.success('Checkout functionality coming soon!');
  };

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FEF9EF] flex items-center justify-center px-4">
        <div className="text-center bg-white p-10 border-3 border-black rounded-2xl shadow-[7px_7px_0px_#000] max-w-md w-full">
          <div className="w-20 h-20 bg-[#FFE600] border-3 border-black rounded-2xl shadow-[4px_4px_0px_#000] flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={40} className="text-black" />
          </div>
          <h2 className="text-3xl font-black text-black mb-3 uppercase">Your Cart is Empty</h2>
          <p className="font-bold text-gray-700 mb-8">
            Looks like you haven't added any gear yet. Check out our freshest drops!
          </p>
          <Link
            to="/products"
            className="inline-flex items-center px-8 py-3.5 bg-[#FFE600] text-black font-black uppercase text-base rounded-xl border-3 border-black shadow-[4px_4px_0px_#000] hover:bg-[#FFDE59] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FEF9EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-black font-black uppercase text-sm mb-4 bg-white border-2 border-black px-3.5 py-1.5 rounded-xl shadow-[2px_2px_0px_#000] hover:bg-[#FFE600] transition-all"
          >
            <ArrowLeft size={16} className="mr-2" />
            Continue Shopping
          </button>
          <div className="inline-block bg-[#FFE600] border-3 border-black px-5 py-2 rounded-xl shadow-[4px_4px_0px_#000]">
            <h1 className="text-3xl md:text-4xl font-black text-black uppercase">
              SHOPPING CART ({cart.totalItems})
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <div
                key={`${item.product._id}-${item.selectedSize}-${item.selectedColor}`}
                className="bg-white rounded-2xl border-3 border-black shadow-[5px_5px_0px_#000] p-6 hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
              >
                <div className="flex flex-col sm:flex-row gap-5">
                  {/* Product Image */}
                  <Link to={`/products/${item.product._id}`} className="flex-shrink-0">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-28 h-28 object-cover rounded-xl border-2 border-black shadow-[2px_2px_0px_#000]"
                    />
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1">
                    <Link
                      to={`/products/${item.product._id}`}
                      className="text-xl font-black text-black hover:text-[#FF8A00] transition-colors uppercase"
                    >
                      {item.product.name}
                    </Link>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-xs font-black uppercase bg-[#FFE600] text-black px-2 py-0.5 border-2 border-black rounded shadow-[1px_1px_0px_#000]">
                        Size: {item.selectedSize}
                      </span>
                      <span className="text-xs font-black uppercase bg-[#38D9A9] text-black px-2 py-0.5 border-2 border-black rounded shadow-[1px_1px_0px_#000]">
                        Color: {item.selectedColor}
                      </span>
                    </div>
                    <p className="text-xl font-black text-black mt-3">
                      ${item.product.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-between">
                    <button
                      onClick={() => removeFromCart(item.product._id)}
                      className="p-2 border-2 border-black rounded-lg bg-white hover:bg-[#FF6EA7] text-black shadow-[2px_2px_0px_#000] transition-all"
                      title="Remove item"
                    >
                      <Trash2 size={18} />
                    </button>

                    <div className="flex items-center space-x-2 bg-[#FEF9EF] border-2 border-black rounded-xl p-1 shadow-[2px_2px_0px_#000]">
                      <button
                        onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center bg-white border border-black rounded font-black hover:bg-gray-100"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-black w-7 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center bg-white border border-black rounded font-black hover:bg-gray-100"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <p className="text-xl font-black text-black">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear Cart Button */}
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear your cart?')) {
                  clearCart();
                  toast.success('Cart cleared');
                }
              }}
              className="px-4 py-2 bg-white text-black font-black uppercase text-xs border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] hover:bg-[#FF6EA7] transition-all"
            >
              Clear Entire Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#FFE600] rounded-2xl border-3 border-black shadow-[6px_6px_0px_#000] p-6 sticky top-28 text-black">
              <h2 className="text-2xl font-black uppercase tracking-tight mb-6 border-b-2 border-black pb-2">
                Order Summary
              </h2>

              <div className="space-y-3 font-bold mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-black">${cart.totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-black">{cart.totalPrice > 50 ? 'FREE' : '$5.00'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span className="font-black">${(cart.totalPrice * 0.1).toFixed(2)}</span>
                </div>
                <div className="border-t-2 border-black pt-3">
                  <div className="flex justify-between text-2xl font-black">
                    <span>TOTAL</span>
                    <span>
                      $
                      {(
                        cart.totalPrice +
                        (cart.totalPrice > 50 ? 0 : 5) +
                        cart.totalPrice * 0.1
                      ).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-black text-[#FFE600] font-black uppercase tracking-wider py-4 rounded-xl border-3 border-black shadow-[4px_4px_0px_#FFF] hover:bg-neutral-800 hover:translate-x-[2px] hover:translate-y-[2px] transition-all mb-3 flex items-center justify-center space-x-2"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight size={20} />
              </button>

              <Link
                to="/products"
                className="block text-center bg-white text-black font-black uppercase text-sm py-3 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-gray-100 transition-all"
              >
                Continue Shopping
              </Link>

              {/* Free Shipping Notice */}
              {cart.totalPrice < 50 && (
                <div className="mt-5 p-3.5 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_#000]">
                  <p className="text-xs font-black text-black">
                    ⚡ Add ${(50 - cart.totalPrice).toFixed(2)} more to unlock FREE SHIPPING!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
