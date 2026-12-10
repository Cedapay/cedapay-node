# @cedapay/node
```js
const { Cedapay } = require("@cedapay/node");
const cedapay = new Cedapay(process.env.CEDAPAY_SECRET_KEY); // sk_test_… while testing
const payment = await cedapay.createPayment({ amount: 1000, currency: "USD", reference: "order_123" });
// save payment.id, then confirm with getPayment or signed webhooks — never trust redirect URLs
```
Docs: https://cedapay.com/api-docs
