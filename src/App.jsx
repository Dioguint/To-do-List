import { useState, useEffect } from 'react';
import './App.css';

const FILTERS = ['Todas', 'Pendentes', 'Concluídas'];

function App() {
  const [tarefas, setTarefas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tarefas')) || [];
    } catch {
      return [];
    }
  });
  const [texto, setTexto]     = useState('');
  const [filtro, setFiltro]   = useState('Todas');
  const [editandoId, setEditandoId] = useState(null);
  const [textoEdit, setTextoEdit]   = useState('');

  useEffect(() => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  const adicionar = () => {
    const t = texto.trim();
    if (!t) return;
    setTarefas(prev => [...prev, { id: Date.now(), texto: t, feita: false }]);
    setTexto('');
  };

  const alternar = (id) =>
    setTarefas(prev => prev.map(t => t.id === id ? { ...t, feita: !t.feita } : t));

  const remover = (id) =>
    setTarefas(prev => prev.filter(t => t.id !== id));

  const salvarEdicao = (id) => {
    const t = textoEdit.trim();
    if (!t) return;
    setTarefas(prev => prev.map(item => item.id === id ? { ...item, texto: t } : item));
    setEditandoId(null);
    setTextoEdit('');
  };

  const limparConcluidas = () =>
    setTarefas(prev => prev.filter(t => !t.feita));

  const tarefasFiltradas = tarefas.filter(t => {
    if (filtro === 'Pendentes')  return !t.feita;
    if (filtro === 'Concluídas') return t.feita;
    return true;
  });

  const pendentes  = tarefas.filter(t => !t.feita).length;
  const concluidas = tarefas.filter(t =>  t.feita).length;

  return (
    <div className="container">
      <header>
        <h1>📝 To-Do App</h1>
        <div className="stats">
          <span className="badge pendente">{pendentes} pendente{pendentes !== 1 ? 's' : ''}</span>
          <span className="badge concluida">{concluidas} concluída{concluidas !== 1 ? 's' : ''}</span>
        </div>
      </header>

      {/* Input */}
      <div className="input-row">
        <input
          type="text"
          placeholder="Nova tarefa..."
          value={texto}
          onChange={e => setTexto(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && adicionar()}
        />
        <button className="btn-add" onClick={adicionar}>Adicionar</button>
      </div>

      {/* Filtros */}
      <div className="filtros">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`btn-filtro ${filtro === f ? 'ativo' : ''}`}
            onClick={() => setFiltro(f)}
          >
            {f}
          </button>
        ))}
        {concluidas > 0 && (
          <button className="btn-limpar" onClick={limparConcluidas}>
            Limpar concluídas
          </button>
        )}
      </div>

      {/* Lista */}
      {tarefasFiltradas.length === 0 ? (
        <p className="vazio">Nenhuma tarefa aqui ainda. 🎉</p>
      ) : (
        <ul className="lista">
          {tarefasFiltradas.map(t => (
            <li key={t.id} className={`item ${t.feita ? 'feita' : ''}`}>
              <input
                type="checkbox"
                checked={t.feita}
                onChange={() => alternar(t.id)}
              />
              {editandoId === t.id ? (
                <>
                  <input
                    className="input-edit"
                    value={textoEdit}
                    onChange={e => setTextoEdit(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && salvarEdicao(t.id)}
                    autoFocus
                  />
                  <button className="btn-salvar" onClick={() => salvarEdicao(t.id)}>✔</button>
                  <button className="btn-cancelar" onClick={() => setEditandoId(null)}>✖</button>
                </>
              ) : (
                <>
                  <span className="texto">{t.texto}</span>
                  {!t.feita && (
                    <button className="btn-editar" onClick={() => { setEditandoId(t.id); setTextoEdit(t.texto); }}>✏️</button>
                  )}
                  <button className="btn-remover" onClick={() => remover(t.id)}>🗑️</button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
