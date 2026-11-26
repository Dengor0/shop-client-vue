<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3 class="fw-bold mb-0">Каталог товарів інтернет-магазину</h3>
      <span v-if="notification" class="badge bg-success fs-6">{{ notification }}</span>
    </div>

    <div class="row g-4">
      <div class="col-md-4" v-for="product in products" :key="product.id">
        <div class="card h-100 shadow-sm">
          <div class="bg-secondary-subtle text-secondary d-flex align-items-center justify-content-center" style="height: 150px;">
            <span>[Зображення товару]</span>
          </div>
          <div class="card-body d-flex flex-column">
            <h5 class="card-title fw-bold">{{ product.name }}</h5>
            <p class="text-muted small mb-2">Категорія: {{ product.category }}</p>
            <h4 class="fw-bold mt-auto">{{ product.price.toLocaleString('uk-UA') }} грн</h4>
            <p class="text-success small mb-3">В наявності</p>
            <button class="btn btn-dark w-100" @click="orderProduct(product)">
              Замовити товар
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CatalogView',
  data() {
    return {
      notification: ''
    }
  },
  computed: {
    products() {
      return this.$store.getters.allProducts
    }
  },
  methods: {
    async orderProduct(product) {
      await this.$store.dispatch('createOrder', product)
      this.notification = `Товар «${product.name}» додано до замовлень!`
      setTimeout(() => {
        this.notification = ''
      }, 3000)
    }
  }
}
</script>
