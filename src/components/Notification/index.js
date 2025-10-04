// Write your code here
import {GrFormClose} from 'react-icons/gr'
import './index.css'

const Notification = props => {
  const {children} = props
  return (
    <div className="eachNote">
      {children}
      <GrFormClose className="icon" size={20} />
    </div>
  )
}

export default Notification
