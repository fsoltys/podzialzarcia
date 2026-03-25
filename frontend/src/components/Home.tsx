import React, { useEffect, useState } from 'react';
import { useStore } from '../store';
import { Users, Plus, ChevronRight } from 'lucide-react';

const Home: React.FC = () => {
  const { groups, loadGroups, createGroup, setCurrentGroup } = useStore();
  
  const [newGroupName, setNewGroupName] = useState('');
  const [newMemberName, setNewMemberName] = useState('');
  const [members, setMembers] = useState<string[]>([]);

  useEffect(() => {
    loadGroups();
  }, [loadGroups]);

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMemberName.trim()) {
      setMembers([...members, newMemberName.trim()]);
      setNewMemberName('');
    }
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newGroupName && members.length > 0) {
      await createGroup(newGroupName, members);
      setNewGroupName('');
      setMembers([]);
    }
  };

  return (
    <div className="glass-panel animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 className="gradient-text">Twoje Grupy</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Wybierz grupę znajomych by zobaczyć historię rachunków lub stwórz nową.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
        {groups.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
            Nie masz jeszcze żadnych grup.
          </div>
        ) : (
          groups.map(group => (
            <button 
              key={group._id} 
              onClick={() => setCurrentGroup(group._id)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '1.25rem', background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--glass-border)', borderRadius: '12px',
                textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s',
                width: '100%', color: 'var(--text-primary)'
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Users size={18} className="gradient-text" /> 
                  {group.name}
                </h3>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {group.members.length} osób: {group.members.map(m => m.name).join(', ')}
                </p>
              </div>
              <ChevronRight size={20} color="var(--text-secondary)" />
            </button>
          ))
        )}
      </div>

      <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={20} color="var(--accent-primary)" />
          Stwórz nową grupę
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <input 
            type="text" className="input-field" placeholder="Nazwa grupy (np. Wyjazd w góry)"
            value={newGroupName} onChange={e => setNewGroupName(e.target.value)}
          />

          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Członkowie grupy:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              {members.map((m, i) => (
                <span key={i} style={{ padding: '0.25rem 0.75rem', background: 'rgba(139, 92, 246, 0.2)', borderRadius: '20px', fontSize: '0.85rem', color: '#fff', border: '1px solid var(--accent-primary)' }}>
                  {m}
                </span>
              ))}
            </div>
            <form onSubmit={handleAddMember} style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" className="input-field" placeholder="Imię uczestnika"
                value={newMemberName} onChange={e => setNewMemberName(e.target.value)}
              />
              <button type="submit" className="btn-outline" disabled={!newMemberName}>Dodaj</button>
            </form>
          </div>

          <button onClick={handleCreateGroup} className="btn-primary" disabled={!newGroupName || members.length < 2}>
            Zapisz grupę
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
