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
import { Home, Check, X, Briefcase, ChevronDown, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Trash, Phone } from 'react-feather'
import classnames from 'classnames'
import Cleave from 'cleave.js/react'
import 'cleave.js/dist/addons/cleave-phone.us'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from "react-redux"
import { fetchProviderContact } from "../../../redux/providerContacts/index"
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
  const rowData = useSelector((state) => state.providerContacts.rowData.data)


  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    dispatch(fetchProviderContact({dataId: id}))
  }, [id])


  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Show Provider Contact</title>
      </Helmet>
      <Card className='p-all'>
        <Row className='gy-1 gx-2'>
          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title'>
              <h5><b>Provider</b></h5>
            </Label>
            <div className={'trans-key-value'}><Phone size={15} className='me-1'></Phone><NavLink style={{fontWeight: '800'}} className='text-capitalize nav-link-item' to={`/users/${rowData.provider?.id}/edit`}>{rowData.provider?.name}</NavLink></div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title'>
              <h5><b>Visitor</b></h5>
            </Label>
            <div className={'trans-key-value'}><NavLink style={{color: '#000', fontWeight: '800'}} className='text-capitalize' to={`/users/${rowData.visitor?.id}/edit`}><Badge className='text-capitalize' color={'light-success'}>{rowData.visitor?.name}</Badge></NavLink></div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title'>
              <h5><b>Visitor Type</b></h5>
            </Label>
            <div className={'trans-key-value'}><div className='text-capitalize'>{rowData.visitor_type}</div></div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title'>
              <h5><b>Item</b></h5>
            </Label>
            <div className={'trans-key-value'}><NavLink style={{color: '#000', fontWeight: '800'}} className='text-capitalize' to={`/${rowData.item_type === 'provider' ? 'user' : rowData.item_type}s/${rowData.item_id}/edit`}><Badge className='text-capitalize' color={'light-danger'}>Show {rowData.item_type}</Badge></NavLink></div>
          </Col>

          <Col xs={12} md={12} className='mb-2'>
            <Label className='form-label trans-key-title'>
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
