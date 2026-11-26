<template>
  <div id="app" class="min-vh-100 d-flex flex-column">
    <NavbarMenu />
    <main class="container my-4 flex-grow-1">
      <router-view />
    </main>
    <footer class="bg-dark text-light py-3 text-center small">
      <div class="container">
        Система «Інтернет-магазин» • Лабораторна робота №6 • Виконав: Горін Денис (ІН-404)
      </div>
    </footer>
  </div>
</template>

<script>
import NavbarMenu from './components/NavbarMenu.vue'

export default {
  name: 'App',
  components: {
    NavbarMenu
  },
  created() {
    this.$store.dispatch('fetchProducts')
  }
}
</script>
