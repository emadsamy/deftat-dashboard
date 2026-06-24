// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react'
import { Navigate, NavLink } from 'react-router-dom'
import axios from 'axios'
import { Helmet } from 'react-helmet'
import moment from 'moment';

// ** Utils
import users from '../../helpers/Users'

// ** Custom Components
import Avatar from '@components/avatar'
import { Approvel } from './Approvel';

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { CheckCircle, Eye, X, Check, Star, HelpCircle, ChevronDown, Mail, Phone, User, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Edit, Trash } from 'react-feather'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
const MySwal = withReactContent(Swal)
import Rating from 'react-rating'
import { useDispatch, useSelector } from "react-redux"
import { fetchReviews, statusApproval } from "../../redux/reviews/reviews"
import { GetJwt } from '../../helpers/index'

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
  const data = useSelector((state) => state.reviews.data)
  const loading =  useSelector((state) => state.reviews.loading)
  // const loadingApproval = useSelector((state) => state.reviews.status.loading)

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
  dispatch(fetchReviews())
}, [dispatch])

  // ** Table Common Column
const columns = [
  {
    name: 'Star Rating',
    maxWidth: '170px',
    sortable: true,
    cell: (row, index) => (
      <Rating
        readonly
        // direction={dir}
        initialRating={row.rate}
        emptySymbol={<Star size={20} fill='#babfc7' stroke='#babfc7' />}
        fullSymbol={<Star size={20} fill={'#FFE03D'} stroke={'#FFE03D'} />}
      />
    )
  },
  {
    name: 'Review Comment',
    sortable: true,
    maxWidth: '250px',
    selector: row => { return row.description ? row.description : <Badge color={'light-danger'}>No Comment</Badge> }
  },
  {
    name: 'User Name',
    sortable: true,
    minWidth: '110px',
    selector: row => { return <NavLink className='text-capitalize' to={`/users/${row.customer.id}/edit`}>{row.customer.name}</NavLink> }
  },
  {
    name: 'Review Type',
    sortable: true,
    minWidth: '110px',
    selector: row => <>
      {
        row.review_type === 'service' ? <NavLink to={`/services/${row.review_id}/edit`}>
          <Badge className='text-capitalize' color={'light-success'}>Show Service</Badge>
        </NavLink> : ''
      }

      {
        row.review_type === 'task' ? <NavLink to={`/tasks/${row.review_id}/edit`}>
          <Badge className='text-capitalize' color={'light-danger'}>Show Task</Badge>
        </NavLink> : ''
      }

      {
        row.review_type === 'provider' ? <NavLink to={`/users/${row.review_id}/edit`}>
          <Badge className='text-capitalize' color={'light-primary'}>Show User</Badge>
        </NavLink> : ''
      }
    </>
  },
  {
    name: 'Created At',
    sortable: true,
    minWidth: '100px',
    selector: row => { return row.created_at ? moment(row.created_at).format('LL') : '--' }
  },
  {
    name: 'Approved',
    sortable: true,
    minWidth: '150px',
    cell: (row, index) => {
      // return (
      //   <div key={row.id} className='d-flex align-items-center'>
      //     {
      //       loadingApproval && row.id ? <Spinner key={row.id} className='me-25' size='sm' /> : parseInt(row.approvel) ? <Badge className='text-capitalize' color={'light-success'}>Approved</Badge> : <>
      //         <Button.Ripple onClick={() => dispatch(statusApproval({id: row.id, approval: 1}))} className='btn-icon m-1' color='success' size='sm' outline>
      //           <Check size={16} />
      //         </Button.Ripple>
      //       </>
      //     }
      //   </div>
      // )
      return <Approvel key={row.id} id={row.id} approvel={row.approvel} />
    }
  },
  {
    name: 'Actions',
    allowOverflow: true,
    maxWidth: '50px',
    cell: (row, index) => {
      return (
        <div className='d-flex align-items-center'>
          <UncontrolledDropdown>
            <DropdownToggle className='pe-1' tag='span'>
              <MoreVertical size={15} />
            </DropdownToggle>
            <DropdownMenu end>
              {/* Edit */}
              <NavLink to={`${row.id}/edit`}>
                <DropdownItem tag='button' className='w-100'>
                  <Eye size={15} />
                  <span className='align-middle ms-50'>View</span>
                </DropdownItem>
              </NavLink>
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
          item.review_type.toLowerCase().startsWith(value.toLowerCase()) ||
          item.customer.name?.toLowerCase().startsWith(value?.toLowerCase())

        const includes =
          item.review_type.toLowerCase().includes(value.toLowerCase()) ||
          item.customer.name?.toLowerCase().includes(value?.toLowerCase())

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
    await dispatch(fetchReviews())
  }

  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Reviews</title>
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

            {/* <div className='table-bar-action pl-1rem'>
              <NavLink to='create'>
                <Button className='mr-2 ml-0' color='primary'>
                  <Plus size={15} />
                  <span className='align-middle ms-50'>Add User</span>
                </Button>
              </NavLink>
            </div> */}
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
