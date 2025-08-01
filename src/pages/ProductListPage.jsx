import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/productSlice';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Cart from '../components/Cart';

const ProductListPage = () => {
  const dispatch = useDispatch();
  const { filteredItems, loading, error } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="product-list-page">
      <header className="header">
        <h1>Product Store</h1>
        <div className="header-controls">
          <SearchBar />
          <Cart />
        </div>
      </header>
      
      <div className="products-grid">
        {filteredItems.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="no-products">No products found</div>
      )}
    </div>
  );
};

export default ProductListPage;
