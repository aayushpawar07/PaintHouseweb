export function buildWhatsAppUrl(whatsappNumber: string | undefined, message: string): string {
  const digits = (whatsappNumber || '').replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  if (!digits) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildProductEnquiryMessage(
  productName: string,
  brandName: string,
  selectedSize?: string
): string {
  const sizePart = selectedSize ? ` (${selectedSize})` : '';
  return `Hello Maa Paint House, I would like to enquire about *${productName}* by *${brandName}*${sizePart}. Could you please share availability and current pricing?`;
}

export function buildColourEnquiryMessage(colourName: string, colourCode: string, hexCode: string): string {
  return `Hello Maa Paint House, I liked the wall shade *${colourName}* (${colourCode} / ${hexCode}) on your Colour Visualizer. Could you help me choose the right paint and pack size?`;
}

export function buildCalculatorEnquiryMessage(
  areaSqFt: number,
  estimatedLitres: number,
  coats: number
): string {
  return `Hello Maa Paint House, I used your Paint Calculator for approx. ${areaSqFt.toFixed(0)} sq.ft (${coats} coats) and got an estimate of ${estimatedLitres.toFixed(1)} litres. Please recommend suitable paints and pricing.`;
}
