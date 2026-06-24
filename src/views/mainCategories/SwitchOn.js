
// ** React Imports
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { switchStatusMCategory } from "../../redux/mainCategories/index"

// ** Third Party Components
import axios from 'axios'
import toast from 'react-hot-toast'

// ** Reactstrap Imports
import { Input } from 'reactstrap'

const SwitchOn = ({ id, status, name, handleUpdateModal }) => {
  // ** State
  const dispatch = useDispatch()
  const [switchVal, setSwitchVal] = useState(status === 1)

  async function switchStatus(statusVal) {
    setSwitchVal(statusVal)
    await dispatch(switchStatusMCategory({dataId: id, isActive: statusVal, categoryName: name}))
  }

  useEffect(() => {
    setSwitchVal(status === 1)
  }, [handleUpdateModal])

  return (
    <div className='d-flex flex-column'>
      <div className='form-switch form-check-success'>
        <Input onClick={() => switchStatus(!switchVal)} defaultChecked={true} type='switch' id={`switch-success${id}`} name='success' />
      </div>
    </div>
  )
}

export default SwitchOn
