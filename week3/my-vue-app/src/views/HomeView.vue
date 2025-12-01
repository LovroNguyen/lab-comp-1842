<script setup>
    import ProductDisplay from "@/components/ProductDisplay.vue"
    import { ref } from 'vue'
    import '@/assets/styles.css'

    const cart = ref([])
    const premium = ref(true)

    function updateCart(id) {
    cart.value.push(id)
    }
</script>

<template>  
    <div class="nav-bar"></div>

    <div class="cart">Cart({{ cart.length }})</div>

    <ProductDisplay @add-to-cart="updateCart" :premium="premium"/>

</template>
