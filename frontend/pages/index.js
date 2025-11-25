import { useState } from 'react'; 
import axios from 'axios';
import { useRouter } from 'next/router';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const LoginPage = () => {
    const [email, setEmail] = useState(''); // <-- Definisikan state
    const [password, setPassword] = useState(''); // <-- Definisikan state
    const router = useRouter(); 

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${API_URL}/auth/login`, { email, password });
            
            localStorage.setItem('jwtToken', res.data.token); 
            router.push('/products'); 
        } catch (error) {
            alert('Login failed: ' + (error.response?.data?.msg || 'Kesalahan Server'));
        }
    };

    // <--- HARUS ADA RETURN UNTUK MERENDER FORM --->
    return (
        <div>
            <h1>Login E-commerce</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Login</button>
            </form>
        </div>
    );
};
export default LoginPage;