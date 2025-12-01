const app = Vue.createApp({
  data() {
    return {
      product: 'Socks',
      image: './assets/images/socks_green.jpg',
      inStock: 100,
      onSale: true,
      details: ['50% cotton', '30% wool', '20% polyester'],
      sizes: ['Small', 'Medium', 'Large', 'Extra Large'],
      description: 'Comfortable and stylish socks perfect for everyday wear.',
      url: 'https://www.example.com/socks',
      variants: [
        { id: 1, color: 'green', image: './assets/images/socks_green.jpg'},
        { id: 2, color: 'blue', image: './assets/images/socks_blue.jpg' }
      ],
      selectedVariant: 'green',
      cart: 0
    }
  },
  methods: {
    updateImage(variant) {
      this.image = variant.image
      this.selectedVariant = variant.color
    },
    addToCart() {
      this.cart++
    },
    removeFromCart() {
      if (this.cart > 0) this.cart--
    }
  }
})
