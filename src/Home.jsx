import React, { useState } from 'react'
import { additem, copyitem, deleteitem } from './pasteSlice.js'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'   // CSS import

const Home = () => {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const dispatch = useDispatch()
  const list = useSelector((state) => state.paste.list)

  const handleclick = () => {
    if (!title || !content) return alert("Title and Content required!")
    dispatch(additem({ id: Date.now(), title, content }))
    setContent("")
    setTitle("")
  }

  const handleshare = async (content) => {
    if (navigator.share) {
      try {
        await navigator.share({ text: content })
      } catch (err) {
        console.log("error")
      }
    } else {
      alert("Browser doesn't support share")
    }
  }

  return (
    <div className="container">
      <h1 className="heading">Paste App</h1>

      <div className="form-box">
        <input
          type="text"
          placeholder="Title"
          className="input"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />
        <textarea
          placeholder="Content"
          className="textarea"
          onChange={(e) => setContent(e.target.value)}
          value={content}
        />
        <button onClick={handleclick} className="btn add-btn">
          Add
        </button>
      </div>

      <ul className="list">
        {list.map((item) => (
          <li key={item.id} className="list-item">
            <span className="title">{item.title}</span>
            <div className="actions">
              <button
                onClick={() => dispatch(deleteitem(item.id))}
                className="btn delete-btn"
              >
                Delete
              </button>
              <button
                onClick={() => handleshare(item.content)}
                className="btn share-btn"
              >
                Share
              </button>
              <button
                onClick={() => dispatch(copyitem(item.content))}
                className="btn copy-btn"
              >
                Copy
              </button>
              <Link to={`/view/${item.id}`} className="btn view-btn">
                View
              </Link>
              <Link to={`/edit/${item.id}`} className="btn edit-btn">
                Edit
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Home
