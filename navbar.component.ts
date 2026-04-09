.catalog {
  max-width: 1300px;
  margin: 0 auto;
  padding: 40px 36px 72px;
}

/* Toolbar */
.catalog-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.catalog-title {
  font-family: 'Sora', sans-serif;
  font-size: 22px;
  font-weight: 800;
  color: #0a1e3a;
  margin: 0 0 4px;
  letter-spacing: -0.02em;
}

.catalog-sub {
  font-size: 13px;
  color: #8a96a8;
  margin: 0;
}

.catalog-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

/* Search */
.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  border: 1.5px solid #e8edf3;
  border-radius: 10px;
  padding: 9px 14px;
  width: 300px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: border-color 0.15s, box-shadow 0.15s;

  &--active,
  &:focus-within {
    border-color: #0066cc;
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }
}

.search-icon {
  color: #aab4c2;
  flex-shrink: 0;
}

.search-input {
  border: none;
  outline: none;
  font-family: inherit;
  font-size: 14px;
  color: #0a1e3a;
  flex: 1;
  background: transparent;

  &::placeholder { color: #aab4c2; }
}

.search-clear {
  background: none;
  border: none;
  cursor: pointer;
  color: #aab4c2;
  display: flex;
  align-items: center;
  padding: 0;
  transition: color 0.15s;

  &:hover { color: #0a1e3a; }
}

/* Category pills */
.category-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.pill {
  padding: 6px 16px;
  border-radius: 20px;
  border: 1.5px solid #e8edf3;
  background: #fff;
  font-size: 13px;
  font-weight: 600;
  color: #5a6a82;
  cursor: pointer;
  transition: all 0.15s;
  font-family: inherit;

  &:hover {
    border-color: #0066cc;
    color: #0066cc;
    background: #ebf3fd;
  }

  &--active {
    background: #0066cc;
    border-color: #0066cc;
    color: #fff;

    &:hover {
      background: #0052a3;
      color: #fff;
    }
  }
}

/* Grid */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(295px, 1fr));
  gap: 20px;
}

/* Empty state */
.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: #5a6a82;

  .empty-icon {
    font-size: 44px;
    display: block;
    margin-bottom: 16px;
  }

  h3 {
    font-family: 'Sora', sans-serif;
    font-size: 18px;
    font-weight: 700;
    color: #0a1e3a;
    margin: 0 0 8px;
  }

  p {
    font-size: 14px;
    color: #8a96a8;
    margin: 0 0 20px;
  }
}

.empty-reset {
  padding: 9px 20px;
  background: #0066cc;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s;

  &:hover { background: #0052a3; }
}

@media (max-width: 768px) {
  .catalog { padding: 28px 16px 56px; }
  .catalog-toolbar { flex-direction: column; }
  .search-box { width: 100%; }
  .services-grid { grid-template-columns: 1fr; }
}
