function ItemList({ items, setSelectedPost }) {

  return (

    <div style={{ marginTop: "20px" }}>

      {items.map((item) => (

        <div
          key={item.id}
          style={{
            padding: "18px",
            marginBottom: "18px",
            borderRadius: "10px",
            border: "1px solid #eee",
            background: "#f9f9ff",
            boxShadow: "0 3px 8px rgba(0,0,0,0.08)"
          }}
        >

          <h3>{item.title}</h3>

          <p style={{color:"#666"}}>
            Author: {item.author}
          </p>

          <button
            onClick={() => setSelectedPost(item)}
            style={{
              padding: "8px 14px",
              marginTop: "10px",
              borderRadius: "6px",
              border: "none",
              background: "linear-gradient(135deg,#667eea,#764ba2)",
              color: "white",
              cursor: "pointer"
            }}
          >
            Read More
          </button>

        </div>

      ))}

    </div>

  )

}

export default ItemList