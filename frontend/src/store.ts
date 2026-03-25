import { create } from 'zustand';
import { api } from './api';
import { v4 as uuidv4 } from 'uuid';

export interface User {
  id: string;
  name: string;
}

export interface ExpenseItem {
  id: string;
  name: string;
  amount: number;
  assignedUsers: string[]; // User IDs
}

export interface SharedFee {
  id: string;
  name: string;
  amount: number;
}

export interface Group {
  _id: string;
  name: string;
  members: User[];
}

export interface Bill {
  _id: string;
  groupId: string;
  title: string;
  date: string;
  items: ExpenseItem[];
  sharedFees: SharedFee[];
  discounts: SharedFee[];
}

interface AppState {
  groups: Group[];
  currentGroup: Group | null;
  bills: Bill[];
  
  // Draft Bill State
  draftTitle: string;
  draftItems: ExpenseItem[];
  draftSharedFees: SharedFee[];
  draftDiscounts: SharedFee[];

  // Actions
  loadGroups: () => Promise<void>;
  createGroup: (name: string, members: string[]) => Promise<void>;
  setCurrentGroup: (groupId: string | null) => Promise<void>;
  
  // Draft Actions
  setDraftTitle: (title: string) => void;
  addDraftItem: (item: Omit<ExpenseItem, 'id'>) => void;
  removeDraftItem: (id: string) => void;
  addDraftFee: (fee: Omit<SharedFee, 'id'>) => void;
  removeDraftFee: (id: string) => void;
  addDraftDiscount: (discount: Omit<SharedFee, 'id'>) => void;
  removeDraftDiscount: (id: string) => void;
  resetDraft: () => void;
  
  // Submit Bill
  saveBill: () => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  groups: [],
  currentGroup: null,
  bills: [],

  draftTitle: '',
  draftItems: [],
  draftSharedFees: [],
  draftDiscounts: [],

  loadGroups: async () => {
    const data = await api.getGroups();
    set({ groups: data });
  },

  createGroup: async (name, memberNames) => {
    const members = memberNames.map(m => ({ id: uuidv4(), name: m }));
    const group = await api.createGroup(name, members);
    set(state => ({ groups: [group, ...state.groups] }));
  },

  setCurrentGroup: async (groupId) => {
    if (!groupId) {
      set({ currentGroup: null, bills: [] });
      return;
    }
    const group = get().groups.find(g => g._id === groupId);
    if (group) {
      set({ currentGroup: group });
      const bills = await api.getBills(groupId);
      set({ bills });
    }
  },

  setDraftTitle: (title) => set({ draftTitle: title }),
  
  addDraftItem: (item) => set(state => ({
    draftItems: [...state.draftItems, { ...item, id: uuidv4() }]
  })),
  removeDraftItem: (id) => set(state => ({
    draftItems: state.draftItems.filter(i => i.id !== id)
  })),

  addDraftFee: (fee) => set(state => ({
    draftSharedFees: [...state.draftSharedFees, { ...fee, id: uuidv4() }]
  })),
  removeDraftFee: (id) => set(state => ({
    draftSharedFees: state.draftSharedFees.filter(f => f.id !== id)
  })),

  addDraftDiscount: (discount) => set(state => ({
    draftDiscounts: [...state.draftDiscounts, { ...discount, id: uuidv4() }]
  })),
  removeDraftDiscount: (id) => set(state => ({
    draftDiscounts: state.draftDiscounts.filter(d => d.id !== id)
  })),

  resetDraft: () => set({
    draftTitle: '', draftItems: [], draftSharedFees: [], draftDiscounts: []
  }),

  saveBill: async () => {
    const state = get();
    if (!state.currentGroup) return;

    const billData = {
      title: state.draftTitle,
      items: state.draftItems,
      sharedFees: state.draftSharedFees,
      discounts: state.draftDiscounts
    };

    const newBill = await api.createBill(state.currentGroup._id, billData);
    set(state => ({ bills: [newBill, ...state.bills] }));
    state.resetDraft();
  }
}));
