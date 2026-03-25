import mongoose, { Document, Schema } from 'mongoose';

export interface IExpenseItem {
  id: string;
  name: string;
  amount: number;
  assignedUsers: string[];
}

export interface ISharedFee {
  id: string;
  name: string;
  amount: number;
}

export interface IBill extends Document {
  groupId: mongoose.Types.ObjectId;
  title: string;
  date: Date;
  items: IExpenseItem[];
  sharedFees: ISharedFee[];
  discounts: ISharedFee[];
}

const BillSchema: Schema = new Schema({
  groupId: { type: Schema.Types.ObjectId, ref: 'Group', required: true },
  title: { type: String, required: true },
  date: { type: Date, default: Date.now },
  items: [{
    id: { type: String },
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    assignedUsers: [{ type: String }]
  }],
  sharedFees: [{
    id: { type: String },
    name: { type: String, required: true },
    amount: { type: Number, required: true }
  }],
  discounts: [{
    id: { type: String },
    name: { type: String, required: true },
    amount: { type: Number, required: true }
  }]
}, { timestamps: true });

export default mongoose.model<IBill>('Bill', BillSchema);
