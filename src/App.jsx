import React, { useState, useEffect } from 'react'
import axios from 'axios'
import PostForm from './components/PostForm/PostForm'
import PostList from './components/PostList/PostList'
import SearchBar from './components/SearchBar/SearchBar'
import styles from './App.module.scss'

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const response = await axios.get('https://dummyjson.com/posts')
      setPosts(response.data.posts)
      setError(null)
    } catch (err) {
      setError('Ошибка при загрузке постов: ' + err.message)
      console.error('Ошибка fetchPosts:', err)
    } finally {
      setLoading(false)
    }
  }

  const createPost = async (postData) => {
    try {
      const response = await axios.post('https://dummyjson.com/posts/add', {
        title: postData.title,
        body: postData.body,
        userId: 1,
      })
      
      const newPost = {
        ...response.data,
        id: posts.length + 1, 
      };
      
      setPosts([newPost, ...posts])
      return { success: true, message: 'Пост успешно создан!' }
    } catch (err) {
      console.error('Ошибка createPost:', err)
      return { success: false, message: 'Ошибка при создании поста: ' + err.message }
    }
  }

  const deletePost = (postId) => {
    setPosts(posts.filter(post => post.id !== postId))
  }

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>📝 Мой ToDoList</h1>
      
      <PostForm onSubmit={createPost} />
      
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      {loading && <div className={styles.loading}>Загрузка постов...</div>}
      
      {error && <div className={styles.error}>{error}</div>}
      
      {!loading && !error && (
        <PostList 
          posts={filteredPosts} 
          onDelete={deletePost}
        />
      )}
    </div>
  )
}

export default App