<template>
  <section class="product aura-surface aura-soft-emerald">
    <div class="container">
      <div class="row">
        <div class="col-xl-3 col-lg-4 col-md-12">
          <div class="sidebar-wrapper style2">
            <!--Start single sidebar-->
            <div class="single-sidebar single-sidebar--search wow fadeInUp animated" data-wow-delay="0.1s" data-wow-duration="1200ms" style="visibility: visible; animation-duration: 1200ms; animation-delay: 0.1s; animation-name: fadeInUp;">
              <div class="sidebar-search-box">
                <form class="search-form" @submit.prevent="handleSearch">
                  <input v-model="searchQuery" placeholder="Buscar productos..." type="text">
                  <button type="submit" aria-label="Buscar"><i class="icon-magnifying-glass" aria-hidden="true"></i></button>
                </form>
              </div>
            </div>
            <!--End single sidebar-->
            <!--Start sidebar categories Box-->
            <div class="single-sidebar wow fadeInUp animated" data-wow-delay="0.3s" data-wow-duration="1200ms" style="visibility: visible; animation-duration: 1200ms; animation-delay: 0.3s; animation-name: fadeInUp;">
              <div class="categories-box">
                <div class="title">
                  <h3>Categorías</h3>
                </div>
                <ul class="categories clearfix">
                  <li :class="{ active: selectedCategory === null }">
                    <a href="#" @click.prevent="selectedCategory = null">Todas las categorías</a>
                  </li>
                  <li v-for="category in categories" :key="category.id" :class="{ active: selectedCategory === category.id }">
                    <a href="#" @click.prevent="filterByCategory(category.id)">{{ category.name }}</a>
                  </li>
                </ul>
              </div>
            </div>
            <!--End sidebar categories Box-->
            <!--Start single sidebar-->
            <div class="single-sidebar wow fadeInUp animated" data-wow-delay="0.5s" data-wow-duration="1200ms" style="visibility: visible; animation-duration: 1200ms; animation-delay: 0.5s; animation-name: fadeInUp;">
              <div class="top_sellers">
                <div class="title">
                  <h3>Productos Destacados</h3>
                </div>
                <ul class="top-products">
                  <li v-for="product in topProducts" :key="product.id">
                    <div class="product_item">
                      <div class="img-box">
                        <img :src="product.image" :alt="product.name">
                        <div class="overlay-content">
                          <nuxt-link :to="`/producto/${product.slug}`"><i class="fa fa-link" aria-hidden="true"></i></nuxt-link>
                        </div>
                      </div>
                      <div class="title-box">
                        <h4><nuxt-link :to="`/producto/${product.slug}`">{{ product.shortName || product.name }}</nuxt-link></h4>
                        <div class="value">${{ formatAmount(product.price) }} {{ product.currency }}</div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <!--End single sidebar-->

          </div>
        </div>
        <!--End Sidebar Wrapper-->
        <div class="col-xl-9 col-lg-8 col-md-12">
          <div class="product-items">
            <div class="row">
              <div class="col-xl-12">
                <div class="showing-result-shorting">
                  <div class="left">
                    <div class="showing">
                      <p>Mostrando {{ filteredProducts.length }} de {{ totalProducts }} Productos</p>
                    </div>
                  </div>
                  <div class="right">
                    <div class="shorting">
                      <div class="dropdown shorting bootstrap-select" style="width: 100%;">
                        <select v-model="sortOrder" class="selectpicker" data-width="100%" @change="handleSort">
                          <option value="default">Ordenar por defecto</option>
                          <option value="price-asc">Precio: Menor a Mayor</option>
                          <option value="price-desc">Precio: Mayor a Menor</option>
                          <option value="name-asc">Nombre: A a Z</option>
                          <option value="name-desc">Nombre: Z a A</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="all_products">
              <div v-if="displayProducts.length" class="row">
                <div v-for="product in displayProducts" :key="product.id" class="col-xl-4 col-lg-6 col-md-6">
                  <div class="all_products_single text-center">
                    <div class="all_product_item_image">
                      <img :src="product.image" :alt="product.name">
                      <div class="all_product_hover">
                        <div class="all_product_icon">
                          <nuxt-link :to="`/producto/${product.slug}`" :aria-label="`Ver ${product.shortName || product.name}`"><span class="icon-shopping-cart"></span></nuxt-link>
                        </div>
                      </div>
                    </div>
                    <div class="all_product_body">
                      <h4><nuxt-link :to="`/producto/${product.slug}`">{{ product.shortName || product.name }}</nuxt-link></h4>
                      <p class="product-price">${{ formatAmount(product.price) }} {{ product.currency }}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="shop-empty-state text-center">
                <p>No encontramos productos con esos filtros.</p>
                <button type="button" class="thm-btn" @click="searchQuery = ''; selectedCategory = null">
                  Ver todos los productos
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { formatAmount } from '~/utils/format'

const searchQuery = ref('')
const selectedCategory = ref(null)
const sortOrder = ref('default')

// Cargar productos desde la API (respaldada por la base de datos)
const productsData = ref(null)

const loadProducts = async () => {
  try {
    productsData.value = await $fetch('/api/products')
  } catch (error) {
    console.error('Error loading products:', error)
    productsData.value = { products: [], categories: [], metadata: {} }
  }
}

await loadProducts()

// Computed properties
const allProducts = computed(() => {
  if (!productsData.value) return []
  // Mostrar todos los productos en la lista principal
  return productsData.value.products || []
})

const topProducts = computed(() => {
  if (!productsData.value) return []
  return productsData.value.products.filter(p => p.topProduct === true)
})

const categories = computed(() => {
  if (!productsData.value) return []
  return productsData.value.categories || []
})

const totalProducts = computed(() => {
  if (!productsData.value) return 0
  return productsData.value.products?.length || 0
})

const filteredProducts = computed(() => {
  let products = [...allProducts.value]

  // Filter by search query. `description` es opcional en la base de datos, así
  // que se normaliza antes de comparar para no romper la búsqueda.
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    products = products.filter(p =>
      String(p.name ?? '').toLowerCase().includes(query) ||
      String(p.description ?? '').toLowerCase().includes(query)
    )
  }

  // Filter by category
  if (selectedCategory.value) {
    products = products.filter(p => p.category === selectedCategory.value)
  }

  return products
})

const displayProducts = computed(() => {
  let products = [...filteredProducts.value]

  // Apply sorting
  switch (sortOrder.value) {
    case 'price-asc':
      products.sort((a, b) => Number(a.price) - Number(b.price))
      break
    case 'price-desc':
      products.sort((a, b) => Number(b.price) - Number(a.price))
      break
    case 'name-asc':
      products.sort((a, b) => String(a.name ?? '').localeCompare(String(b.name ?? '')))
      break
    case 'name-desc':
      products.sort((a, b) => String(b.name ?? '').localeCompare(String(a.name ?? '')))
      break
    default:
      // Default sorting by ID
      products.sort((a, b) => a.id - b.id)
  }

  return products
})

// Methods
const handleSearch = () => {
  // Search is handled by computed property
}

const filterByCategory = (categoryId) => {
  if (selectedCategory.value === categoryId) {
    selectedCategory.value = null // Toggle off if clicked again
  } else {
    selectedCategory.value = categoryId
  }
}

const handleSort = () => {
  // Sorting is handled by computed property
}
</script>

<style scoped>
.categories a {
  cursor: pointer;
}
</style>
