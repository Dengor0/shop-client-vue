<template>
  <div>
    <h3 class="fw-bold mb-3">Замовлення клієнта та оплата рахунків</h3>

    <div class="card shadow-sm">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th>№ Замовлення</th>
              <th>Найменування товару</th>
              <th>Сума до сплати</th>
              <th>Статус оплати</th>
              <th>Дія</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id">
              <td class="fw-semibold">#{{ order.id }}</td>
              <td>{{ order.productName }}</td>
              <td>{{ order.price.toLocaleString('uk-UA') }} грн</td>
              <td>
                <span v-if="order.paid" class="badge bg-success">Оплачено</span>
                <span v-else class="badge bg-warning text-dark">Очікує оплати</span>
              </td>
              <td>
                <button
                  v-if="!order.paid"
                  class="btn btn-dark btn-sm"
                  @click="pay(order.id)"
                >
                  Оплатити
                </button>
                <span v-else class="text-muted small">Чек сформовано</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrdersView',
  computed: {
    orders() {
      return this.$store.getters.allOrders
    }
  },
  methods: {
    async pay(orderId) {
      await this.$store.dispatch('payOrder', orderId)
    }
  }
}
</script>
