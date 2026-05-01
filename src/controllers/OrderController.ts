import type { Request, Response } from 'express'
import Order from '../models/Order'
import Product from '../models/Product'
import Region from '../models/Region'

export class OrderController {

    static createOrder = async (req: Request, res: Response) => {
        try {
            const order = new Order(req.body)
            const region = await Region.findOne({name: req.body.region})
            if(!region){
                const error = new Error('An error has ocurred')
                return res.status(500).json({error: error.message})
            }
            order.fee = region.deliveryFee
            order.total += order.fee
            await order.save()
            res.send('Order Created Successfully')
        } catch (error) {
            console.log(error)
        }
    }

    static getOrders = async (req: Request, res: Response) => {
        try {
            const orders = await Order.find()
            res.send(orders)
        } catch (error) {
            throw new Error('An error has ocurred')
        }
    }

    static deleteOrder = async (req: Request, res: Response) => {
        const { id } = req.params
        try {
            const order = await Order.findById(id)
            if(!order){
                const error = new Error("Order doesn't exists")
                return res.status(404).json({error: error.message})
            }
            for(const productInOrder of order.products){
                const productToQuitStock = await Product.findById(productInOrder._id.toString()) 
                productToQuitStock.stock -= productInOrder.quantity
                await productToQuitStock.save()
            }
            await order.deleteOne()
            res.send('Order Dispatched')
        } catch (error) {
            throw new Error('An error has ocurred')
        }
    }
}