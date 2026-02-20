import React, { useState } from 'react'
import styles from './PostForm.module.scss'

function PostForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    body: ''
  })
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    if (!formData.title.trim()) {
      newErrors.title = 'Заголовок не может быть пустым'
    }
    if (!formData.body.trim()) {
      newErrors.body = 'Текст поста не может быть пустым'
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSuccessMessage('')

    try {
      const result = await onSubmit(formData)
      
      if (result.success) {
        setSuccessMessage(result.message)
        setFormData({ title: '', body: '' })
        setTimeout(() => setSuccessMessage(''), 3000)
      } else {
        setErrors({ submit: result.message })
      }
    } catch (err) {
      setErrors({ submit: 'Произошла ошибка при отправке' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Создать новый пост</h2>
      
      {successMessage && (
        <div className={styles.success}>{successMessage}</div>
      )}
      
      {errors.submit && (
        <div className={styles.error}>{errors.submit}</div>
      )}
      
      <div className={styles.formGroup}>
        <label htmlFor="title">Заголовок:</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Введите заголовок поста"
          className={errors.title ? styles.error : ''}
          disabled={loading}
        />
        {errors.title && <span className={styles.errorText}>{errors.title}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="body">Текст поста:</label>
        <textarea
          id="body"
          name="body"
          value={formData.body}
          onChange={handleChange}
          placeholder="Введите текст поста"
          rows="4"
          className={errors.body ? styles.error : ''}
          disabled={loading}
        />
        {errors.body && <span className={styles.errorText}>{errors.body}</span>}
      </div>

      <button 
        type="submit" 
        className={styles.submitBtn}
        disabled={loading}
      >
        {loading ? 'Отправка...' : 'Создать пост'}
      </button>
    </form>
  )
}

export default PostForm