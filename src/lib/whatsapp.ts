export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
}

const WHATSAPP_PHONE = '254705925800';

export const whatsappUtils = {
  createOrderMessage: (product: { name: string; price: number }, options: { quantity: number; color?: string; size?: string }): string => {
    const itemDescription = [
      product.name,
      options.color && `(${options.color})`,
      options.size && `(${options.size})`
    ].filter(Boolean).join(' ');

    const total = product.price * options.quantity;

    return `Hello, I'm interested in buying:\n\n${itemDescription}\nQuantity: ${options.quantity}\nPrice: KES ${product.price.toLocaleString()}\nTotal: KES ${total.toLocaleString()}`;
  },

  createCartMessage: (items: CartItem[]): string => {
    const itemsList = items
      .map((item, index) => {
        const itemDescription = [
          item.name,
          item.color && `(${item.color})`,
          item.size && `(${item.size})`
        ].filter(Boolean).join(' ');

        return `${index + 1}. ${itemDescription}\n   Qty: ${item.quantity} x KES ${item.price.toLocaleString()} = KES ${(item.price * item.quantity).toLocaleString()}`;
      })
      .join('\n\n');

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return `Hello, I'd like to place an order:\n\n${itemsList}\n\n━━━━━━━━━━━━━━━━━━\nTotal: KES ${total.toLocaleString()}`;
  },

  generateWhatsAppLink: (message: string): string => {
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  },

  sendOrderMessage: (message: string): void => {
    const link = whatsappUtils.generateWhatsAppLink(message);
    window.open(link, '_blank');
  },

  sendProductOrder: (product: { name: string; price: number }, options: { quantity: number; color?: string; size?: string }): void => {
    const message = whatsappUtils.createOrderMessage(product, options);
    whatsappUtils.sendOrderMessage(message);
  },

  sendCartCheckout: (items: CartItem[]): void => {
    const message = whatsappUtils.createCartMessage(items);
    whatsappUtils.sendOrderMessage(message);
  }
};
