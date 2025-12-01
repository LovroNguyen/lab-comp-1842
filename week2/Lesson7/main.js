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
        { id: 1, color: 'green', image: './assets/images/socks_green.jpg', quantity: 100 },
        { id: 2, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0 }
      ],
      selectedVariant: 'green',
      cart: 0
    }
  },
  methods: {
    updateImage(variant) {
      this.inStock = variant.quantity
      this.selectedVariant = variant.color
     // Switch to "out of stock" image if quantity is 0
      if (this.inStock === 0) {
        this.image = './assets/images/Out_of_Stock.jpg'
      } else {
        this.image = variant.image
      }
    },
    addToCart() {
      if (this.inStock > 0) this.cart++
    },
    removeFromCart() {
      if (this.cart > 0) this.cart--
    }
  }
})
