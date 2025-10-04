// Write your code here
import {AiFillCheckCircle} from 'react-icons/ai'
import {RiErrorWarningFill} from 'react-icons/ri'
import {MdWarning, MdInfo} from 'react-icons/md'

import Notification from '../Notification'

import './index.css'

const AlertNotifications = () => (
  <div className="bg-container">
    <h1>Alert Notifications</h1>

    <Notification>
      <AiFillCheckCircle className="icon" color=" #2dca73" size={22} />
      <div className="content">
        <h1 className="success">Success</h1>
        <p className="para">You can access all the files in the folder.</p>
      </div>
    </Notification>

    <Notification>
      <RiErrorWarningFill className="icon" color="#ff0b37" size={22} />
      <div className="content">
        <h1 className="error">Error</h1>
        <p>Sorry, you are not authorized to have access to delete the file.</p>
      </div>
    </Notification>

    <Notification>
      <MdWarning className="icon" color="#ffb800" size={22} />
      <div className="content">
        <h1 className="warning">Warning</h1>
        <p>Viewers of this file can see comments and suggestions.</p>
      </div>
    </Notification>

    <Notification>
      <MdInfo className="icon" color="#0f81e0" size={22} />
      <div className="content">
        <h1 className="info">Info</h1>
        <p>Anyone on the internet can view these files.</p>
      </div>
    </Notification>
  </div>
)

export default AlertNotifications
