import mongoose, { Document, Schema } from 'mongoose';

export interface IMember {
  id: string; // We'll keep the UUIDs for simplicity on the frontend matching
  name: string;
}

export interface IGroup extends Document {
  name: string;
  members: IMember[];
}

const GroupSchema: Schema = new Schema({
  name: { type: String, required: true },
  members: [{
    id: { type: String, required: true },
    name: { type: String, required: true }
  }]
}, { timestamps: true });

export default mongoose.model<IGroup>('Group', GroupSchema);
