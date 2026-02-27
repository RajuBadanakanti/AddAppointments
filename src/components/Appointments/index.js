// Write your code here

import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {format} from 'date-fns'
import AppointmentItem from '../AppointmentItem'

import './index.css'

class Appointments extends Component {
  state = {
    appointmentsList: [],
    titleInput: '',
    dateInput: '',
    isFav: false,
  }

  onChangeTitleValue = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeDateValue = event => {
    this.setState({dateInput: event.target.value})
  }

  onAddAppointment = event => {
    event.preventDefault()
    const {titleInput, dateInput, isFav} = this.state
    const formatDate = dateInput
      ? format(new Date(dateInput), 'dd MMMM yyyy, EEEE')
      : ''

    const newAppointment = {
      id: uuidv4(),
      title: titleInput,
      date: formatDate,
      isFavorite: isFav,
    }

    this.setState(prevState => ({
      appointmentsList: [...prevState.appointmentsList, newAppointment],
      titleInput: '',
      dateInput: '',
    }))
  }

  onIsFavoriteBtn = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(eachApmt => {
        if (id === eachApmt.id) {
          return {...eachApmt, isFavorite: !eachApmt.isFavorite}
        }
        return eachApmt
      }),
    }))
  }

  onFilter = () => {
    const {isFav} = this.state

    this.setState({
      isFav: !isFav,
    })
  }

  getFilteredAppointmentList = () => {
    const {appointmentsList, isFav} = this.state
    if (isFav) {
      return appointmentsList.filter(eachApmt => eachApmt.isFavorite === true)
    }
    return appointmentsList
  }

  render() {
    const {titleInput, dateInput, isFav} = this.state
    const staredClassNames = isFav ? 'active-stared-btn' : ''
    const filteredAppointmentList = this.getFilteredAppointmentList()

    return (
      <div className="bg-container">
        <div className="white-card-container">
          <div className="text-img-container">
            <form className="text-container" onSubmit={this.onAddAppointment}>
              <h1 className="heading">Add Appointment</h1>
              <label htmlFor="titleInput" className="lable">
                Title
              </label>
              <input
                id="titleInput"
                type="text"
                className="title-input"
                placeholder="Title"
                value={titleInput}
                onChange={this.onChangeTitleValue}
              />
              <label htmlFor="dateInput" className="lable">
                Date
              </label>
              <input
                id="dateInput"
                type="date"
                className="date-input"
                value={dateInput}
                onChange={this.onChangeDateValue}
              />
              <button type="submit" className="add-btn">
                Add
              </button>
            </form>

            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              className="image"
            />
          </div>
          <hr className="break-line" />

          <div className="bottom-text-container">
            <h1 className="mini-heading">Appointments</h1>
            <button
              type="button"
              className={`stared-btn ${staredClassNames}`}
              onClick={this.onFilter}
            >
              Starred
            </button>
          </div>

          <ul className="ul-list-container">
            {filteredAppointmentList.map(eachApmt => (
              <AppointmentItem
                key={eachApmt.id}
                appointmetDeatails={eachApmt}
                onIsFavoriteBtn={this.onIsFavoriteBtn}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
