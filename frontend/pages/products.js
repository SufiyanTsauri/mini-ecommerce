import { useState, useEffect } from 'react';
import axios from 'axios'; 
import { useRouter } from 'next/router';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter(); 

    const getToken = () => localStorage.getItem('jwtToken');

    const fetchProducts = async () => {
        const token = getToken();
        if (!token) {
            router.push('/');
            return;
        }
        
        setIsLoading(true);

        try {
            const res = await axios.get(`${API_URL}/products?page=1&limit=10`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            // Memastikan data produk adalah array sebelum disetel
            if (Array.isArray(res.data.products)) {
                setProducts(res.data.products);
            } else {
                console.error("API returned non-array product data:", res.data);
                setProducts([]);
            }
        } catch (error) {
            console.error("Error fetching products:", error);
            if (error.response?.status === 401) {
                alert('Session expired. Please log in again.');
                localStorage.removeItem('jwtToken');
                router.push('/');
            } else {
                 alert('Gagal memuat produk: ' + (error.response?.data?.msg || 'Kesalahan Server'));
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        // Panggil fetchProducts saat komponen dimuat
        fetchProducts();
    }, []);

    // API Add Ke Keranjang
    const handleAddToCart = async (productId) => {
        const token = getToken();
        if (!token) return router.push('/');
        
        try {
            await axios.post(`${API_URL}/cart/add`, { productId, quantity: 1 }, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            alert('Produk berhasil ditambahkan ke keranjang!');
        } catch (error) {
            alert('Gagal menambahkan produk: ' + (error.response?.data?.msg || 'Kesalahan Server'));
        }
    };

    if (isLoading) return <div>Memuat Produk...</div>;

    return (
        <div style={{ padding: '20px' }}>
            <h1>🛒 Daftar Produk</h1>
            <button onClick={() => router.push('/cart')} style={{ marginBottom: '20px', padding: '10px' }}>
                Lihat Keranjang
            </button>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {products.length === 0 ? (
                    <p>Tidak ada produk yang tersedia. Silakan masukkan data di database.</p>
                ) : (
                    products.map(product => (
                        <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px' }}>
                            <h3>{product.name}</h3>
                            <p>Harga: Rp {product.price ? product.price.toLocaleString('id-ID') : 'N/A'}</p>
                            <p>Stok: {product.stock || 0}</p>
                            <button onClick={() => handleAddToCart(product.id)}
                                    style={{ padding: '8px', backgroundColor: '#4CAF50', color: 'white', border: 'none' }}>
                                + Add to Cart
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ProductsPage;