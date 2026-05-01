import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { body, param } from "express-validator";
import { handleInputErrors } from "../middleware/validation";
import { RegionController } from "../controllers/RegionController";

const router = Router()

router.post('/',
    authenticate,
    body('name')
        .notEmpty().withMessage('Region name is required'),
    body('code')
        .notEmpty().withMessage('Region code is required'),
    body('deliveryFee')
        .notEmpty().withMessage('Region delivery fee is required'),
    handleInputErrors,
    RegionController.createRegion
)

router.get('/', RegionController.getRegions)

router.get('/:id',
     authenticate, 
     param('id').isMongoId().withMessage('Invalid Id'),
     RegionController.getRegionById
)

router.put('/:id',
    param('id').isMongoId().withMessage('Invalid Id'),
    authenticate,
    body('name')
        .notEmpty().withMessage('Region name is required'),
    body('code')
        .notEmpty().withMessage('Region code is required'),
    body('deliveryFee')
        .notEmpty().withMessage('Region delivery fee is required'),
    handleInputErrors,
    RegionController.updateRegion
)

router.delete('/:id',
    authenticate,
    param('id').isMongoId().withMessage('Invalid Id'),
    handleInputErrors,
    RegionController.deleteRegion
)

export default router