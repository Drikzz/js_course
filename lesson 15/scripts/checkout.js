import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
// 15j
import { renderCheckoutHeader } from './checkout/checkoutHeader.js';

// 15j
export function renderAll() {
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
}

// only use renderAll if only all 3 renderFunctions are present
renderAll();