
// ** React Imports
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { switchStatusService } from "../../redux/services/index"

// ** Third Party Components
import axios from 'axios'
import toast from 'react-hot-toast'

// ** Reactstrap Imports
import { Input } from 'reactstrap'

const SwitchOn = ({ id, status }) => {
  // ** State
  const dispatch = useDispatch()
  const [switchVal, setSwitchVal] = useState(status === 1)

  async function switchStatus(statusVal) {
    setSwitchVal(statusVal)
    await dispatch(switchStatusService({dataId: id, isActive: statusVal}))
  }

  return (
    <div className='d-flex flex-column'>
      <div className='form-switch form-check-success'>
        <Input onClick={() => switchStatus(!switchVal)} defaultChecked={true} type='switch' id={`switch-success${id}`} name='success' />
      </div>
    </div>
  )
}

export default SwitchOn
