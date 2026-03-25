import React, { useState } from 'react';
import { useStore } from '../store';
import { Plus, ArrowLeft, Receipt, Calendar } from 'lucide-react';
import ExpenseManager from './ExpenseManager';
import Summary from './Summary';

const GroupDashboard: React.FC = () => {
  const { currentGroup, setCurrentGroup, bills, draftTitle, setDraftTitle, saveBill, resetDraft } = useStore();
  const [tab, setTab] = useState<'history' | 'new-bill'>('history');

  if (!currentGroup) return null;

  const handleStartNewBill = () => {
    resetDraft();
    setTab('new-bill');
  };

  const handleSaveBill = async () => {
    await saveBill();
    setTab('history');
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', gap: '1rem' }}>
        <button onClick={() => setCurrentGroup(null)} className="btn-outline" style={{ padding: '0.5rem', borderRadius: '50%' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 style={{ margin: 0 }} className="gradient-text">{currentGroup.name}</h2>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Osoby: {currentGroup.members.map(m => m.name).join(', ')}
          </p>
        </div>
      </div>

      {tab === 'history' && (
        <div className="glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Receipt className="gradient-text" /> Historia Rachunków
            </h3>
            <button onClick={handleStartNewBill} className="btn-primary" style={{ padding: '0.5rem 1rem' }}>
              <Plus size={18} /> Dodaj rachunek
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {bills.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
                Brak zapisanych rachunków w tej grupie.
              </div>
            ) : (
              bills.map(bill => {
                const totalItemsCost = bill.items.reduce((sum, item) => sum + item.amount, 0);
                const totalSharedFees = bill.sharedFees.reduce((sum, fee) => sum + fee.amount, 0);
                const totalDiscounts = bill.discounts.reduce((sum, discount) => sum + discount.amount, 0);
                const totalBill = totalItemsCost + totalSharedFees - totalDiscounts;

                return (
                  <div key={bill._id} style={{
                    padding: '1.25rem', background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--glass-border)', borderRadius: '12px',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{bill.title}</h4>
                      <span style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{totalBill.toFixed(2)} zł</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <Calendar size={14} /> 
                      {new Date(bill.date).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </div>
                    <div style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Pozycji: {bill.items.length}</span>
                      {bill.sharedFees.length > 0 && <span style={{ marginLeft: '1rem', color: 'var(--text-secondary)' }}>Opłaty: {bill.sharedFees.length}</span>}
                      {bill.discounts.length > 0 && <span style={{ marginLeft: '1rem', color: 'var(--success)' }}>Rabaty: {bill.discounts.length}</span>}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {tab === 'new-bill' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-panel">
            <h3 style={{ marginBottom: '1rem' }}>Dane rachunku</h3>
            <input 
              type="text" className="input-field" placeholder="Tytuł rachunku (np. Wyjście do restauracji)"
              value={draftTitle} onChange={e => setDraftTitle(e.target.value)} required
            />
          </div>

          <ExpenseManager />
          <Summary />

          <div className="glass-panel" style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button onClick={() => setTab('history')} className="btn-outline">Anuluj</button>
            <button onClick={handleSaveBill} className="btn-primary" disabled={!draftTitle}>
              Zapisz rachunek i wróć do historii
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupDashboard;
