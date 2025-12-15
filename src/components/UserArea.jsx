import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

export default function UserArea() {
  const { user } = useContext(AuthContext);
  const [vagas, setVagas] = useState([]);
  const [curriculo, setCurriculo] = useState({ formacao: '', experiencia: '', habilidades: '' });
  const [temCurriculo, setTemCurriculo] = useState(false);

  useEffect(() => {
    api.get('/vagas').then(res => setVagas(res.data));
    
    // Verifica se o usuário já tem currículo
    api.get(`/curriculos?usuarioId=${user.id}`).then(res => {
      if (res.data.length > 0) {
        setCurriculo(res.data[0]);
        setTemCurriculo(true);
      }
    });
  }, [user]);

  const salvarCurriculo = async (e) => {
    e.preventDefault();
    const dados = { ...curriculo, usuarioId: user.id };
    
    if (temCurriculo) {
      await api.put(`/curriculos/${curriculo.id}`, dados);
      alert('Currículo atualizado!');
    } else {
      const res = await api.post('/curriculos', dados);
      setCurriculo(res.data);
      setTemCurriculo(true);
      alert('Currículo criado!');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
      <div>
        <h3>Vagas Disponíveis</h3>
        {vagas.map(v => (
          <div key={v.id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
            <h4>{v.titulo}</h4>
            <p>{v.descricao}</p>
            <small>Salário: {v.salario} | Local: {v.localidade}</small>
          </div>
        ))}
      </div>

      <div>
        <h3>Meu Currículo</h3>
        <form onSubmit={salvarCurriculo} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <label>Formação</label>
          <input value={curriculo.formacao} onChange={e => setCurriculo({...curriculo, formacao: e.target.value})} />
          
          <label>Experiência</label>
          <textarea value={curriculo.experiencia} onChange={e => setCurriculo({...curriculo, experiencia: e.target.value})} />
          
          <label>Habilidades (separar por vírgula)</label>
          <input value={curriculo.habilidades} onChange={e => setCurriculo({...curriculo, habilidades: e.target.value})} />
          
          <button type="submit">{temCurriculo ? 'Atualizar' : 'Cadastrar'} Currículo</button>
        </form>
      </div>
    </div>
  );
}