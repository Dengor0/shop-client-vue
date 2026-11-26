import { createStore } from 'vuex'
import axios from 'axios'

const API_URL = 'http://localhost:8080/api'

export default createStore({
  state: {
    products: [
      { id: 1, name: 'Ноутбук Ultrabook Pro 16', category: 'Ноутбуки', price: 45999, inStock: true },
      { id: 2, name: 'Смартфон Galaxy S25 Ultra', category: 'Смартфони', price: 44999, inStock: true },
      { id: 3, name: 'Монітор 27" 4K IPS', category: 'Периферія', price: 16499, inStock: true }
    ],
    orders: [
      { id: 101, productName: 'Ноутбук Ultrabook Pro 16', price: 45999, paid: true },
      { id: 102, productName: 'Смартфон Galaxy S25 Ultra', price: 44999, paid: false },
      { id: 103, productName: 'Монітор 27" 4K IPS', price: 16499, paid: true }
    ],
    debtors: [
      { id: 1, clientName: 'Коваленко А.В.', debt: 12400, overdueDays: 14, blacklisted: true },
      { id: 2, clientName: 'Мельник О.П.', debt: 8950, overdueDays: 9, blacklisted: false }
    ]
  },
  getters: {
    allProducts: (state) => state.products,
    allOrders: (state) => state.orders,
    unpaidOrdersCount: (state) => state.orders.filter(o => !o.paid).length,
    allDebtors: (state) => state.debtors
  },
  mutations: {
    SET_PRODUCTS(state, products) {
      state.products = products
    },
    ADD_PRODUCT(state, product) {
      state.products.push(product)
    },
    ADD_ORDER(state, order) {
      state.orders.push(order)
    },
    MARK_ORDER_PAID(state, orderId) {
      const target = state.orders.find(o => o.id === orderId)
      if (target) {
        target.paid = true
      }
    },
    ADD_TO_BLACKLIST(state, debtorId) {
      const debtor = state.debtors.find(d => d.id === debtorId)
      if (debtor) {
        debtor.blacklisted = true
      }
    }
  },
  actions: {
    async fetchProducts({ commit }) {
      try {
        const response = await axios.get(`${API_URL}/products`)
        if (Array.isArray(response.data) && response.data.length > 0) {
          commit('SET_PRODUCTS', response.data)
        }
      } catch (e) {
        // Fallback на локальний стан, якщо бекенд ще не запущено
      }
    },
    async createProduct({ commit, state }, payload) {
      const newProduct = {
        id: state.products.length + 1,
        name: payload.name,
        category: payload.category,
        price: Number(payload.price),
        inStock: true
      }
      try {
        await axios.post(`${API_URL}/products`, newProduct)
      } catch (e) {
        // Локальне оновлення стану
      }
      commit('ADD_PRODUCT', newProduct)
    },
    async createOrder({ commit, state }, product) {
      const newOrder = {
        id: 100 + state.orders.length + 1,
        productName: product.name,
        price: product.price,
        paid: false
      }
      try {
        await axios.post(`${API_URL}/orders`, newOrder)
      } catch (e) {
        // Локальне оновлення стану
      }
      commit('ADD_ORDER', newOrder)
    },
    async payOrder({ commit }, orderId) {
      try {
        await axios.put(`${API_URL}/orders/${orderId}/pay`)
      } catch (e) {
        // Локальне оновлення стану
      }
      commit('MARK_ORDER_PAID', orderId)
    },
    async addToBlacklist({ commit }, debtorId) {
      try {
        await axios.post(`${API_URL}/blacklist/${debtorId}`)
      } catch (e) {
        // Локальне оновлення стану
      }
      commit('ADD_TO_BLACKLIST', debtorId)
    }
  }
})
