// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react'
import { useNavigate, Navigate, useParams, useLocation } from 'react-router-dom'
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
import { updateAdmin, fetchAdmin, closeModal } from "../../../redux/admins/index"
import { GetJwt } from '../../../helpers/index'
import ChangePassword from './ChangePassword'
// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'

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

const schema = yup
  .object({
    name: yup.string().required("Name is required").min(2, "Name is too short"),
    email: yup.string().required("Email address is required").email("Email must be a valid email").min(6, "Email is too short")
  })
  .required()

const Edit = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const defaultValues = {
    name: '',
    email: ''
  }

  const {
    setError,
    clearErrors,
    reset,
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  })

  const dispatch = useDispatch()
  const rowData = useSelector((state) => state.admins.rowData.data)
  const loading = useSelector((state) => state.admins.update.loading)
  const success = useSelector((state) => state.admins.update.success)

  const onSubmit = data => {
    const newData = Object.assign(data, {rowId: id})
    dispatch(updateAdmin(newData))
  }

  useEffect(() => {
    dispatch(fetchAdmin({dataId: id}))
  }, [id])

  useEffect(() => {
    if (success) {
      navigate('/admins')
    }
  }, [success])

  useEffect(() => {
    reset({ 
      name: rowData.name,
      email: rowData.email
    })
  }, [rowData])

  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Edit Admin</title>
      </Helmet>
      <Card className='p-all'>
        <Row tag='form' className='gy-1 gx-2' onSubmit={handleSubmit(onSubmit)}>
          <Col xs={12} md={6}>
            <Label className='form-label' for='name'>
              Name
            </Label>
            <Controller
              name='name'
              control={control}
              render={({ field }) => (
                <Input id='name' {...register('name')} {...field} placeholder='John' invalid={errors.name && true} />
              )}
            />
            {errors.name && <FormFeedback>{errors.name?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='email'>
              Email
            </Label>
            <Controller
              name='email'
              control={control}
              render={({ field }) => (
                <Input id='email' {...register('email')} {...field} placeholder='example@example.com' invalid={errors.email && true} />
              )}
            />
            {errors.email && <FormFeedback>{errors.email?.message}</FormFeedback>}
          </Col>
          <Col className='text-end' xs={12}>
            <Button disabled={loading} type='submit' color='primary'>
              {loading ? <><Spinner color='white' size='sm' /> Loading..</> : 'Update'}
            </Button>
          </Col>
        </Row>

        <ChangePassword />
      </Card>
    </Fragment>
  )
}

export default Edit
