// Write your code here
// Write your code here
import './index.css'

const AppointmentItem = props => {
  const {appointmetDeatails, onIsFavoriteBtn} = props
  const {id, title, date, isFavorite} = appointmetDeatails

  const onClickIsFavoriteBtn = () => {
    onIsFavoriteBtn(id)
  }

  const favsImgUrl = isFavorite
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'
  return (
    <li className="list-items">
      <div className="title-fevstar-container">
        <p className="user-title">{title}</p>

        <button
          type="button"
          className="star-btn"
          data-testid="star"
          onClick={onClickIsFavoriteBtn}
        >
          <img src={favsImgUrl} className="star-fev-img" alt="star" />
        </button>
      </div>
      <p className="appoint-date">{date}</p>
    </li>
  )
}

export default AppointmentItem
