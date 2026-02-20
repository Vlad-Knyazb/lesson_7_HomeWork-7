import React from 'react'
import styles from './PostList.module.scss'

function PostList({ posts, onDelete }) {
  if (posts.length === 0) {
    return (
      <div className={styles.empty}>
        Посты не найдены
      </div>
    )
  }

  return (
    <div className={styles.postList}>
      <h2>Список постов ({posts.length})</h2>
      <div className={styles.grid}>
        {posts.map(post => (
          <div key={post.id} className={styles.postCard}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <div className={styles.cardFooter}>
              <span className={styles.id}>ID: {post.id}</span>
              <button 
                onClick={() => onDelete(post.id)}
                className={styles.deleteBtn}
                title="Удалить пост"
              >
                🗑️ Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PostList