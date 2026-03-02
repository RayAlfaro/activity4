import { useState } from 'react';

export default function ProductDetails({ onCalculate, onReset }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');

  const handleCalculate = () => {
    if (name && quantity && unitPrice) {
      onCalculate({
        name,
        quantity: Number(quantity),
        unitPrice: Number(unitPrice),
      });
    }
  };

  const handleReset = () => {
    setName('');
    setQuantity('');
    setUnitPrice('');
    onReset();
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      <h2>Product Details</h2>
      <div>
        <label>
          Product Name:{' '}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Quantity:{' '}
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Unit Price:{' '}
          <input
            type="number"
            value={unitPrice}
            onChange={(e) => setUnitPrice(e.target.value)}
          />
        </label>
      </div>
      <button onClick={handleCalculate} style={{ marginRight: '0.5rem' }}>
        Calculate
      </button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
