import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const { data } = await api.get('/products');
            setProducts(data.data);
        } catch (err) {
            setError('Failed to fetch products');
        } finally {
            setLoading(false);
        }
    };

    const handleBuy = async (productId) => {
        if (!user) {
            window.location.href = '/login';
            return;
        }

        try {
            setMessage('');
            setError('');
            await api.post('/orders', {
                products: [{ product: productId, quantity: 1 }]
            });
            setMessage('Order placed successfully!');
            fetchProducts(); // Refresh stock

            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to place order');
            setTimeout(() => setError(''), 3000);
        }
    };

    if (loading) return <div className="text-center py-10">Loading products...</div>;

    return (
        <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Our Products</h2>

            {message && <div className="bg-green-100 text-green-700 p-4 rounded mb-6">{message}</div>}
            {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                                <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full uppercase font-semibold">
                                    {product.category}
                                </span>
                            </div>
                            <p className="text-gray-600 mb-4 h-12 overflow-hidden">{product.description}</p>
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                                <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                            </div>
                            <button
                                onClick={() => handleBuy(product._id)}
                                disabled={product.stock <= 0}
                                className={`w-full py-2 rounded font-semibold text-white transition-colors ${product.stock > 0
                                        ? 'bg-indigo-600 hover:bg-indigo-700'
                                        : 'bg-gray-400 cursor-not-allowed'
                                    }`}
                            >
                                {product.stock > 0 ? 'Buy Now' : 'Out of Stock'}
                            </button>
                        </div>
                    </div>
                ))}
                {products.length === 0 && (
                    <div className="col-span-full text-center py-10 text-gray-500 text-lg">
                        No products available at the moment.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductList;
