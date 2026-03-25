import React, { useState } from 'react';
import { useStore } from '../store';
import { Plus, Trash2, Receipt, Percent, Truck } from 'lucide-react';

const ExpenseManager: React.FC = () => {
  const { 
    currentGroup, 
    draftItems: items, draftSharedFees: sharedFees, draftDiscounts: discounts,
    addDraftItem: addItem, removeDraftItem: removeItem, 
    addDraftFee: addSharedFee, removeDraftFee: removeSharedFee, 
    addDraftDiscount: addDiscount, removeDraftDiscount: removeDiscount 
  } = useStore();

  const users = currentGroup?.members || [];

  const [itemName, setItemName] = useState('');
  const [itemAmount, setItemAmount] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const [feeName, setFeeName] = useState('');
  const [feeAmount, setFeeAmount] = useState('');

  const [discountName, setDiscountName] = useState('');
  const [discountAmount, setDiscountAmount] = useState('');

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemName && itemAmount && selectedUsers.length > 0) {
      addItem({
        name: itemName,
        amount: parseFloat(itemAmount),
        assignedUsers: selectedUsers
      });
      setItemName('');
      setItemAmount('');
      setSelectedUsers([]);
    }
  };

  const handleAddFee = (e: React.FormEvent) => {
    e.preventDefault();
    if (feeName && feeAmount) {
      addSharedFee({
        name: feeName,
        amount: parseFloat(feeAmount)
      });
      setFeeName('');
      setFeeAmount('');
    }
  };

  const handleAddDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountName && discountAmount) {
      addDiscount({
        name: discountName,
        amount: parseFloat(discountAmount)
      });
      setDiscountName('');
      setDiscountAmount('');
    }
  };

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  if (users.length === 0) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
        <p>Najpierw dodaj osoby do grupy w zakładce "Osoby".</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* 1. Items */}
      <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <Receipt className="gradient-text" size={24} />
          <h2>Wydatki (Pozycje z paragonu)</h2>
        </div>

        <form onSubmit={handleAddItem} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <input 
              type="text" className="input-field" placeholder="Nazwa np. Pizza Margarita" required
              value={itemName} onChange={e => setItemName(e.target.value)}
              style={{ flex: 2 }}
            />
            <input 
              type="number" className="input-field" placeholder="Kwota zł" required min="0" step="0.01"
              value={itemAmount} onChange={e => setItemAmount(e.target.value)}
              style={{ flex: 1 }}
            />
          </div>
          
          <div style={{ marginTop: '0.5rem' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Przypisz do osób:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {users.map(user => {
                const isSelected = selectedUsers.includes(user.id);
                return (
                  <button
                    key={user.id} type="button"
                    onClick={() => toggleUserSelection(user.id)}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      border: `1px solid ${isSelected ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                      background: isSelected ? 'rgba(139, 92, 246, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                      color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                      transition: 'all 0.2s'
                    }}
                  >
                    {user.name}
                  </button>
                );
              })}
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }} disabled={selectedUsers.length === 0 || !itemName || !itemAmount}>
            <Plus size={18} /> Dodaj pozycję
          </button>
        </form>

        {items.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {items.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                <div>
                  <div style={{ fontWeight: 500 }}>{item.name} <span style={{ color: 'var(--accent-primary)', marginLeft: '0.5rem' }}>{item.amount.toFixed(2)} zł</span></div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Dla: {item.assignedUsers.map(id => users.find(u => u.id === id)?.name).join(', ')}
                  </div>
                </div>
                <button onClick={() => removeItem(item.id)} className="btn-danger"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Shared Fees */}
      <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <Truck className="gradient-text" size={24} />
          <h2>Opłaty wspólne (np. dostawa)</h2>
        </div>

        <form onSubmit={handleAddFee} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <input type="text" className="input-field" placeholder="Nazwa np. Dostawa" value={feeName} onChange={e => setFeeName(e.target.value)} required />
          <input type="number" className="input-field" placeholder="Kwota zł" value={feeAmount} onChange={e => setFeeAmount(e.target.value)} required min="0" step="0.01" style={{ width: '120px' }} />
          <button type="submit" className="btn-primary"><Plus size={18} /></button>
        </form>

        {sharedFees.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {sharedFees.map(fee => (
              <div key={fee.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                <span>{fee.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontWeight: 500 }}>{fee.amount.toFixed(2)} zł</span>
                  <button onClick={() => removeSharedFee(fee.id)} className="btn-danger"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Discounts */}
      <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <Percent className="gradient-text" size={24} />
          <h2>Rabaty</h2>
        </div>

        <form onSubmit={handleAddDiscount} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <input type="text" className="input-field" placeholder="Nazwa np. Kod zniżkowy -20zł" value={discountName} onChange={e => setDiscountName(e.target.value)} required />
          <input type="number" className="input-field" placeholder="Kwota zł" value={discountAmount} onChange={e => setDiscountAmount(e.target.value)} required min="0" step="0.01" style={{ width: '120px' }} />
          <button type="submit" className="btn-primary"><Plus size={18} /></button>
        </form>

        {discounts.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {discounts.map(discount => (
              <div key={discount.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                <span>{discount.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontWeight: 500, color: 'var(--success)' }}>-{discount.amount.toFixed(2)} zł</span>
                  <button onClick={() => removeDiscount(discount.id)} className="btn-danger"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
    </div>
  );
};

export default ExpenseManager;
