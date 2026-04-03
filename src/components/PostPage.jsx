import { useParams, Link } from "react-router-dom";

function PostPage({ items }) {

  const { id } = useParams();

  const post = items.find((item) => item.id === Number(id));

  if (!post) {
    return <h2>Post not found</h2>;
  }

  return (
    <div style={{
      maxWidth:"600px",
      margin:"40px auto",
      padding:"20px",
      border:"1px solid #ddd",
      borderRadius:"10px"
    }}>
      <h2>{post.title}</h2>

      <p><strong>Author:</strong> {post.author}</p>

      <p style={{marginTop:"10px"}}>
        {post.content}
      </p>

      <Link to="/">
        <button
          style={{
            marginTop:"15px",
            padding:"8px 14px",
            backgroundColor:"black",
            color:"white",
            border:"none",
            borderRadius:"6px"
          }}
        >
          Back to Posts
        </button>
      </Link>

    </div>
  );
}

export default PostPage;