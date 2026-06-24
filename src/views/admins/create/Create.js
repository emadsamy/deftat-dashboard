// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import axios from 'axios'
import { Helmet } from 'react-helmet'

// ** Third Party Components
import Select from 'react-select'
import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Home, Check, X, Briefcase, ChevronDown, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Edit, Trash } from 'react-feather'
import classnames from 'classnames'
import Cleave from 'cleave.js/react'
import 'cleave.js/dist/addons/cleave-phone.us'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from "react-redux"
import { addAdmin, closeModal } from "../../../redux/admins/index"
import { GetJwt } from '../../../helpers/index'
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
    email: yup.string().required("Email address is required").email("Email must be a valid email").min(6, "Email is too short"),
    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password is too short")
      .matches(RegExp("(.*\\d.*)"), "8 Number"),
    confirmPassword: yup
      .string()
      .required("Confirm Password is required")
      .oneOf([yup.ref("password")], "Passwords does not match")
  })
  .required()

const Create = () => {
  // ** States
  const [avatar, setAvatar] = useState((require('@src/assets/images/avatars/avatar-blank.png').default))

  const defaultValues = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  }

  // ** Hooks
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
    resolver: yupResolver(schema),
    defaultValues
  })

  const dispatch = useDispatch()
  const loading = useSelector((state) => state.admins.add.loading)
  const success = useSelector((state) => state.admins.add.success)

  const navigate = useNavigate()

  const onSubmit = data => {
    dispatch(addAdmin(data))
  }

  useEffect(() => {
    if (success) {
      navigate('/admins')
    }
  }, [success])

  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Create Admin</title>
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
          <Col xs={12} md={6}>
            <Label className='form-label' for='password'>
              Password
            </Label>
            <Controller
              name='password'
              control={control}
              render={({ field }) => (
                <Input id='password' type='password' {...register('password')} {...field} placeholder='Password' invalid={errors.password && true} autoComplete={false} />
              )}
            />
            {errors.password && <FormFeedback>{errors.password?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='confirmPassword'>
              Confirm Password
            </Label>
            <Controller
              name='confirmPassword'
              control={control}
              render={({ field }) => (
                <Input id='confirmPassword' type='password' {...register('confirmPassword')} {...field} placeholder='Confirm Password' invalid={errors.confirmPassword && true}  autoComplete={false} />
              )}
            />
            {errors.confirmPassword && <FormFeedback>{errors.confirmPassword?.message}</FormFeedback>}
          </Col>
          <Col className='text-end' xs={12}>
            <Button disabled={loading} type='submit' color='primary'>
              {loading ? <><Spinner color='white' size='sm' /> Loading..</> : 'Create'}
            </Button>
          </Col>
        </Row>
      </Card>
    </Fragment>
  )
}

export default Create
