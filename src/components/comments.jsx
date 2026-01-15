import './comments.css'

function Comments({x}) {
  return (
    <div>
      <h3 className='heading'>Users Comments</h3>
      <div>
        {x.comments.map((item, index) => (
            <div key={item.id}>
                <h3>Username: {item.user.username}</h3>
                <p>Post: {item.body}</p>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Comments;
