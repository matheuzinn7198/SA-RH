import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import AdminVagas from '../components/AdminVagas'; // Componente de Admin
import UserArea from '../components/UserArea';     // Componente de Usuário

export default function Dashboard() {
  const { user, logout, isAdmin } = useContext(AuthContext);

  return (
    <div style={{ padding: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Bem-vindo, {user?.nome} ({isAdmin ? 'Admin' : 'Candidato'})</h1>
        <button onClick={logout} style={{ background: 'red', color: 'white' }}>Sair</button>
      </header>
      
      {isAdmin ? <AdminVagas /> : <UserArea />}
    </div>
  );
}