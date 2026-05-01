import { Router } from "express"
import { body, param } from "express-validator"
import { handleInputErrors } from "../middleware/validation"
import { OrderController } from "../controllers/OrderController"
import { authenticate } from "../middleware/auth"


const router = Router()

router.post('/',
    body('clientName')
        .notEmpty().withMessage('Name is required'),
    body('contact')
        .notEmpty().withMessage('Contact info is required'),
    body('region')
        .notEmpty().withMessage('Region is required'),
    body('address')
        .notEmpty().withMessage('Address info is required'),
    handleInputErrors,
    OrderController.createOrder
)

router.get('/', authenticate, OrderController.getOrders)

router.delete('/:id', authenticate, 
    param('id').isMongoId().withMessage('Invalid Id'),
    handleInputErrors,
    OrderController.deleteOrder
)

export default router