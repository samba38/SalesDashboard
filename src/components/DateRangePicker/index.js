import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import './index.css'
const DateRangePicker=(props)=>{
    const {startDate, endDate, setStartDate, setEndDate} = props
    
  return (
    <div className="datepicker-container">
      <div className="datepicker-card">
        <label className="datepicker-label">Start Date:</label>
         <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          className="datepicker-input"
          selectsStart
          dateFormat="yyyy-MM-dd"
         />
      </div>
      <div className="datepicker-card">
        <label className="datepicker-label">End Date:</label>
        <DatePicker
          selected={endDate ? new Date(endDate) : null}
          onChange={(date) => setEndDate(date)}
          className="datepicker-input"
          selectsEnd
          dateFormat="yyyy-MM-dd"
         />
      </div>
    </div>
  )
}

export default DateRangePicker;