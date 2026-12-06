import { useState } from 'react'

function EditPostForm({ post, onSave, onCancel }) {
  const [form, setForm] = useState({ title: post.title, content: post.content })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  function validate() {
    const newErrors = {}
    if (!form.title.trim()) {
      newErrors.title = 'Title is required.'
    }
    if (!form.content.trim()) {
      newErrors.content = 'Content is required.'
    }
    return newErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSave({
      title: form.title.trim(),
      content: form.content.trim(),
    })
  }

  return (
    <form className="edit-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor={'title-' + post.id}>Title</label>
        <input id={'title-' + post.id} name="title" type="text" value={form.title} onChange={handleChange} />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>

      <div className="field">
        <label htmlFor={'content-' + post.id}>Content</label>
        <textarea id={'content-' + post.id} name="content" rows="4" value={form.content} onChange={handleChange} />
        {errors.content && <p className="error">{errors.content}</p>}
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-save">Save</button>
        <button type="button" className="btn-small" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

export default EditPostForm
