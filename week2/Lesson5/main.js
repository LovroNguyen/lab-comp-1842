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
    }
  }
})
