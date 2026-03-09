const Order = require('../models/Order');

// Função que faz o mapeamento dos campos recebidos para o formato do banco
const mapRequestToOrder = (body) => ({
  orderId: body.numeroPedido,
  value: body.valorTotal,
  creationDate: new Date(body.dataCriacao),
  items: body.items.map((item) => ({
    productId: Number(item.idItem),
    quantity: item.quantidadeItem,
    price: item.valorItem,
  })),
});

// POST /order — Cria um novo pedido
const createOrder = async (req, res) => {
  try {
    const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

    // Validação dos campos obrigatórios
    if (!numeroPedido || !valorTotal || !dataCriacao || !items) {
      return res.status(400).json({
        message: 'Campos obrigatórios: numeroPedido, valorTotal, dataCriacao, items',
      });
    }

    // Verifica se o pedido já existe
    const exists = await Order.findOne({ orderId: numeroPedido });
    if (exists) {
      return res.status(409).json({ message: `Pedido ${numeroPedido} já existe` });
    }

    // Mapeia e salva no banco
    const orderData = mapRequestToOrder(req.body);
    const order = await Order.create(orderData);

    return res.status(201).json({
      message: 'Pedido criado com sucesso',
      order,
    });
  } catch (error) {
    // Erros de validação do Mongoose
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Dados inválidos', error: error.message });
    }
    return res.status(500).json({ message: 'Erro interno do servidor', error: error.message });
  }
};

// GET /order/:orderId — Busca um pedido pelo número
const getOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId });
    if (!order) {
      return res.status(404).json({ message: `Pedido ${orderId} não encontrado` });
    }

    return res.status(200).json(order);
  } catch (error) {
    return res.status(500).json({ message: 'Erro interno do servidor', error: error.message });
  }
};

// GET /order/list — Lista todos os pedidos
const listOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ creationDate: -1 });

    return res.status(200).json({
      total: orders.length,
      orders,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Erro interno do servidor', error: error.message });
  }
};

// PUT /order/:orderId — Atualiza um pedido existente
const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId });
    if (!order) {
      return res.status(404).json({ message: `Pedido ${orderId} não encontrado` });
    }

    // Mapeia apenas os campos enviados no body
    const updateData = {};
    if (req.body.valorTotal !== undefined) updateData.value = req.body.valorTotal;
    if (req.body.dataCriacao !== undefined) updateData.creationDate = new Date(req.body.dataCriacao);
    if (req.body.items !== undefined) {
      updateData.items = req.body.items.map((item) => ({
        productId: Number(item.idItem),
        quantity: item.quantidadeItem,
        price: item.valorItem,
      }));
    }

    const updatedOrder = await Order.findOneAndUpdate(
      { orderId },
      updateData,
      { new: true, runValidators: true } // Retorna o documento atualizado e valida
    );

    return res.status(200).json({
      message: 'Pedido atualizado com sucesso',
      order: updatedOrder,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Dados inválidos', error: error.message });
    }
    return res.status(500).json({ message: 'Erro interno do servidor', error: error.message });
  }
};

// DELETE /order/:orderId — Remove um pedido
const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOneAndDelete({ orderId });
    if (!order) {
      return res.status(404).json({ message: `Pedido ${orderId} não encontrado` });
    }

    return res.status(200).json({ message: `Pedido ${orderId} deletado com sucesso` });
  } catch (error) {
    return res.status(500).json({ message: 'Erro interno do servidor', error: error.message });
  }
};

module.exports = { createOrder, getOrder, listOrders, updateOrder, deleteOrder };
