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
import { Home, Star, Mail, Phone, Smartphone, Check, X, Briefcase, ChevronDown, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Trash } from 'react-feather'
import classnames from 'classnames'
import Cleave from 'cleave.js/react'
import 'cleave.js/dist/addons/cleave-phone.us'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from "react-redux"
import { updateUser, assignPackage, fetchUser, addAvatar, verifyUser, closeModal } from "../../../redux/users/index"
import { helperPackages, helperSubCategories } from "../../../redux/helpers/helpers"
import { GetJwt } from '../../../helpers/index'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'

// ** Utils
import { selectThemeColors } from '@utils'
import countries from '../../../helpers/Countries'
import UpdatePassword from './ChangePassword'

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
    // choosePackage: yup.string().required("Name is required").min(4, "Name is too short"),
    phoneNumber: yup
    .number()
    .typeError('Must be a number')
    .required("Phone Number is required")
    .min(10, "Phone Number is too short")
  })
  .required()

const Edit = () => {

  const dispatch = useDispatch()
  const rowData = useSelector((state) => state.users.rowData.data)
  const subCategoriesSelected = useSelector((state) => state.users.rowData.subCategories)
  const loading = useSelector((state) => state.users.update.loading)
  const success = useSelector((state) => state.users.update.success)
  const successAvatar = useSelector((state) => state.users.addAvatar.success)
  const loadingAvatar = useSelector((state) => state.users.addAvatar.loading)

  const loadingEmail = useSelector((state) => state.users.verify.loadingEmail)
  const loadingPhone = useSelector((state) => state.users.verify.loadingPhone)
  const successVerify = useSelector((state) => state.users.verify.success)

  const packages = useSelector((state) => state.helpers.packages.data)
  const successPackages = useSelector((state) => state.helpers.packages.success)
  const loadingPackages = useSelector((state) => state.helpers.packages.loading)

  const subCategories = useSelector((state) => state.helpers.subCategories.data)

  const [categoriesFilter, setCategoriesFilter] = useState(null)

  // ** States
  const [avatar, setAvatar] = useState(rowData.avatar ? rowData.avatar : (require('@src/assets/images/avatars/avatar-blank.png').default))
  const [userImg, setUserImg] = useState(null)
  const [isUploaded, setIsUploaded] = useState(false)
  const [avatarCompleted, setAvatarCompleted] = useState(false)

  const { id } = useParams()
  const navigate = useNavigate()

  const {
    setError,
    clearErrors,
    reset,
    register,
    handleSubmit,
    handleChange,
    setValue,
    control,
    watch,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  })

  const onChange = e => {
    e.preventDefault()
    setUserImg(e.target.files[0])
    const reader = new FileReader(),
    files = e.target.files
    reader.onload = function () {
      setAvatar(reader.result)
    }
    reader.readAsDataURL(files[0])
    setIsUploaded(true)
    setAvatarCompleted(false)
  }

  const handleImgReset = () => {
    // setAvatar(rowData.avatar ? rowData.avatar : require('@src/assets/images/avatars/avatar-blank.png').default)
    if (userImg) {
      const reader = new FileReader()
      reader.onload = function () {
        setAvatar(reader.result)
      }
      reader.readAsDataURL(userImg)
    } else {
      if (rowData.avatar) {
        setAvatar(rowData.avatar)
      } else {
        setAvatar(require('@src/assets/images/avatars/avatar-blank.png').default)
      }
    }
    // setAvatar(userImg ? userImg : rowData.avatar ? rowData.avatar : require('@src/assets/images/avatars/avatar-blank.png').default)
    setIsUploaded(false)
  }

  const onSubmit = data => {  
    const newData = Object.assign(data, {rowId: id, userAvatar: userImg})
    dispatch(updateUser(newData))
  }

  useEffect(() => {
    dispatch(fetchUser({dataId: id}))
  }, [dispatch])

  useEffect(() => {
    if (success) {
      navigate('/users')
    }
  }, [success])
  
  // Upload Avatar
  function uploadAvatar() {
    dispatch(addAvatar({rowId: id, userAvatar: userImg}))
  }
  
  useEffect(() => {
    if (successAvatar) {
      setIsUploaded(false)
      dispatch(closeModal())
      setAvatarCompleted(true)
    }
  }, [successAvatar])
  
  function selectCountry(index) {
    return <Col xs={12} md={4}>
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
          defaultValue={countries[index]}
          invalid={errors.countryCode && true}
          {...register('countryCode')}
          {...field}
        />
      )}
    />
    {errors.countryCode && <FormFeedback>{errors.countryCode?.message}</FormFeedback>}
  </Col>
  }

  function changePackageHandle(val) {
    dispatch(assignPackage({userId: rowData.id, packageId: val.value}))
  }

  useEffect(() => {
    setAvatar(rowData.avatar ? rowData.avatar : (require('@src/assets/images/avatars/avatar-blank.png').default))

    // Select Country
    const newArr = [...countries]
    const index = newArr.findIndex(ctr => ctr.value === parseInt(rowData.country_code))
    selectCountry(index)

    reset({ 
      name: rowData.name,
      email: rowData.email,
      phoneNumber: rowData.phone_number,
      // providerService: rowData.user_type === 'Service Provider',
      countryCode: countries[index]
      
    })

    // renderServiceProvider()
    dispatch(helperPackages())
  }, [rowData])

  async function verifyData(id, type) {
    await dispatch(verifyUser({userId: id, userType: type, route: 'edit'}))
    dispatch(closeModal())
  }

  useEffect(() => {
    dispatch(helperSubCategories())
  }, [dispatch])

  useEffect(() => {
    if (subCategoriesSelected) {
      const categoriesFilterd = []
      let value = ""
      let label = ""
      subCategoriesSelected.map((row, idx) => {
        value = row.sub_category.id
        label = row.sub_category.sub_category_name
        categoriesFilterd.push({value, label})
      })
      setCategoriesFilter(categoriesFilterd)
      setValue('subCategories', categoriesFilterd)
    }

  }, [subCategoriesSelected])

  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Edit User</title>
      </Helmet>
      <Card className='p-all'>
        <Row>
          <Col xs={12} md={7}>
            <div className='d-flex mb-2'>
              <div className='me-25 position-relative'>
                <img className='rounded me-50' src={avatar} alt='Generic placeholder image' height='100' width='100' />
                {loadingAvatar ? <div className='avatar-backdrop'><Spinner color='white' size='bg' /></div> : ''}
              </div>
              <div className='d-flex align-items-end mt-75 ms-1'>
                <div>
                  {
                    isUploaded ? <Button onClick={uploadAvatar} tag={Label} className='mb-75 me-75' size='sm' color='primary'>
                    Upload
                  </Button> : ''
                  }
                  <Button disabled={loadingAvatar} tag={Label} className='mb-75 me-75' size='sm' color='info'>
                    Choose File
                    <Input type='file' onChange={onChange} hidden accept='image/*' encType="multipart/form-data" />
                  </Button>
                  {/* <Button disabled={loadingAvatar || avatarCompleted} className='mb-75' color='secondary' size='sm' outline onClick={handleImgReset}>
                    Reset
                  </Button> */}
                  <p className='mb-0'>Allowed JPG, GIF or PNG.</p>
                </div>
              </div>
            </div>
          </Col>

          <Col className='d-flex align-items-start justify-content-end' xs={12} md={5}>
            <Button tag={'button'} disabled={rowData.email_verified_at !== null} onClick={() => verifyData(rowData && rowData.id, 'email')} className='text-capitalize cursor-pointer me-1' color={rowData && rowData.email_verified_at !== null ? 'success' : 'secondary'}>
              {loadingEmail ? <div className='d-flex align-items-center'><Spinner className='me-1' color='white' size={'sm'} />  Loading...</div> : <>
                <Mail size={16} className='align-middle me-25' />
                <span className='align-middle ms-25'>{rowData && rowData.email_verified_at !== null ? 'Email Verified' : 'Verify Email'}</span>
              </>}
            </Button>

            <Button tag={'button'} disabled={rowData.phone_verify_at !== null} onClick={() => verifyData(rowData && rowData.id, 'phone')} className='text-capitalize cursor-pointer me-1' color={rowData && rowData.phone_verify_at !== null ? 'success' : 'secondary'}>
              {loadingPhone ? <div className='d-flex align-items-center'><Spinner className='me-1' color='white' size={'sm'} />  Loading...</div> : <>
                <Smartphone size={16} className='align-middle me-25' />
                <span className='align-middle ms-25'>{rowData && rowData.phone_verify_at !== null ? 'Phone Verified' : 'Verify Phone'} ({rowData.verify_code})</span>
              </>}
            </Button>
          </Col>
        </Row>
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
          {selectCountry()}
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
                  // defaultValue={subCategories.slice(0, 2).map((i) => i)}
                  defaultValue={categoriesFilter}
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
          <Col className='text-end' xs={12}>
            <Button disabled={loading} type='submit' color='primary'>
              {loading ? <><Spinner color='white' size='sm' /> Loading..</> : 'Update'}
            </Button>
          </Col>
        </Row>

        {/* Choose Package */}
        <Row tag='div' className='mt-2'>
          <Col xs={12} md={12}>
          <Label className='form-label' for='choosePackage'>
            Assing Package To User
          </Label>
          <br />
          {!loadingPackages && successPackages ? <Select
            id='choosePackage'
            isClearable={false}
            classNamePrefix='select'
            theme={selectThemeColors}
            options={packages}
            defaultValue={packages.filter(({value}) => value === parseInt(rowData.package_id))}
            onChange={changePackageHandle}
          />  : <div className='d-flex align-items-center'><Spinner className='mr-2' color='#FFE03D' size='sm' /> <span className='pl-2'>Loading..</span></div>}
          </Col>
        </Row>

        {/* Update Password */}
        <UpdatePassword />
      </Card>
    </Fragment>
  )
}

export default Edit
