import { useState, useEffect } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';

export default function PriceChecker() {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  const handleCalculate = (data) => {
    setProduct(data);
  };

  const handleReset = () => {
    setProduct(null);
  };

  return (
    <div>
      <h1>Price Checker</h1>
      <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
      {product && <BillingDetails product={product} />}
    </div>
  );
}
