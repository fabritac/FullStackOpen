import { useNavigate } from "react-router"
import { useField } from "../hooks"

const CreateNew = ({ addAnecdote }) => {
  const content = useField("text")
  const author = useField("text")
  const info = useField("text")
  const { onReset: resetContent, ...contentInput } = content
  const { onReset: resetAuthor, ...authorInput } = author
  const { onReset: resetInfo, ...infoInput } = info
  const navigate = useNavigate()

  const handleReset = () => {
    resetContent()
    resetAuthor()
    resetInfo()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addAnecdote({ content: content.value, author: author.value, info: info.value, votes: 0 })
    navigate("/")
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input {...content} />
        </div>
        <div>
          author
          <input {...author} />
        </div>
        <div>
          url for more info
          <input {...info} />
        </div>
        <button type="submit" onClick={handleSubmit}>create</button>
        <button type="button" onClick={handleReset}>reset</button>
      </form>
    </div>
  )
}

export default CreateNew
