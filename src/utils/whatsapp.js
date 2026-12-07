import store from '../config/store'

function formatRupiah(amount) {
  return `Rp${Math.round(amount).toLocaleString('id-ID')}`
}

function formatQuantity(quantity) {
  return Number.isInteger(quantity) ? quantity : quantity.toLocaleString('id-ID')
}

export function createWhatsAppMessage(items) {
  const orderLines = items.map((item, index) => {
    const subtotal = Math.round(item.price * item.quantity)
    return `${index + 1}. ${item.name} - ${formatQuantity(item.quantity)} ${item.unit} (${formatRupiah(subtotal)})`
  })
  const total = items.reduce((sum, item) => sum + Math.round(item.price * item.quantity), 0)

  return `Halo CAU Fishing, saya ingin memesan:\n\n${orderLines.join('\n')}\n\nTotal: ${formatRupiah(total)}\n\nTerima kasih.`
}

export function createWhatsAppLink(items) {
  return `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(createWhatsAppMessage(items))}`
}
