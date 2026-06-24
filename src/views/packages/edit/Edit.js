// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react';
import { useNavigate, Navigate, useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Helmet } from 'react-helmet';
import ColorPicker from 'react-best-gradient-color-picker';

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
import { updatePackage, fetchPackage, addAvatar, closeModal } from "../../../redux/packages/index"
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
  Dropdown,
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
    packageName: yup.string().required("Package Name is required").min(2, "Package Name is too short"),
    packageSlug: yup.string().required("Package Slug is required").min(2, "Package Slug is too short"),
    description: yup.string().required("Description is required").min(2, "Description is too short"),
    price: yup.number().typeError('Must be a number').required("Price is required"),
    numberOfServices: yup.number().typeError('Must be a number').required("Number Of Services is required"),
    numberOfImagesPerServices: yup.number().typeError('Must be a number').required("Number Of Images Services is required")
  })
  .required()

const Edit = () => {

  const dispatch = useDispatch()

  const rowData = useSelector((state) => state.packages.rowData.data)
  const loading = useSelector((state) => state.packages.update.loading)
  const success = useSelector((state) => state.packages.update.success)
  const loadingAvatar = useSelector((state) => state.packages.addAvatar.loading)
  const successAvatar = useSelector((state) => state.packages.addAvatar.success)

  const [color, setColor] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggle = () => setDropdownOpen((prevState) => !prevState);

  const [searchPackage, setSearchPackage] = useState(false)
  const [tasksNotifications, setTasksNotifications] = useState(false)
  const [hasCondition, setHasCondition] = useState(false)
  const [isPublic, setIsPublic] = useState(false)
  const [phoneStatus, setPhoneStatus] = useState(false)
  const [perMonth, setPerMonth] = useState(false)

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
    setValue,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  })

  // Avatar
  const [avatar, setAvatar] = useState(rowData.image ? rowData.image : (require('@src/assets/images/avatars/avatar-blank.png').default))
  const [packageImg, setPackageImg] = useState(null)
  const [isUploaded, setIsUploaded] = useState(false)

  const onChange = e => {
    e.preventDefault()
    setPackageImg(e.target.files[0])
    const reader = new FileReader(),
    files = e.target.files
    reader.onload = function () {
      setAvatar(reader.result)
    }
    reader.readAsDataURL(files[0])
    setIsUploaded(true)
  }

  // Upload Avatar
  function uploadAvatar() {
    dispatch(addAvatar({rowId: id, avatar: packageImg}))
  }

  const onSubmit = data => {
    const newData = Object.assign(data, {
      rowId: id, 
      packageSearch: searchPackage,
      tasksNotifications,
      condition: hasCondition,
      public: isPublic,
      phoneStatus: phoneStatus,
      perMonth: perMonth,
      color
    })
    dispatch(updatePackage(newData))
  }

  useEffect(() => {
    dispatch(fetchPackage({dataId: id}))
  }, [id])

  useEffect(() => {
    if (success) {
      navigate('/packages')
    }
  }, [success])

  useEffect(() => {
    setIsUploaded(false)
  }, [successAvatar])

  useEffect(() => {
    setAvatar(rowData.image ? rowData.image : (require('@src/assets/images/avatars/avatar-blank.png').default))
    setSearchPackage(rowData.search_package_priority === 'High')
    setTasksNotifications(parseInt(rowData.tasks_notification_criteria) === 1)
    setHasCondition(parseInt(rowData.has_condition) === 1)
    setIsPublic(parseInt(rowData.is_public) === 1)
    setPhoneStatus(parseInt(rowData.phone_status) === 1)
    setPerMonth(parseInt(rowData.per_month) === 1)
    setColor(rowData.color)
    
    reset({ 
      packageName: rowData.package_name,
      packageSlug: rowData.slug,
      // color: rowData.color,
      description: rowData.description,
      price: rowData.price,
      numberOfServices: rowData.number_of_services,
      numberOfImagesPerServices: rowData.number_of_images_per_service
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
        <title>{process.env.REACT_APP_NAME} | Edit Package</title>
      </Helmet>
      <Card className='p-all'>
        <Row tag='form' className='gy-1 gx-2' onSubmit={handleSubmit(onSubmit)}>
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

          <Col xs={12} md={6}>
            <Label className='form-label' for='packageName'>
              Package Name
            </Label>
            <Controller
              name='packageName'
              control={control}
              render={({ field }) => (
                <Input id='packageName' {...register('packageName')} {...field} placeholder='Package Name' invalid={errors.packageName && true} />
              )}
            />
            {errors.packageName && <FormFeedback>{errors.packageName?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='color'>
              Colour
            </Label>
            <Dropdown isOpen={dropdownOpen} toggle={toggle}>
              <DropdownToggle className={`gradient-color-picker`}>
                Select colour
                <div className='gcp-background' style={{background: `${color}`}}></div>
              </DropdownToggle>
              <DropdownMenu className='gradient-color-picker-container'>
                <ColorPicker value={color} onChange={setColor} />
              </DropdownMenu>
            </Dropdown>
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='price'>
              Price
            </Label>
            <Controller
              name='price'
              control={control}
              render={({ field }) => (
                <Input id='price' {...register('price')} {...field} placeholder='10$' invalid={errors.price && true} />
              )}
            />
            {errors.price && <FormFeedback>{errors.price?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='packageSlug'>
              Package Slug
            </Label>
            <Controller
              name='packageSlug'
              control={control}
              render={({ field }) => (
                <Input id='packageSlug' {...register('packageSlug')} {...field} placeholder='Slug' invalid={errors.packageSlug && true} />
              )}
            />
            {errors.packageSlug && <FormFeedback>{errors.packageSlug?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='numberOfServices'>
              Number Of Services
            </Label>
            <Controller
              name='numberOfServices'
              control={control}
              render={({ field }) => (
                <Input id='numberOfServices' {...register('numberOfServices')} {...field} placeholder='1' invalid={errors.numberOfServices && true} />
              )}
            />
            {errors.numberOfServices && <FormFeedback>{errors.numberOfServices?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='numberOfImagesPerServices'>
              Number Of Images Per Service
            </Label>
            <Controller
              name='numberOfImagesPerServices'
              control={control}
              render={({ field }) => (
                <Input id='numberOfImagesPerServices' {...register('numberOfImagesPerServices')} {...field} placeholder='1' invalid={errors.numberOfImagesPerServices && true} />
              )}
            />
            {errors.numberOfImagesPerServices && <FormFeedback>{errors.numberOfImagesPerServices?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={12}>
            <Label className='form-label' for='description'>
              Description
            </Label>
            <Controller
              name='description'
              control={control}
              render={({ field }) => (
                <Input type='textarea' rows='2' id='description' {...register('description')} {...field} placeholder='For Example: 10 Services | 5 Tasks | Appear on search ...etc' invalid={errors.description && true} />
              )}
            />
            {errors.description && <FormFeedback>{errors.description?.message}</FormFeedback>}
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
            <Input type='checkbox' id='searchPackage' onChange={() => setSearchPackage(!searchPackage)} checked={searchPackage} />
              <Label className='form-check-label' for='searchPackage'>
                Search Package Priority
              </Label>
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
            <Input type='checkbox' id='tasksNotifications' onChange={() => setTasksNotifications(!tasksNotifications)} checked={tasksNotifications} />
              <Label className='form-check-label' for='tasksNotifications'>
              Tasks Notifications Criteria
              </Label>
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
            <Input type='checkbox' id='hasCondition' onChange={() => setHasCondition(!hasCondition)} checked={hasCondition} />
              <Label className='form-check-label' for='hasCondition'>
                Has Condition
              </Label>
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
            <Input type='checkbox' id='public' onChange={() => setIsPublic(!isPublic)} checked={isPublic} />
              <Label className='form-check-label' for='public'>
                Public
              </Label>
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
            <Input type='checkbox' id='phoneStatus' onChange={() => setPhoneStatus(!phoneStatus)} checked={phoneStatus} />
              <Label className='form-check-label' for='phoneStatus'>
                Phone Status
              </Label>
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
            <Input type='checkbox' id='perMonth' onChange={() => setPerMonth(!perMonth)} checked={perMonth} />
              <Label className='form-check-label' for='perMonth'>
                Per Month
              </Label>
            </div>
          </Col>

          <Col className='text-end' xs={12}>
            <Button disabled={loading} type='submit' className='mt-2' color='primary'>
              {loading ? <><Spinner color='white' size='sm' /> Loading..</> : 'Update'}
            </Button>
          </Col>
        </Row>
      </Card>
    </Fragment>
  )
}

export default Edit
