// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react'
import { useNavigate, Navigate, useParams, useLocation, NavLink } from 'react-router-dom'
import axios from 'axios'
import { Helmet } from 'react-helmet'

// ** Third Party Components
import Select from 'react-select'
import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Home, Check, X, Briefcase, ChevronDown, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Trash } from 'react-feather'
import classnames from 'classnames'
import Cleave from 'cleave.js/react'
import 'cleave.js/dist/addons/cleave-phone.us'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from "react-redux"
import { fetchTransaction } from "../../../redux/payments/index"
import { GetJwt } from '../../../helpers/index'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'

// ** Utils
import { selectThemeColors } from '@utils'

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
  Badge,
  CardBody,
  CardText,
  FormFeedback
} from 'reactstrap'

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
  <div className='form-check'>
    <Input type='checkbox' ref={ref} {...props} />
  </div>
))

const Edit = () => {

  const dispatch = useDispatch()
  const rowData = useSelector((state) => state.payments.rowData.data)

  const [transactionStatus, setTransactionStatus] = useState(false)

  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    dispatch(fetchTransaction({dataId: id}))
  }, [id])


  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Show Transaction</title>
      </Helmet>
      <Card className='p-all'>
        <Row className='gy-1 gx-2'>
          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>User Name</b></h5>
            </Label>
            <div className={'trans-key-value'}><NavLink style={{fontWeight: '800'}} className={`text-capitalize nav-link-item`} to={`/users/${rowData.user_id}/edit`}>{rowData.user_name}</NavLink></div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Package Name</b></h5>
            </Label>
            <div className={'trans-key-value'}>{rowData.package_name}</div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Currency</b></h5>
            </Label>
            <div className={'trans-key-value text-uppercase'}>{rowData.currency}</div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Amount Sub Total</b></h5>
            </Label>
            <div className={'trans-key-value'}><Badge className='text-capitalize' color={'danger'}>${rowData.amount_subtotal}</Badge></div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Transaction ID</b></h5>
            </Label>
            <div className={'trans-key-value'}>{rowData.transaction_id}</div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Local Token</b></h5>
            </Label>
            <div className={'trans-key-value'}>{rowData.local_token}</div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>URL</b></h5>
            </Label>
            <div className={'trans-key-value'}>{rowData.url}</div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Request Create At</b></h5>
            </Label>
            <div className={'trans-key-value'}>{rowData.request_create_at}</div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Transaction At</b></h5>
            </Label>
            <div className={'trans-key-value'}>{rowData.transaction_at}</div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Expires At</b></h5>
            </Label>
            <div className={'trans-key-value'}>{rowData.expires_at}</div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Status</b></h5>
            </Label>
            <div className={'trans-key-value'}>
              <Badge className='text-capitalize' color={parseInt(rowData.status) === 1 ? 'success' : 'danger'}>{parseInt(rowData.status) === 1 ? 'Active' : 'UnActive'}</Badge>
            </div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title' for='packageName'>
              <h5><b>Created At</b></h5>
            </Label>
            <div className={'trans-key-value'}>{rowData.created_at}</div>
          </Col>
        </Row>
      </Card>
    </Fragment>
  )
}

export default Edit
