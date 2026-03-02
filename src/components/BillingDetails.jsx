export default function BillingDetails({ product }) {
  const total = product.quantity * product.unitPrice;
  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem' }}>
      <h2>Billing Details</h2>
      <p>
        <strong>Product:</strong> {product.name}
      </p>
      <p>
        <strong>Quantity:</strong> {product.quantity}
      </p>
      <p>
        <strong>Unit Price:</strong> {product.unitPrice}
      </p>
      <p>
        <strong>Total:</strong> {total}
      </p>
    </div>
  );
}
