'use client';

import { useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { loginSimulado } from '@/services/UsuariosService';
import { toast } from 'react-toastify';
import styles from '../../styles/login/LoginForm.module.css';
import { UsuarioContext } from '@/context/UsuarioContext';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [rol, setRol] = useState('HUESPED');
    const { setUsuario } = useContext(UsuarioContext);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { usuario } = await loginSimulado(email, rol.toLowerCase());

            toast.success(`Bienvenido, ${usuario.nombre}`, {
                className: 'toast-custom'
            });

            setUsuario(usuario);

            router.push('/home');
        } catch (err) {
            const mensaje = err.response?.data?.mensaje || 'Error inesperado';
            toast.error(mensaje, {
                className: 'toast-custom'
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>
            <div className={styles.formGroup}>
                <label htmlFor="rol">Rol</label>
                <select
                    id="rol"
                    value={rol}
                    onChange={(e) => setRol(e.target.value)}
                    required
                >
                    <option value="HUESPED">Huésped</option>
                    <option value="ANFITRION">Anfitrión</option>
                </select>
            </div>
            <button type="submit">INGRESAR</button>
        </form>
    );
}
