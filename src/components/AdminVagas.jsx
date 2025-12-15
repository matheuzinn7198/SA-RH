import { useState, useEffect } from 'react';
import api from '../services/api';

export default function AdminVagas() {
  const [vagas, setVagas] = useState([]);
  const [curriculos, setCurriculos] = useState([]);
  const [novaVaga, setNovaVaga] = useState({ titulo: '', descricao: '', requisitos: '', salario: '', localidade: '' });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    const resVagas = await api.get('/vagas');
    setVagas(resVagas.data);
    const resCurriculos = await api.get('/curriculos');
    setCurriculos(resCurriculos.data);
  };

  const criarVaga = async (e) => {
    e.preventDefault();
    await api.post('/vagas', novaVaga);
    setNovaVaga({ titulo: '', descricao: '', requisitos: '', salario: '', localidade: '' });
    carregarDados();
  };

  const deletarVaga = async (id) => {
    await api.delete(`/vagas/${id}`);
    carregarDados();
  };

  return (
    <div>
      <h3>Gerenciar Vagas</h3>
      <form onSubmit={criarVaga} style={{ display: 'grid', gap: '10px', marginBottom: '20px' }}>
        <input placeholder="Título" value={novaVaga.titulo} onChange={e => setNovaVaga({...novaVaga, titulo: e.target.value})} required />
        <input placeholder="Salário" value={novaVaga.salario} onChange={e => setNovaVaga({...novaVaga, salario: e.target.value})} />
        <textarea placeholder="Descrição" value={novaVaga.descricao} onChange={e => setNovaVaga({...novaVaga, descricao: e.target.value})} />
        <button type="submit">Criar Vaga</button>
      </form>

      <h4>Vagas Ativas</h4>
      <ul>
        {vagas.map(v => (
          <li key={v.id} style={{ border: '1px solid #ddd', padding: '10px', margin: '5px 0' }}>
            <strong>{v.titulo}</strong> - {v.salario} 
            <button onClick={() => deletarVaga(v.id)} style={{ marginLeft: '10px', color: 'red' }}>Excluir</button>
          </li>
        ))}
      </ul>

      <hr />
      <h3>Currículos Recebidos</h3>
      {curriculos.map(c => (
        <div key={c.id} style={{ background: '#f9f9f9', padding: '10px', margin: '5px 0' }}>
          <strong>ID Usuário: {c.usuarioId}</strong> <br/>
          Formação: {c.formacao} <br/>
          Habilidades: {c.habilidades}
        </div>
      ))}
    </div>
  );
}