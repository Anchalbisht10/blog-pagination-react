function Pagination({ currentPage, totalPages, setCurrentPage, pageNumbers }) {

  return (

    <div style={{ marginTop: "20px", textAlign: "center" }}>

      {/* Previous Button */}

      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
        style={{
          margin: "5px",
          padding: "8px 14px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          background: "#ddd"
        }}
      >
        Prev
      </button>


      {/* Page Numbers */}

      {pageNumbers.map((number) => (

        <button
          key={number}
          onClick={() => setCurrentPage(number)}
          style={{
            margin: "5px",
            padding: "8px 14px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",

            background:
              currentPage === number
                ? "linear-gradient(135deg,#667eea,#764ba2)"
                : "#eee",

            color: currentPage === number ? "white" : "black",
            fontWeight: currentPage === number ? "bold" : "normal"
          }}
        >
          {number}
        </button>

      ))}


      {/* Next Button */}

      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={{
          margin: "5px",
          padding: "8px 14px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          background: "#ddd"
        }}
      >
        Next
      </button>

    </div>

  )

}

export default Pagination