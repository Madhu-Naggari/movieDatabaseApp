import './Pagination.css'

const Pagination = ({page, totalPages, onNext, onPrev}) => (
  <div className="pagination">
    <button onClick={onPrev} disabled={page === 1} type="button">
      Prev
    </button>
    <span>{page}</span>
    <button onClick={onNext} disabled={page === totalPages} type="button">
      Next
    </button>
  </div>
)

export default Pagination
