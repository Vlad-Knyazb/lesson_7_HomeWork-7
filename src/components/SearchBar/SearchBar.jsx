import React from 'react'
import styles from './SearchBar.module.scss'

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        placeholder="🔍 Поиск по заголовкам..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  )
}

export default SearchBar