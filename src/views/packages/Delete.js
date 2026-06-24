// ** React Imports
import { useState } from 'react'

// ** Third Party Components
import Flatpickr from 'react-flatpickr'
import { User, Briefcase, Mail, Calendar, MapPin, Type, X } from 'react-feather'
import axios from 'axios'
import toast from 'react-hot-toast'

// ** Reactstrap Imports
import { Badge, Modal, Alert, Input, Label, Button, ModalHeader, ModalBody, ModalFooter, InputGroup, InputGroupText, Spinner  } from 'reactstrap'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'

const Delete = ({open, handleDeleteModal, deleteFakeRow, dataObj }) => {
  // ** State
  const [loading, setLoading] = useState(false)
  
  const deleteRecord = () => {
    deleteFakeRow(true, dataObj.dataId) // for example 
    handleDeleteModal() // for example 
    setLoading(true)
    const options = {
        url: `${window.baseURL}/chef/${1}`,
        method: "DELETE"
    }

    axios(options)
    .then((res) => {
        setLoading(false)
        handleDeleteModal()
        if (res.data.success) {
          toast.success(res.data.message)
        }
    })
    .catch(() => {
        setLoading(false)
    })
  }

  console.log(dataObj)

  // ** Custom close btn
  const CloseBtn = <X className='cursor-pointer' size={15} onClick={handleDeleteModal} />

  return (
    <Modal 
      isOpen={open}>
        <ModalHeader toggle={handleDeleteModal} close={CloseBtn}>Delete User (Provider)</ModalHeader>
        <ModalBody>
            Are you sure to delete this user ? <Badge className='text-capitalize' color={'light-danger'} pill>{dataObj.dataName}</Badge>
        </ModalBody>
        <ModalFooter>
            <Button disabled={loading} color='danger' onClick={deleteRecord} >
              {
                loading ? <>
                  <Spinner color='white' size='sm' />
                  <span className='ms-50'>Loading...</span>
                </> : 'Delete'
              }
            </Button>
            <Button color='secondary' onClick={handleDeleteModal} outline>
              Cancel
            </Button>
        </ModalFooter>
    </Modal>
  )
}

export default Delete
