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
import { updateUser, updatePassword, fetchUser, addAvatar, closeModal } from "../../../redux/users/index"
import { GetJwt } from '../../../helpers/index'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'

// ** Utils
import { selectThemeColors } from '@utils'
import countries from '../../../helpers/Countries'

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
    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password is too short"),
    confirmPassword: yup
      .string()
      .required("Confirm Password is required")
      .oneOf([yup.ref("password")], "Passwords does not match")
  })
  .required()

const UpdatePassword = () => {

  const dispatch = useDispatch()
  const loadingPassword = useSelector((state) => state.users.password.loading)
  const successPassword = useSelector((state) => state.users.password.success)

  const { id } = useParams()
  const navigate = useNavigate()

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

  const onSubmit = data => {  
    const newData = Object.assign(data, {rowId: id})
    dispatch(updatePassword(newData))
  }

  useEffect(() => {
    dispatch(fetchUser({dataId: id}))
  }, [dispatch])

  useEffect(() => {
    if (successPassword) {
        reset({ 
            password:'',
            confirmPassword: ''
        })
    }
  }, [successPassword])

  return (
    <Fragment>
      <Row tag='form' className='gy-1 gx-2 mt-2' onSubmit={handleSubmit(onSubmit)}>
        <Col xs={12} md={6}>
        <Label className='form-label' for='password'>
            Password
        </Label>
        <Controller
            name='password'
            control={control}
            render={({ field }) => (
            <Input id='password' type='password' {...register('password')} {...field} placeholder='Password' invalid={errors.password && true} autocomplete="false" />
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
            <Input id='confirmPassword' type='password' {...register('confirmPassword')} {...field} placeholder='Confirm Password' invalid={errors.confirmPassword && true} autocomplete="false" />
            )}
        />
        {errors.confirmPassword && <FormFeedback>{errors.confirmPassword?.message}</FormFeedback>}
        </Col>
        <Col className='text-end' xs={12}>
        <Button disabled={loadingPassword} type='submit' className='' color='primary'>
            {loadingPassword ? <><Spinner color='white' size='sm' /> Loading..</> : 'Update Password'}
        </Button>
        </Col>
      </Row>
    </Fragment>
  )
}

export default UpdatePassword
