import mongoose, { Schema, Document } from 'mongoose'

export interface IRegion extends Document {
    name: string
    code: string
    deliveryFee: number
}

const RegionSchema: Schema = new Schema({
    name: {
        type: String,
        required: true
    },
    code: {
        type: String,
        required: true
    },
    deliveryFee: {
        type: Number,
        required: true
    }
}, {timestamps: false})

const Region = mongoose.model<IRegion>('Region', RegionSchema)

export default Region