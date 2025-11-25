import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';

// Ambil URL API dari environment variable yang didefinisikan di docker-compose/env.local
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const CartPage = () => {
    const [cartData, setCartData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const router = useRouter();

    const getToken = () => localStorage.getItem('jwtToken');

    // API Daftar Keranjang (Logika tetap sama)
    const fetchCart = useCallback(async () => {
        // ... (Logika fetchCart)
    }, [router]);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    // API Hapus Daftar Keranjang
    const handleRemoveItem = async (productId) => {
        if (!window.confirm("Apakah Anda yakin ingin menghapus item ini?")) {
            return;
        }

        const token = getToken();
        if (!token) return router.push('/');

        console.log("DEBUG: Attempting to delete Product ID:", productId); 

        try {
            await axios.delete(`${API_URL}/cart/item/${productId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`, // Wajib: Kirim Bearer Token
                }
            });
            
            fetchCart(); // Muat ulang data keranjang
        } catch (err) {
            console.error("Error removing item:", err);
            // Menangani status 404 dari backend jika item tidak ditemukan
            alert('Gagal menghapus item: ' + (err.response?.data?.msg || 'Kesalahan Server')); 
        }
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    // --- Tampilan Render ---

    if (isLoading) return <div>Memuat Keranjang...</div>;
    if (error) return <div>Error: {error}</div>;
    
    if (!cartData || cartData.items.length === 0) {
        return (
            <div style={{ padding: '20px' }}>
                <h2>Keranjang Anda kosong.</h2>
                <button onClick={() => router.push('/products')}>Kembali ke Produk</button>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>🛍️ Daftar Keranjang Anda</h1>
            
            <button onClick={() => router.push('/products')} style={{ marginBottom: '20px', padding: '10px' }}>
                Kembali ke Daftar Produk
            </button>

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {cartData.items.map((item) => (
                    // PERBAIKAN KRITIS: Selalu gunakan item.product.id
                <li key={item.product.id || item.product._id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}> 
                    
                    {item.product ? ( // <-- Cek apakah product berhasil di-populate
                        <>
                            <h2>{item.product.name}</h2>
                            <p>Harga Satuan: {formatPrice(item.product.price)}</p>
                            <p>Kuantitas: **{item.quantity}**</p>
                            <p>Subtotal: **{formatPrice(item.product.price * item.quantity)}**</p>
                            
                            <button onClick={() => handleRemoveItem(item.product.id)}> 
                                Hapus
                            </button>
                        </>
                    ) : (
                        <p style={{ color: 'red' }}>Produk tidak ditemukan atau data korup. Qty: {item.quantity}</p>
                    )}
                </li>
                ))}
            </ul>

            <hr style={{ margin: '20px 0' }}/>
            <h2>💰 Total Pembayaran: {formatPrice(cartData.totalPrice)}</h2>
            <button style={{ padding: '10px 20px', backgroundColor: 'green', color: 'white', border: 'none' }}>
                Lanjutkan ke Checkout
            </button>
        </div>
    );
};

export default CartPage;