<template>
    <div class="product-display">
      <div class="product-container">
        <div class="product-image">
          <img :src="image">
        </div>
        <div class="product-info">
          <h1>{{ title }}</h1>
  
          <p v-if="inStock">In Stock</p>
          <p v-else>Out of Stock</p>

          <ul>
            <li v-for="detail in details" :key="detail">{{ detail }}</li>
          </ul>

          <div
            class="color-circle"
            v-for="(variant, index) in variants"
            :key="variant.id"
            @mouseover="updateVariant(index)"
            :style="{ backgroundColor: variant.color }"
          ></div>

        <p>Shipping: {{ shipping }}</p>

          <button 
            class="button" 
            :class="{ disabledButton: !inStock }" 
            :disabled="!inStock" 
            @click="addToCart">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
</template>
<script setup>
import { ref, computed } from 'vue'

// props
const props = defineProps({
  premium: {
    type: Boolean,
    required: true
  }
})

// ref 
const emit = defineEmits(['add-to-cart'])

const product = ref('Socks')
const brand = ref("Lovro's")
const details = ['50% cotton', '30% wool', '20% polyester']

const variants = ref([
  { id: 2234, color: 'green', image: '/images/socks_green.jpg', quantity: 50 },
  { id: 2235, color: 'blue',  image: '/images/socks_blue.jpg',  quantity: 0  },
])
const selectedVariant = ref(0)

// computed 
const title   = computed(() => `${brand.value} ${product.value}`)
const image   = computed(() => variants.value[selectedVariant.value].image)
const inStock = computed(() => variants.value[selectedVariant.value].quantity > 0)
const shipping = computed(() => (props.premium ? 'Free' : 2.99))

// methods 
function updateVariant(index) {
  selectedVariant.value = index
}

function addToCart() {
  const id = variants.value[selectedVariant.value].id
  emit('add-to-cart', id)
}

</script>