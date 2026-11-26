<template>
  <div>
    <div class="p-4 mb-4 bg-white border rounded-3 shadow-sm">
      <h2 class="fw-bold mb-2">Інформаційна система «Інтернет-магазин» (Тема №9)</h2>
      <p class="text-muted mb-0">
        Клієнтський вебзастосунок розроблено на фреймворці <strong>Vue CLI</strong> із використанням
        <strong>Vue Router 4</strong>, <strong>Vuex</strong>, <strong>Axios</strong> та <strong>Bootstrap 5</strong>.
      </p>
    </div>

    <div class="row g-3">
      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h6 class="text-muted">Товарів у каталозі</h6>
            <h3 class="fw-bold">{{ productsCount }} поз.</h3>
            <span class="text-success small">Актуальний асортимент</span>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h6 class="text-muted">Активні замовлення</h6>
            <h3 class="fw-bold">{{ ordersCount }} зам.</h3>
            <span class="text-warning small">Очікують оплати: {{ unpaidCount }}</span>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h6 class="text-muted">Статус клієнта</h6>
            <h3 class="fw-bold">Активний</h3>
            <span class="text-success small">Відсутній у «чорному списку»</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  computed: {
    productsCount() {
      return this.$store.getters.allProducts.length
    },
    ordersCount() {
      return this.$store.getters.allOrders.length
    },
    unpaidCount() {
      return this.$store.getters.unpaidOrdersCount
    }
  }
}
</script>
