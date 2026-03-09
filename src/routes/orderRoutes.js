const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const {
  createOrder,
  getOrder,
  listOrders,
  updateOrder,
  deleteOrder,
} = require('../controllers/orderController');

// Todas as rotas de pedido exigem autenticação JWT
router.use(auth);

// POST /order — Cria um novo pedido
router.post('/', createOrder);

// GET /order/list — Lista todos os pedidos
// IMPORTANTE: esta rota deve vir antes de /:orderId para não ser capturada como parâmetro
router.get('/list', listOrders);

// GET /order/:orderId — Busca pedido por número
router.get('/:orderId', getOrder);

// PUT /order/:orderId — Atualiza pedido por número
router.put('/:orderId', updateOrder);

// DELETE /order/:orderId — Deleta pedido por número
router.delete('/:orderId', deleteOrder);

module.exports = router;
