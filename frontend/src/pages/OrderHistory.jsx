import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders');
                setOrders(data.data);
            } catch (err) {
                setError('Failed to fetch orders');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) return <div className="text-center py-10">Loading orders...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-800">My Orders</h2>

            {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>}

            {orders.length === 0 ? (
                <div className="bg-white p-8 rounded shadow text-center text-gray-600">
                    You haven't placed any orders yet.
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white p-6 rounded shadow">
                            <div className="flex justify-between items-center mb-4 border-b pb-4">
                                <div>
                                    <span className="text-gray-500 text-sm">Order ID: </span>
                                    <span className="font-mono text-sm">{order._id}</span>
                                </div>
                                <div>
                                    <span className={`px-3 py-1 rounded-full text-sm font-semibold
                    ${order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : ''}
                    ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' : ''}
                  `}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>

                            <div className="mb-4">
                                <h4 className="font-semibold text-gray-700 mb-2">Items</h4>
                                <div className="space-y-2">
                                    {order.products.map((item, index) => (
                                        <div key={index} className="flex justify-between text-sm">
                                            <span>{item.quantity}x {item.product?.name || 'Unknown Product'}</span>
                                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t">
                                <div className="text-right">
                                    <span className="text-gray-600 mr-4">Total Amount:</span>
                                    <span className="text-xl font-bold">${order.totalAmount.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
