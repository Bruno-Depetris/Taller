const express = require('express');
const router = express.Router();
const repuestosController = require('../controller/repuestos.controller');

// GET /api/repuestos
router.get('/', repuestosController.getRepuestos);
router.get('/:id', repuestosController.getOnlyRepuesto)

router.put('/:id', repuestosController.putRepuesto);
router.delete('/:id', repuestosController.deleteRepuesto);  

router.post('/', repuestosController.postRepuesto);

module.exports = router;