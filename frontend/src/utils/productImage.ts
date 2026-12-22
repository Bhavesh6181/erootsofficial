const blockedCableImage = 'https://zbotic.in/wp-content/uploads/2023/05/384419-USB-to-Micro-USB-Cable-wire-1M-for-NodeMCU-4.jpg'

export const productImageUrl = (url: string) =>
  url === blockedCableImage ? '/images/usb-cable.jpg' : url

export const productImageFallback = '/images/product-placeholder.svg'
