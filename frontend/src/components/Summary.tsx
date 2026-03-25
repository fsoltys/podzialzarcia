import React from 'react';
import { useStore } from '../store';
import { Wallet, PieChart } from 'lucide-react';

const Summary: React.FC = () => {
  const { currentGroup, draftItems: items, draftSharedFees: sharedFees, draftDiscounts: discounts } = useStore();
  const users = currentGroup?.members || [];

  if (users.length === 0) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
        <p>Brak osób. Dodaj osoby i wydatki, aby zobaczyć podsumowanie.</p>
      </div>
    );
  }

  // Calculate totals
  const totalItemsCost = items.reduce((sum, item) => sum + item.amount, 0);
  const totalSharedFees = sharedFees.reduce((sum, fee) => sum + fee.amount, 0);
  const totalDiscounts = discounts.reduce((sum, discount) => sum + discount.amount, 0);
  
  const netSharedCost = totalSharedFees - totalDiscounts;
  const sharedCostPerPerson = users.length > 0 ? netSharedCost / users.length : 0;

  const totalBill = totalItemsCost + totalSharedFees - totalDiscounts;

  // Calculate per user
  const userTotals = users.map(user => {
    // Items total for this user
    const itemsTotal = items.reduce((sum, item) => {
      if (item.assignedUsers.includes(user.id)) {
        // split item cost equally among assigned users
        return sum + (item.amount / item.assignedUsers.length);
      }
      return sum;
    }, 0);

    const grandTotal = itemsTotal + sharedCostPerPerson;
    
    return {
      ...user,
      itemsTotal,
      sharedCost: sharedCostPerPerson,
      grandTotal
    };
  });

  return (
    <div className="glass-panel animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <Wallet className="gradient-text" size={24} />
        <h2>Podsumowanie Rachunku</h2>
      </div>

      <div style={{ 
        display: 'flex', justifyContent: 'space-between', 
        padding: '1.5rem', background: 'rgba(139, 92, 246, 0.1)', 
        borderRadius: '12px', marginBottom: '2rem', border: '1px solid var(--accent-primary)' 
      }}>
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Całkowity rachunek</p>
          <h3 style={{ fontSize: '2rem', margin: 0 }}>{totalBill > 0 ? totalBill.toFixed(2) : '0.00'} zł</h3>
        </div>
        <PieChart className="gradient-text" size={48} style={{ opacity: 0.8 }} />
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Ile kto płaci:</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {userTotals.map(user => (
            <div key={user.id} style={{ 
              padding: '1rem', background: 'rgba(255, 255, 255, 0.02)', 
              borderRadius: '8px', border: '1px solid var(--glass-border)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: '1.1rem', margin: 0 }}>{user.name}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>
                  Wydatki: {user.itemsTotal.toFixed(2)} zł 
                  {user.sharedCost !== 0 && ` | Opłaty/Rabaty: ${user.sharedCost > 0 ? '+' : ''}${user.sharedCost.toFixed(2)} zł`}
                </p>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--accent-primary)' }}>
                {user.grandTotal > 0 ? user.grandTotal.toFixed(2) : '0.00'} zł
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Suma pozycji z paragonu:</span>
          <span>{totalItemsCost.toFixed(2)} zł</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Opłaty wspólne:</span>
          <span>+{totalSharedFees.toFixed(2)} zł</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Rabaty:</span>
          <span style={{ color: 'var(--success)' }}>-{totalDiscounts.toFixed(2)} zł</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '0.5rem', marginTop: '0.5rem', fontWeight: 'bold' }}>
          <span>Razem:</span>
          <span>{totalBill > 0 ? totalBill.toFixed(2) : '0.00'} zł</span>
        </div>
      </div>

    </div>
  );
};

export default Summary;
