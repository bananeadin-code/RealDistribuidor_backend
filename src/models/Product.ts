import mongoose, { Schema, Document } from 'mongoose'

export interface IProduct extends Document {
    productName: string
    price: number
    stock: number
    image: String | null
}

const ProductSchema: Schema = new Schema({
    productName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    stock: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        default: null
    }
}, {timestamps: false})

const Product = mongoose.model<IProduct>('Product', ProductSchema)

export default Product