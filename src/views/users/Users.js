// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react'
import { Navigate, NavLink } from 'react-router-dom'
import axios from 'axios'
import { Helmet } from 'react-helmet'

// ** Utils
import users from '../../helpers/Users'

// ** Custom Components
import Avatar from '@components/avatar'

// ** Customize Modal Component
import SwitchOff from './SwitchOff'
import SwitchOn from './SwitchOn'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { CheckCircle, HelpCircle, ChevronDown, Mail, Phone, User, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Edit, Trash } from 'react-feather'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { useDispatch, useSelector } from "react-redux"
import { fetchUsers, deleteUser, verifyUser, closeModal } from "../../redux/users/index"
import { GetJwt } from '../../helpers/index'
const MySwal = withReactContent(Swal)

// ** Reactstrap Imports
import {
  Row,
  Col,
  Card,
  Input,
  Label,
  Button,
  CardTitle,
  CardHeader,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  UncontrolledButtonDropdown,
  UncontrolledDropdown,
  Spinner,
  Toast, 
  ToastBody, 
  ToastHeader,
  Badge
} from 'reactstrap'


// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
  <div className='form-check'>
    <Input type='checkbox' ref={ref} {...props} />
  </div>
))

const Users = () => {
  
  // ** States
  const [toaster, setToaster] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [filteredData, setFilteredData] = useState([])
  const [dataObj, setDataObj] = useState({})
  
  const [currentPage, setCurrentPage] = useState(0)
  const [counterRows, setCounterRows] = useState(10)
  const [dataRowsCounter, setDataRowsCounter] = useState(0)

  const dispatch = useDispatch()
  const data = useSelector((state) => state.users.data)
  const loading =  useSelector((state) => state.users.loading)

  const loadingDelete = useSelector((state) => state.users.delete.loading)
  const successDelete = useSelector((state) => state.users.delete.success)

  const loadingEmail = useSelector((state) => state.users.verify.loadingEmail)
  const loadingPhone = useSelector((state) => state.users.verify.loadingPhone)
  const successVerify = useSelector((state) => state.users.verify.success)

  const loadingStatus = useSelector((state) => state.users.status.loading)

  // ** Vars
const states = ['success', 'danger', 'warning', 'info', 'dark', 'primary', 'secondary']

const status = {
  1: { title: 'Current', color: 'light-primary' },
  2: { title: 'Professional', color: 'light-success' },
  3: { title: 'Rejected', color: 'light-danger' },
  4: { title: 'Resigned', color: 'light-warning' },
  5: { title: 'Applied', color: 'light-info' }
}

useEffect(() => {
  if (successDelete) {
    MySwal.fire({
      icon: 'success',
      title: 'User Removed!',
      text: 'User removed successfully.',
      customClass: {
        confirmButton: 'btn btn-success'
      }
    })
  }
}, [successDelete])

async function deleteData(id) {
  await dispatch(deleteUser({dataId: id}))
  dispatch(closeModal())
}

//  Delete Row
const handleConfirmCancel = (id, name) => {
  return MySwal.fire({
    title: '',
    text: `Are you sure you would like to remove this user? ${name}`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: loadingDelete ? <><Spinner color='white' size='sm' /> Loading..</> : 'Yes',
    customClass: {
      confirmButton: 'btn btn-primary',
      cancelButton: 'btn btn-outline-danger ms-1'
    },
    buttonsStyling: false
  }).then(async function (result) {
    if (result.value) {
      deleteData(id)
    } else if (result.dismiss === MySwal.DismissReason.cancel) {
      MySwal.fire({
        title: 'Cancelled',
        text: 'Remove User Cancelled!!',
        icon: 'error',
        customClass: {
          confirmButton: 'btn btn-success'
        }
      })
    }
  })
}

useEffect(() => {
  if (successVerify) {
    MySwal.fire({
      icon: 'success',
      title: 'Verified!',
      text: 'User Verified successfully.',
      customClass: {
        confirmButton: 'btn btn-success'
      }
    })
  }
}, [successVerify])

async function verifyData(id, type) {
  await dispatch(verifyUser({userId: id, userType: type}))
  dispatch(closeModal())
}

// Verify User
const handleVerifyUser = (id, name, type) => {
  return MySwal.fire({
    title: '',
    text: `Are you sure you would like to verify ${type} to this user? ${name}`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: loadingDelete ? <><Spinner color='white' size='sm' /> Loading..</> : 'Yes',
    customClass: {
      confirmButton: 'btn btn-primary',
      cancelButton: 'btn btn-outline-danger ms-1'
    },
    buttonsStyling: false
  }).then(async function (result) {
    if (result.value) {
      verifyData(id, type)
    } else if (result.dismiss === MySwal.DismissReason.cancel) {
      MySwal.fire({
        title: 'Cancelled',
        text: 'Verify User Cancelled!!',
        icon: 'error',
        customClass: {
          confirmButton: 'btn btn-success'
        }
      })
    }
  })
}

// function statusUserHandler(id, status) {
//   dispatch(statusUser({id, status}))
// }

useEffect(() => {
  dispatch(fetchUsers())
}, [dispatch])

  // ** Table Common Column
const columns = [
  {
    name: 'Email',
    minWidth: '300px',
    sortable: true,
    cell: (row, index) => (
      <div className='d-flex align-items-center'>
        {row.avatar === '' ? (
          <Avatar color={`light-${states[row.status]}`} content={row.email} initials />
        ) : (
          <Avatar img={row.avatar} />
        )}
        <div className='user-info text-truncate ms-1'>
          <span className='d-block fw-bold text-truncate'>{row.email}</span>
        </div>
      </div>
    )
  },
  {
    name: 'Name',
    sortable: true,
    minWidth: '110px',
    selector: row => row.name
  },
  {
    name: 'Phone Number',
    sortable: true,
    minWidth: '170px',
    selector: row => <>{row.phone_number ? <>+{row.country_code} {row.phone_number}</> : 'UnAvailable'}</>
  },
  {
    name: 'Package',
    sortable: true,
    maxWidth: '120px',
    selector: row => row.package_name
  },
  {
    name: 'Status',
    minWidth: '150px',
    sortable: row => row.id,
    cell: row => { return parseInt(row.status) === 1 ? <SwitchOn key={row.id} id={row.id} status={parseInt(row.status)} /> : <SwitchOff key={row.id} id={row.id} status={parseInt(row.status)} /> }
  },
  {
    name: 'Invites',
    sortable: true,
    maxWidth: '40px',
    selector: row => row.number_of_invites
  },
  {
    name: 'User Type',
    sortable: true,
    minWidth: '150px',
    cell: row => { return <Badge className='text-capitalize' color={row.user_type === 'Service Provider' ? 'light-success' : 'light-secondary'}>{row.user_type}</Badge> }
  },
  {
    name: 'Created At',
    sortable: true,
    minWidth: '100px',
    selector: row => row.created_at
  },
  // {
  //   name: 'Verify Code',
  //   sortable: true,
  //   minWidth: '100px',
  //   selector: row => row.verify_code
  // },
  // {
  //   name: 'Status',
  //   minWidth: '150px',
  //   sortable: row => row.status,
  //   cell: row => { return row.status === 'active' ? <SwitchOn handleUpdateModal={handleUpdateModal} key={row.id} id={row.id} status={row.status} name={row.name} /> : <SwitchOff handleUpdateModal={handleUpdateModal} key={row.id} id={row.id} status={row.status} name={row.name} /> }
  // },
  {
    name: 'Actions',
    allowOverflow: true,
    maxWidth: '50px',
    cell: (row, index) => {
      return (
        <div className='d-flex'>
          <UncontrolledDropdown>
            <DropdownToggle className='pe-1' tag='span'>
              <MoreVertical size={15} />
            </DropdownToggle>
            <DropdownMenu end>
              {/* Edit */}
              <NavLink to={`${row.id}/edit`}>
                <DropdownItem tag='button' className='w-100'>
                  <Edit size={15} />
                  <span className='align-middle ms-50'>View / Edit</span>
                </DropdownItem>
              </NavLink>

              {/* User Status */}
              {/* <DropdownItem tag='button' className='w-100' onClick={() => statusUserHandler(row.id, Number(row.status))}>
                {
                  loadingStatus ? <div className='text-center'>
                    <Spinner className='me-25' size='sm' />
                    </div> : Number(row.status) === 1 ? <>
                  <CheckCircle size={15} />
                  <span className='align-middle ms-50'>User Activated</span>
                </> : <>
                  <HelpCircle size={15} />
                  <span className='align-middle ms-50'>Active User</span>
                </>
                }
              </DropdownItem> */}

              {/* Verify Email */}
              {loadingEmail ? <div className='text-center'><Spinner className='me-25' size='sm' /></div> : <DropdownItem onClick={() => handleVerifyUser(row.id, row.name, 'email')} tag='button' className='w-100' disabled={row.email_verified_at !== null}>
                <Mail size={15} />
                <span className='align-middle ms-50'>{row.email_verified_at !== null ? 'Email Verified' : 'Verify Email'}</span>
              </DropdownItem> }

              {/* Verify Phone */}
              {loadingPhone ? <div className='text-center'><Spinner className='me-25' size='sm' /></div> : <DropdownItem onClick={() => handleVerifyUser(row.id, row.name, 'phone')} tag='button' className='w-100' disabled={row.phone_verify_at !== null}>
                <Phone size={15} />
                <span className='align-middle ms-50'>{row.phone_verify_at !== null ? 'Phone Verified' : 'Verify Phone'} ({row.verify_code})</span>
              </DropdownItem> }

              {/* Delete */}
              {/* <DropdownItem tag='button' className='w-100' onClick={() => handleConfirmCancel(row.id, row.name)}>
                <Trash size={15} />
                <span className='align-middle ms-50'>Delete</span>
              </DropdownItem> */}
            </DropdownMenu>
          </UncontrolledDropdown>
        </div>
      )
    }
  }
]

  // ** Function to handle filter
  const handleFilter = e => {
    const value = e.target.value
    let updatedData = []
    setSearchValue(value)

    if (value.length) {
      updatedData = data.filter(item => {
        const startsWith =
          item.name.toLowerCase().startsWith(value.toLowerCase()) ||
          item.email.toLowerCase().startsWith(value.toLowerCase()) ||
          item.user_type.toLowerCase().startsWith(value.toLowerCase()) ||
          item.created_at?.toLowerCase().startsWith(value?.toLowerCase()) ||
          item.phone_number?.toLowerCase().startsWith(value?.toLowerCase())

        const includes =
          item.name.toLowerCase().includes(value.toLowerCase()) ||
          item.email.toLowerCase().includes(value.toLowerCase()) ||
          item.user_type.toLowerCase().includes(value.toLowerCase()) ||
          item.created_at?.toLowerCase().includes(value?.toLowerCase()) ||
          item.phone_number?.toLowerCase().includes(value?.toLowerCase())

        if (startsWith) {
          return startsWith
        } else if (!startsWith && includes) {
          return includes
        } else return null
      })
      setFilteredData(updatedData)
      setDataRowsCounter(updatedData.length)
      setSearchValue(value)
    } else {
      setDataRowsCounter(data.length)
    }
  }

  // ** Function to handle Pagination
  const handlePagination = page => {
    setCurrentPage(page.selected)
  }

  // ** Custom Pagination
  const CustomPagination = () => {
    return <Row className='justify-content-between mx-0'>
    <Col className='d-flex align-items-center justify-content-start mt-1 mb-1' md='auto' sm='auto'>
      <div className='d-flex mt-md-0 mt-1'>
      {dataRowsCounter ? dataRowsCounter : data.length} Total
      </div>
    </Col>
    <Col className='d-flex align-items-center justify-content-start' md='auto' sm='auto'>
      <ReactPaginate
        previousLabel=''
        nextLabel=''
        forcePage={currentPage}
        onPageChange={page => handlePagination(page)}
        pageCount={searchValue.length ? Math.ceil(filteredData.length / counterRows) : Math.ceil(data.length / counterRows) || 1}
        breakLabel='...'
        pageRangeDisplayed={2}
        marginPagesDisplayed={2}
        activeClassName='active'
        pageClassName='page-item'
        breakClassName='page-item'
        nextLinkClassName='page-link'
        pageLinkClassName='page-link'
        breakLinkClassName='page-link'
        previousLinkClassName='page-link'
        nextClassName='page-item next-item'
        previousClassName='page-item prev-item'
        containerClassName='pagination react-paginate separated-pagination pagination-sm justify-content-end mt-1'
      />
    </Col>
  </Row>
  }

  const close = (
    <button onClick={() => setToaster(false)} type='button' className='ms-1 btn-close'>
      <span>×</span>
    </button>
  )

  async function counterBoxHandler(e) {
    setCounterRows(e.target.value)
    setCurrentPage(0)
    await dispatch(fetchUsers())
  }

  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Users</title>
      </Helmet>
      <Card>
        <div className='table-bar d-flex align-items-center justify-content-between'>
          <div className='d-flex align-items-center'>
            <label htmlFor='rows-per-page'>Show</label>
            <Input
              className='mx-50'
              type='select'
              id='rows-per-page'
              value={counterRows}
              onChange={counterBoxHandler}
              style={{ width: '5rem' }}
            >
              <option value='10'>10</option>
              <option value='25'>25</option>
              <option value='50'>50</option>
              <option value='100'>100</option>
            </Input>
            <label htmlFor='rows-per-page'>Entries</label>
          </div>

          <div className='d-flex'>
            <div className='table-bar-input d-flex align-items-center'>
              <Label className='me-1 mb-0' for='search-input'>
                  Search
                </Label>
                <Input
                  className='dataTable-filter h-100'
                  type='text'
                  bsSize='sm'
                  id='search-input'
                  value={searchValue}
                  onChange={handleFilter}
                  disabled={loading}
                />
            </div>

            <div className='table-bar-action pl-1rem'>
              <NavLink to='create'>
                <Button className='mr-2 ml-0' color='primary'>
                  <Plus size={15} />
                  <span className='align-middle ms-50'>Add User</span>
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
        {
          loading ? <div className={`spinner-container`}><Spinner className='me-25' size='lg' /></div> : <div className='react-dataTable react-dataTable-selectable-rows'>
            <DataTable
              // noHeader
              pagination
              // selectableRows
              columns={columns}
              rowKey={(data) => data.id}
              key={(data) => data.id}
              paginationPerPage={counterRows}
              className='react-dataTable'
              sortIcon={<ChevronDown size={10} />}
              paginationComponent={CustomPagination}
              selectableRowsComponent={BootstrapCheckbox}
              data={searchValue.length ? filteredData : data}
              paginationDefaultPage={currentPage + 1}
              paginationRowsPerPageOptions={[10, 25, 50, 100]}
            />
          </div>
        }
      </Card>
      {
        toaster ? <Toast className='toaster-tables'>
          <ToastHeader close={close} icon='success'>Success</ToastHeader>
          <ToastBody>
            Successfully added new user
          </ToastBody>
        </Toast> : ''
      }
    </Fragment>
  )
}

export default Users
