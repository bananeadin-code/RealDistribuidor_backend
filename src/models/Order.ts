import mongoose, { Document, Schema, Types } from "mongoose"

export type ProductCartData = {
  _id: string
  productName: string
  price: number
  quantity: number
}

export interface IOrder extends Document {
    productName: string
    contact: string
    region: string
    address: string
    products: ProductCartData[]
    fee: number
    total: number
}

const productCartSchema: Schema = new Schema({
    _id: {
        type: Types.ObjectId
    },
    productName: {
        type: String
    },
    price: {
        type: Number
    },
    quantity: {
        type: Number
    }
    
})

const OrderSchema: Schema = new Schema({
    clientName: {
        type: String,
        required: true
    },
    contact: {
        type: String,
        required: true
    },
    region: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    products: {
        type: [
            productCartSchema
        ],
        required: true
    },
    fee: {
        type: Number,
        required: true
    },
    total: {
        type: Number,
        required: true
    }
}, {timestamps: true})

const Order = mongoose.model<IOrder>('Order', OrderSchema)

export default Order