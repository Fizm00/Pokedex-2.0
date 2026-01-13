import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const useAuthForm = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login, register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const validatePassword = (pass) => {
        if (pass.length < 6) return "Password must be at least 6 characters.";
        if (!/[A-Z]/.test(pass)) return "Password must contain at least one uppercase letter (A-Z).";
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const { name, email, password } = formData;

        if (!email || !password || (!isLogin && !name)) {
            setError('Please fill in all fields.');
            setIsLoading(false);
            return;
        }

        if (!isLogin) {
            const passError = validatePassword(password);
            if (passError) {
                setError(passError);
                setIsLoading(false);
                return;
            }
        }

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await register(name, email, password);
            }
            navigate('/');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError('');
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return {
        isLogin,
        showPassword,
        formData,
        error,
        isLoading,
        handleChange,
        handleSubmit,
        toggleMode,
        togglePasswordVisibility
    };
};

export default useAuthForm;
