import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: ''
    });

    const [editingId, setEditingId] = useState(null);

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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' || name === 'stock' ? Number(value) : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        try {
            if (editingId) {
                await api.put(`/products/${editingId}`, formData);
                setMessage('Product updated successfully');
            } else {
                await api.post('/products', formData);
                setMessage('Product created successfully');
            }

            setFormData({ name: '', description: '', price: '', stock: '', category: '' });
            setEditingId(null);
            fetchProducts();
        } catch (err) {
            setError(err.response?.data?.message || 'Operation failed');
        }

        setTimeout(() => { setMessage(''); setError(''); }, 3000);
    };

    const handleEdit = (product) => {
        setEditingId(product._id);
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            category: product.category
        });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;

        try {
            await api.delete(`/products/${id}`);
            setMessage('Product deleted successfully');
            fetchProducts();
        } catch (err) {
            setError('Failed to delete product');
        }
        setTimeout(() => setMessage(''), 3000);
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;

    return (
        <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Admin Dashboard - Product Management</h2>

            {message && <div className="bg-green-100 text-green-700 p-4 rounded mb-6">{message}</div>}
            {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>}

            <div className="flex flex-col lg:flex-row gap-8">
                <div className="w-full lg:w-1/3">
                    <div className="bg-white p-6 rounded shadow-md">
                        <h3 className="text-xl font-bold mb-4">{editingId ? 'Edit Product' : 'Add New Product'}</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-1">Name</label>
                                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border rounded px-3 py-2" />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-1">Description</label>
                                <textarea required name="description" value={formData.description} onChange={handleChange} className="w-full border rounded px-3 py-2" rows="3"></textarea>
                            </div>
                            <div className="mb-4 flex gap-4">
                                <div className="w-1/2">
                                    <label className="block text-gray-700 mb-1">Price ($)</label>
                                    <input required type="number" step="0.01" min="0" name="price" value={formData.price} onChange={handleChange} className="w-full border rounded px-3 py-2" />
                                </div>
                                <div className="w-1/2">
                                    <label className="block text-gray-700 mb-1">Stock</label>
                                    <input required type="number" min="0" name="stock" value={formData.stock} onChange={handleChange} className="w-full border rounded px-3 py-2" />
                                </div>
                            </div>
                            <div className="mb-6">
                                <label className="block text-gray-700 mb-1">Category</label>
                                <input required type="text" name="category" value={formData.category} onChange={handleChange} className="w-full border rounded px-3 py-2" />
                            </div>
                            <div className="flex gap-2">
                                <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">
                                    {editingId ? 'Update Product' : 'Create Product'}
                                </button>
                                {editingId && (
                                    <button type="button" onClick={() => { setEditingId(null); setFormData({ name: '', description: '', price: '', stock: '', category: '' }); }} className="px-4 bg-gray-300 text-gray-700 rounded hover:bg-gray-400">
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>

                <div className="w-full lg:w-2/3">
                    <div className="bg-white rounded shadow-md overflow-hidden">
                        <table className="min-w-full leading-normal">
                            <thead>
                                <tr>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Product
                                    </th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Price
                                    </th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Stock
                                    </th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Category
                                    </th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(product => (
                                    <tr key={product._id}>
                                        <td className="px-5 py-5 border-b border-gray-200 text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap font-semibold">{product.name}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">${product.price}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">{product.stock}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">{product.category}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 text-sm flex gap-2">
                                            <button onClick={() => handleEdit(product)} className="text-indigo-600 hover:text-indigo-900">Edit</button>
                                            <button onClick={() => handleDelete(product._id)} className="text-red-600 hover:text-red-900">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
