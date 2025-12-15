import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  // Adicionamos o campo 'nome' ao estado inicial
  const [formData, setForm] = useState({ nome: '', email: '', senha: '' });
  
  // Pegamos a função 'register' do contexto em vez de 'login'
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Chama a função de registro passando os 3 parâmetros
    const result = await register(formData.nome, formData.formData, formData.senha);
    
    if (result.success) {
      alert('Cadastro realizado com sucesso! Por favor, faça login.');
      navigate('/'); // Redireciona para a tela de Login
    } else {
      alert(result.message); // Exibe erro (ex: "E-mail já cadastrado")
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: 'auto' }}>
      <h2>Crie sua conta</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        
        {/* Campo Nome (Novo) */}
        <input 
          type="text" 
          placeholder="Nome Completo" 
          required 
          onChange={(e) => setForm({...formData, nome: e.target.value})} 
        />

        <input 
          type="email" 
          placeholder="E-mail" 
          required 
          onChange={(e) => setForm({...formData, email: e.target.value})} 
        />

        <input 
          type="password" 
          placeholder="Senha" 
          required 
          onChange={(e) => setForm({...formData, senha: e.target.value})} 
        />

        <button type="submit">Cadastrar</button>
      </form>

      <p>Já tem uma conta? <Link to="/">Faça Login</Link></p>
    </div>
  );
}