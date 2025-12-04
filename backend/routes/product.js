const express = require('express');
const router = express.Router();

const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    createProductCategory,
    getAllCategory,
    getRandomProducts,
    searchProduct
} = require('../controllers/Product');

const {
    authMiddleware,
    isAdmin
} = require('../middlewares/auth');

// product category routes

router.post('/createCategory',authMiddleware,isAdmin,createProductCategory);
router.get('/getCategory', getAllCategory);

router.get("/random", getRandomProducts);
router.get("/random/:id", getRandomProducts);


router.post('/create',authMiddleware,isAdmin,createProduct);
router.put('/update/:id',authMiddleware,isAdmin,updateProduct);
router.delete('/delete/:id',authMiddleware,isAdmin,deleteProduct);


// product routes
router.get('/search',searchProduct)
router.get('/',getAllProducts);
router.get('/:id',getProductById)




module.exports = router;