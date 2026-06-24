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
import { addUser, closeModal } from "../../../redux/users/index"
import { helperSubCategories } from "../../../redux/helpers/helpers"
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
    name: yup.string().required("Name is required").min(4, "Name is too short"),
    email: yup.string().required("Email address is required").email("Email must be a valid email").min(6, "Email is too short"),
    phoneNumber: yup
    .number()
    .typeError('Must be a number')
    .required("Phone Number is required")
    .min(10, "Phone Number is too short"),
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

const Create = () => {
  // ** States
  const [avatar, setAvatar] = useState((require('@src/assets/images/avatars/avatar-blank.png').default))
  const [userImg, setUserImg] = useState()

  const defaultValues = {
    name: '',
    email: '',
    phoneNumber: '',
    countryCode: countries[0],
    password: '',
    confirmPassword: '',
    invitationCode: '',
    providerService: false,
    subCategories: ''
  }

  // ** Hooks
  const {
    setError,
    clearErrors,
    reset,
    register,
    setValue,
    handleSubmit,
    control,
    watch,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues
  })

  const navigate = useNavigate()

  const dispatch = useDispatch()
  const loading = useSelector((state) => state.users.add.loading)
  const success = useSelector((state) => state.users.add.success)
  const subCategories = useSelector((state) => state.helpers.subCategories.data)

  const onChangeImage = e => {
    e.preventDefault()
    setUserImg(e.target.files[0])
    const reader = new FileReader(),
    files = e.target.files
    reader.onload = function () {
      setAvatar(reader.result)
    }
    reader.readAsDataURL(files[0])
  }

  const handleImgReset = () => {
    setAvatar(require('@src/assets/images/avatars/avatar-blank.png').default)
  }

  const onSubmit = async data => {
    const newData = Object.assign(data, {userAvatar: userImg})
    dispatch(addUser(newData))
  }

  useEffect(() => {
    dispatch(helperSubCategories())
  }, [dispatch])

  useEffect(() => {
    // setValue('subCategories', [subCategories[2], subCategories[3]])
  }, [subCategories])

  useEffect(() => {
    if (success) {
      navigate('/users')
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
        <title>{process.env.REACT_APP_NAME} | Create User</title>
      </Helmet>
      <Card className='p-all'>
        <div className='d-flex mb-2'>
          <div className='me-25'>
            <img className='rounded me-50' src={avatar} alt='Generic placeholder image' height='100' width='100' />
          </div>
          <div className='d-flex align-items-end mt-75 ms-1'>
            <div>
              <Button tag={Label} className='mb-75 me-75' size='sm' color='primary'>
                Upload
                <Input type='file' onChange={onChangeImage} hidden accept='image/*' encType="multipart/form-data" />
              </Button>
              <Button className='mb-75' color='secondary' size='sm' outline onClick={handleImgReset}>
                Reset
              </Button>
              <p className='mb-0'>Allowed JPG, GIF or PNG.</p>
            </div>
          </div>
        </div>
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
          <Col xs={12} md={4}>
            <Label className='form-label' for='countryCode'>
              Country Code
            </Label>
            <Controller
              control={control}
              name='countryCode'
              render={({ field }) => (
                <Select
                  // className={classnames('react-select', { 'is-invalid': errors.countryCode && true })}
                  id='countryCode'
                  isClearable={false}
                  classNamePrefix='select'
                  theme={selectThemeColors}
                  options={countries}
                  // defaultValue={countries[0]}
                  invalid={errors.countryCode && true}
                  {...register('countryCode')}
                  {...field}
                />
              )}
            />
            {errors.countryCode && <FormFeedback>{errors.countryCode?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={8}>
            <Label className='form-label' for='phoneNumber'>
              Phone Number
            </Label>
            <Controller
              name='phoneNumber'
              control={control}
              render={({ field }) => (
                <Input id='phoneNumber' {...register('phoneNumber')} {...field} placeholder='123 456 789' invalid={errors.phoneNumber && true} />
              )}              />
            {errors.phoneNumber && <FormFeedback>{errors.phoneNumber?.message}</FormFeedback>}
          </Col>
          {/* <Col xs={12} md={6}>
            <Label className='form-label' for='category'>
              Choose Category
            </Label>
            <Controller
              control={control}
              name='category'
              render={({ field }) => (
                <Select
                  // className={classnames('react-select', { 'is-invalid': errors.countryCode && true })}
                  id='category'
                  isClearable={true}
                  classNamePrefix='select'
                  theme={selectThemeColors}
                  options={subCategories}
                  isMulti
                  closeMenuOnSelect={false}
                  invalid={errors.category && true}
                  {...register('category')}
                  {...field}
                />
              )}
            />
            {errors.category && <FormFeedback>{errors.category?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='package'>
              Choose Package
            </Label>
            <Controller
              control={control}
              name='package'
              render={({ field }) => (
                <Select
                  // className={classnames('react-select', { 'is-invalid': errors.countryCode && true })}
                  id='package'
                  isClearable={false}
                  classNamePrefix='select'
                  theme={selectThemeColors}
                  options={packageOptions}
                  invalid={errors.package && true}
                  {...register('package')}
                  {...field}
                />
              )}
            />
            {errors.package && <FormFeedback>{errors.package?.message}</FormFeedback>}
          </Col> */}
          <Col xs={12} md={6}>
            <Label className='form-label' for='password'>
              Password
            </Label>
            <Controller
              name='password'
              control={control}
              render={({ field }) => (
                <Input id='password' type='password' {...register('password')} {...field} placeholder='Password' invalid={errors.password && true} />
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
                <Input id='confirmPassword' type='password' {...register('confirmPassword')} {...field} placeholder='Confirm Password' invalid={errors.confirmPassword && true} />
              )}
            />
            {errors.confirmPassword && <FormFeedback>{errors.confirmPassword?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='invitationCode'>
              Invitation Code
            </Label>
            <Controller
              name='invitationCode'
              control={control}
              render={({ field }) => (
                <Input id='invitationCode' {...register('invitationCode')} {...field} placeholder='Invitation Code (Optional)' invalid={errors.invitationCode && true} />
              )}
            />
            {errors.invitationCode && <FormFeedback>{errors.invitationCode?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='subCategories'>
              Select Multiple Category
            </Label>
            <Controller
              control={control}
              name='subCategories'
              render={({ field }) => (
                <Select
                  // className={classnames('react-select', { 'is-invalid': errors.countryCode && true })}
                  id='subCategories'
                  isClearable={true}
                  classNamePrefix='select'
                  theme={selectThemeColors}
                  options={subCategories}
                  // defaultValue={[subCategories[2], subCategories[3]]}
                  isMulti
                  closeMenuOnSelect={false}
                  invalid={errors.subCategories && true}
                  {...register('subCategories')}
                  {...field}
                />
              )}
            />
            {errors.subCategories && <FormFeedback>{errors.subCategories?.message}</FormFeedback>}
          </Col>
          <Col xs={12}>
            <div className='d-flex align-items-center'>
              <div className='form-check form-switch form-check-primary me-25'>
                <Controller
                  name='providerService'
                  control={control}
                  render={({ field }) => (
                    <Input type='switch' id='billing-switch' name='billing-switch' {...register('providerService')} {...field} defaultChecked={false} />
                  )}
                />
                <Label className='form-check-label' htmlFor='billing-switch'>
                  <span className='switch-icon-left'>
                    <Check size={14} />
                  </span>
                  <span className='switch-icon-right'>
                    <X size={14} />
                  </span>
                </Label>
              </div>
              <label className='form-check-label fw-bolder' htmlFor='billing-switch'>
              Are you a service provider?
              </label>
            </div>
            {errors.providerService && <FormFeedback>{errors.providerService?.message}</FormFeedback>}
          </Col>
          <Col className='text-end' xs={12}>
            <Button disabled={loading} type='submit' className='' color='primary'>
              {loading ? <><Spinner color='white' size='sm' /> Loading..</> : 'Create'}
            </Button>
          </Col>
        </Row>
      </Card>
    </Fragment>
  )
}

export default Create
