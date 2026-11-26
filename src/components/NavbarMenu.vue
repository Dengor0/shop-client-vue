<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
    <div class="container">
      <router-link class="navbar-brand fw-bold" to="/">SHOP-SYSTEM</router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Перемкнути навігацію"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNavbar">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" active-class="active fw-semibold" to="/">
              Головна
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" active-class="active fw-semibold" to="/catalog">
              Каталог товарів
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" active-class="active fw-semibold" to="/orders">
              Мої замовлення
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" active-class="active fw-semibold" to="/admin">
              Адміністрування
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'NavbarMenu'
}
</script>
