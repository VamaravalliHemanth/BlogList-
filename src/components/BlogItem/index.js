// Write your JS code here
import './index.css'
const BlogItem = ({item}) => {
  return (
    <li className="list-item">
      <div className="top-div">
        <h1 className="title">{item.title}</h1>
        <p className="date">{item.publishedDate}</p>
      </div>
      <p className="description">{item.description}</p>
      <hr className="h-line" />
    </li>
  )
}

export default BlogItem
