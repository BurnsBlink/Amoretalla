import React, { useState, useMemo, useEffect } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { products } from '../product/Data';
import { getImageUrl } from '../util/imageUtils';

function Collection() {
  const { collection: urlCollection } = useParams();
  const location = useLocation();
  const [selectedCollection, setSelectedCollection] = useState('romance');
  const [hoveredProductId, setHoveredProductId] = useState(null);

  // Ready for future collections / brands
  const collections = useMemo(() => ['romance'], []);

  useEffect(() => {
    if (urlCollection && collections.includes(urlCollection)) {
      setSelectedCollection(urlCollection);
    }
  }, [urlCollection, location.pathname, collections]);

  const collectionTitles = {
    romance: 'Romance',
  };

  const renderCollectionTitle = (collection) =>
    collectionTitles[collection] || collection;

  // Filter by brand + collection so future labels are easy
  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          product.brand === 'bridal' &&
          product.collection === selectedCollection
      ),
    [selectedCollection]
  );

  return (
    <div className="pageBody">
      <div className="container collection-container">
        <nav
          className="collection-menu"
          role="navigation"
          aria-label="Collection menu"
        >
          <h3 className="menu-title">Collections</h3>
          <ul className="menu-list">
            {collections.map((collection) => (
              <li
                key={collection}
                className={`menu-item ${
                  selectedCollection === collection ? 'active' : ''
                }`}
                onClick={() => setSelectedCollection(collection)}
                role="button"
                tabIndex={0}
                aria-current={
                  selectedCollection === collection ? 'page' : undefined
                }
                onKeyDown={(e) =>
                  e.key === 'Enter' && setSelectedCollection(collection)
                }
              >
                <Link
                  to={`/collections/${collection}`}
                  className={`custom-link ${
                    selectedCollection === collection ? 'active' : ''
                  }`}
                >
                  {renderCollectionTitle(collection)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="collection-content">
          <h3 className="mainTitleText">
            {renderCollectionTitle(selectedCollection)}
          </h3>
          <div className="collection-grid">
            {filteredProducts.length ? (
              filteredProducts.map((product) => (
                <Link
                  to={`/product/${product.name}`}
                  key={product.id}
                  className="collection-item"
                  aria-label={`View ${product.name}`}
                >
                  <img
                    src={getImageUrl(
                      hoveredProductId === product.id && product.images[1]
                        ? product.images[1]
                        : product.mainImage,
                      600
                    )}
                    alt={`${product.name} dress`}
                    className="collection-image"
                    loading="lazy"
                    onMouseEnter={() => setHoveredProductId(product.id)}
                    onMouseLeave={() => setHoveredProductId(null)}
                  />
                  <h3 className="mainSubtitleText">{product.name}</h3>
                </Link>
              ))
            ) : (
              <p>No products found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Collection;