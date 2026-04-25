const mongoose = require('mongoose');


const orderItemsSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  }
});

const OrderSchema = new mongoose.Schema({
userId:{
  type: mongoose.Schema.Types.ObjectId,
  ref: 'User',
  required: true
},
status: {
  type: String,
  enum: ['pending', 'shipped', 'delivered', 'cancelled'],
  default: 'pending'
},
products: [orderItemsSchema],
totalAmount: {
  type: Number,
  required: true
},
});

const Order = mongoose.model('Order', OrderSchema);
