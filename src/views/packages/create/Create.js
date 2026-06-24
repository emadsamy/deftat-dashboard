// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import axios from 'axios';
import { Helmet } from 'react-helmet';
import ColorPicker from 'react-best-gradient-color-picker';

// ** Third Party Components
import Select from 'react-select'
import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Home, Check, X, Briefcase, ChevronDown, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Edit, Trash, DownloadCloud } from 'react-feather'
import classnames from 'classnames'
import Cleave from 'cleave.js/react'
import 'cleave.js/dist/addons/cleave-phone.us'
import toast from 'react-hot-toast'
import { useDropzone } from 'react-dropzone'
import { useDispatch, useSelector } from "react-redux"
import { addPackage, closeModal } from "../../../redux/packages/index"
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
  ListGroupItem,
  ListGroup,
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

const Create = () => {
  // ** States
  const [avatar, setAvatar] = useState((require('@src/assets/images/avatars/avatar-blank.png').default))
  const [mainImg, setMainImg] = useState()
  const [color, setColor] = useState('linear-gradient(52deg, #17B391 0%, #18B277 100%)');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggle = () => setDropdownOpen((prevState) => !prevState);
  const navigate = useNavigate()

  const dispatch = useDispatch()
  const loading = useSelector((state) => state.packages.add.loading)
  const success = useSelector((state) => state.packages.add.success)

  const defaultValues = {
    packageName: '',
    packageSlug: '',
    description: '',
    price: 0,
    // color: '#000000',
    numberOfServices: 0,
    numberOfImagesPerServices: 0,
    packageSearch: false,
    tasksNotifications: false,
    condition: false,
    public: false,
    phoneStatus: false,
    perMonth: false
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

  const onChangeImage = e => {
    e.preventDefault()
    setMainImg(e.target.files[0])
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
    const newData = Object.assign(data, {packageMainImg: mainImg, color})
    dispatch(addPackage(newData))
  }

  useEffect(() => {
    if (success) {
      navigate('/packages')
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
        <title>{process.env.REACT_APP_NAME} | Create Task</title>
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
          {/* <Col xs={12} md={4}>
            <Label className='form-label' for='userId'>
              Choose User
            </Label>
            <Controller
              control={control}
              name='userId'
              render={({ field }) => (
                <Select
                  // className={classnames('react-select', { 'is-invalid': errors.userId && true })}
                  id='userId'
                  isClearable={false}
                  classNamePrefix='select'
                  theme={selectThemeColors}
                  options={users}
                  defaultValue={users[0]}
                  invalid={errors.userId && true}
                  {...register('userId')}
                  {...field}
                />
              )}
            />
            {errors.userId && <FormFeedback>{errors.userId?.message}</FormFeedback>}
          </Col> */}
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
            {/* <Controller
              name='color'
              control={control}
              render={({ field }) => (
                <Input className='input-color' type='color' id='color' {...register('color')} {...field} placeholder='10$' invalid={errors.color && true} />
              )}
            />
            {errors.color && <FormFeedback>{errors.color?.message}</FormFeedback>} */}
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
              <Controller
                name='packageSearch'
                control={control}
                render={({ field }) => (
                  <Input name='packageSearch' {...register('packageSearch')} {...field} type='checkbox' id='packageSearch' invalid={errors.packageSearch && true} />
                )}
              />
              <Label className='form-check-label' for='packageSearch'>
                Search Package Priority
              </Label>
             </div>
            {errors.packageSearch && <FormFeedback>{errors.packageSearch?.message}</FormFeedback>}
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
              <Controller
                name='tasksNotifications'
                control={control}
                render={({ field }) => (
                  <Input name='tasksNotifications' {...register('tasksNotifications')} {...field} type='checkbox' id='tasksNotifications' invalid={errors.tasksNotifications && true} />
                )}
              />
              <Label className='form-check-label' for='tasksNotifications'>
                Tasks Notifications Criteria
              </Label>
             </div>
            {errors.tasksNotifications && <FormFeedback>{errors.tasksNotifications?.message}</FormFeedback>}
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
              <Controller
                name='condition'
                control={control}
                render={({ field }) => (
                  <Input name='condition' {...register('condition')} {...field} type='checkbox' id='condition' invalid={errors.condition && true} />
                )}
              />
              <Label className='form-check-label' for='condition'>
                Has Condition
              </Label>
             </div>
            {errors.condition && <FormFeedback>{errors.condition?.message}</FormFeedback>}
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
              <Controller
                name='public'
                control={control}
                render={({ field }) => (
                  <Input name='public' {...register('public')} {...field} type='checkbox' id='public' invalid={errors.public && true} />
                )}
              />
              <Label className='form-check-label' for='public'>
                Public
              </Label>
             </div>
            {errors.public && <FormFeedback>{errors.public?.message}</FormFeedback>}
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
              <Controller
                name='phoneStatus'
                control={control}
                render={({ field }) => (
                  <Input name='phoneStatus' {...register('phoneStatus')} {...field} type='checkbox' id='phoneStatus' invalid={errors.phoneStatus && true} />
                )}
              />
              <Label className='form-check-label' for='phoneStatus'>
                Phone Status
              </Label>
             </div>
            {errors.phoneStatus && <FormFeedback>{errors.phoneStatus?.message}</FormFeedback>}
          </Col>

          <Col xs={12} md={6}>
            <div className='form-check form-check-primary'>
              <Controller
                name='perMonth'
                control={control}
                render={({ field }) => (
                  <Input name='perMonth' {...register('perMonth')} {...field} type='checkbox' id='perMonth' invalid={errors.perMonth && true} />
                )}
              />
              <Label className='form-check-label' for='perMonth'>
                Per Month
              </Label>
             </div>
            {errors.perMonth && <FormFeedback>{errors.perMonth?.message}</FormFeedback>}
          </Col>

          <Col className='text-end' xs={12}>
            <Button disabled={loading} type='submit' className='mt-2' color='primary'>
              {loading ? <><Spinner color='white' size='sm' /> Loading..</> : 'Create'}
            </Button>
          </Col>
        </Row>
      </Card>
    </Fragment>
  )
}

export default Create
