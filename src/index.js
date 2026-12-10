const BASE = "https://api.cedapay.com/functions/v1";
class Cedapay {
  constructor(secretKey, { baseUrl = BASE } = {}) { if (!secretKey) throw new Error("Cedapay secret key required"); this.key = secretKey; this.base = baseUrl; }
  async request(path, { method = "POST", body, query } = {}) {
    const url = new URL(`${this.base}/${path}`); if (query) Object.entries(query).forEach(([k, v]) => url.searchParams.set(k, v));
    const res = await fetch(url, { method, headers: { "x-api-key": this.key, "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    const data = await res.json().catch(() => ({})); if (!res.ok) { const e = new Error(data.error || `HTTP ${res.status}`); e.status = res.status; e.data = data; throw e; } return data;
  }
  /** Store the returned top-level `id` (payment id). */
  createPayment(params) { return this.request("create-payment", { body: params }); }
  getPayment(paymentId) { return this.request("get-payment-status", { method: "GET", query: { payment_id: paymentId } }); }
}
module.exports = { Cedapay };
