const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = {
  // Groups
  getGroups: async () => {
    const res = await fetch(`${API_URL}/groups`);
    return res.json();
  },
  createGroup: async (name: string, members: any[]) => {
    const res = await fetch(`${API_URL}/groups`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, members })
    });
    return res.json();
  },
  getGroup: async (id: string) => {
    const res = await fetch(`${API_URL}/groups/${id}`);
    return res.json();
  },
  updateGroup: async (id: string, name: string, members: any[]) => {
    const res = await fetch(`${API_URL}/groups/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, members })
    });
    return res.json();
  },

  // Bills
  getBills: async (groupId: string) => {
    const res = await fetch(`${API_URL}/groups/${groupId}/bills`);
    return res.json();
  },
  createBill: async (groupId: string, billData: any) => {
    const res = await fetch(`${API_URL}/groups/${groupId}/bills`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(billData)
    });
    return res.json();
  }
};
