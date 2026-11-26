<template>
  <div class="row g-4">
    <div class="col-md-6">
      <div class="card shadow-sm h-100">
        <div class="card-body">
          <h4 class="fw-bold mb-3">Додавання товару до каталогу</h4>
          <form @submit.prevent="submitProduct">
            <div class="mb-3">
              <label class="form-label">Назва товару</label>
              <input v-model="name" type="text" class="form-control" placeholder="Наприклад: Клавіатура Keychron K2" required />
            </div>
            <div class="mb-3">
              <label class="form-label">Категорія</label>
              <input v-model="category" type="text" class="form-control" placeholder="Периферія" required />
            </div>
            <div class="mb-3">
              <label class="form-label">Ціна (грн)</label>
              <input v-model.number="price" type="number" min="1" class="form-control" placeholder="4299" required />
            </div>
            <button type="submit" class="btn btn-dark w-100">Зберегти у каталог</button>
          </form>
          <div v-if="addedMsg" class="alert alert-success mt-3 py-2 mb-0 small">
            {{ addedMsg }}
          </div>
        </div>
      </div>
    </div>

    <div class="col-md-6">
      <div class="card shadow-sm h-100">
        <div class="card-body">
          <h4 class="fw-bold mb-3">«Чорний список» неплатників</h4>
          <div
            v-for="debtor in debtors"
            :key="debtor.id"
            class="border rounded p-3 mb-3 bg-light"
          >
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <h6 class="fw-bold mb-1">{{ debtor.clientName }}</h6>
                <p class="text-danger small mb-0">
                  Борг: {{ debtor.debt.toLocaleString('uk-UA') }} грн ({{ debtor.overdueDays }} дн. прострочення)
                </p>
              </div>
              <button
                class="btn btn-sm"
                :class="debtor.blacklisted ? 'btn-danger disabled' : 'btn-dark'"
                @click="blockDebtor(debtor.id)"
              >
                {{ debtor.blacklisted ? 'У чорному списку' : 'Занести до списку' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminView',
  data() {
    return {
      name: '',
      category: 'Периферія',
      price: null,
      addedMsg: ''
    }
  },
  computed: {
    debtors() {
      return this.$store.getters.allDebtors
    }
  },
  methods: {
    async submitProduct() {
      await this.$store.dispatch('createProduct', {
        name: this.name,
        category: this.category,
        price: this.price
      })
      this.addedMsg = `Товар «${this.name}» успішно додано до каталогу!`
      this.name = ''
      this.price = null
      setTimeout(() => {
        this.addedMsg = ''
      }, 3000)
    },
    async blockDebtor(debtorId) {
      await this.$store.dispatch('addToBlacklist', debtorId)
    }
  }
}
</script>
