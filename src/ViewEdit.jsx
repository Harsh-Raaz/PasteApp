import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import { updateitem } from './pasteSlice'
import './App.css'

const ViewEdit = (props) => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const item = useSelector((state) =>
    state.paste.list.find((el) => el.id === Number(id))
  )

  const [con, setCon] = useState(item?.content || "")
  const [tit, setTit] = useState(item?.title || "")

  return (
    <div className="container">
      <h2 className="heading">
        {props.mode === "view" ? "View Item" : "Edit Item"}
      </h2>

      <div className="form-box">
        <input
          value={tit}
          type="text"
          disabled={props.mode === "view"}
          onChange={(e) => setTit(e.target.value)}
          className="input"
        />
        <textarea
          value={con}
          disabled={props.mode === "view"}
          onChange={(e) => setCon(e.target.value)}
          className="textarea"
        />
        {props.mode === "edit" && (
          <button
            onClick={() =>
              dispatch(updateitem({ id: Number(id), title: tit, content: con }))
            }
            className="btn update-btn"
          >
            Update
          </button>
        )}
      </div>

      <Link to="/" className="back-link">← Back to Home</Link>
    </div>
  )
}

export default ViewEdit
