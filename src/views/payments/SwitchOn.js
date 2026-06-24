
// ** React Imports
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { switchStatusPackage } from "../../redux/packages/index"

// ** Third Party Components
import axios from 'axios'
import toast from 'react-hot-toast'

// ** Reactstrap Imports
import { Input } from 'reactstrap'

const SwitchOn = ({ id, status, name, images, services, price, slug, handleUpdateModal }) => {
  // ** State
  const dispatch = useDispatch()
  const [switchVal, setSwitchVal] = useState(status === 1)

  async function switchStatus(statusVal) {
    setSwitchVal(statusVal)
    await dispatch(switchStatusPackage({
      dataId: id, 
      packageName: name, 
      numberOfImages: images,
      numberOfServices: services,
      price,
      slug
    }))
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
