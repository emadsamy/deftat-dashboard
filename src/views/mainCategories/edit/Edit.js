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
import { updateMainCategory, fetchMainCategory, addAvatar, closeModal } from "../../../redux/mainCategories/index"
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
    name: yup.string().required("Category Name is required").min(2, "Category Name is too short")
  })
  .required()

const Edit = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const defaultValues = {
    name: ''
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
  const rowData = useSelector((state) => state.mainCategories.rowData.data)
  const loading = useSelector((state) => state.mainCategories.update.loading)
  const success = useSelector((state) => state.mainCategories.update.success)
  const loadingAvatar = useSelector((state) => state.mainCategories.addAvatar.loading)
  const successAvatar = useSelector((state) => state.mainCategories.addAvatar.success)
  const [status, setStatus] = useState(false)

  // Avatar
  const [avatar, setAvatar] = useState(rowData.category_image ? rowData.category_image : (require('@src/assets/images/avatars/avatar-blank.png').default))
  const [categoryImg, setCategoryImg] = useState(null)
  const [isUploaded, setIsUploaded] = useState(false)

  const onChange = e => {
    e.preventDefault()
    setCategoryImg(e.target.files[0])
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
    dispatch(addAvatar({rowId: id, avatar: categoryImg}))
  }

  const onSubmit = data => {
    const newData = Object.assign(data, {rowId: id, isActive: status})
    dispatch(updateMainCategory(newData))
  }

  useEffect(() => {
    dispatch(fetchMainCategory({dataId: id}))
  }, [id])

  useEffect(() => {
    if (success) {
      navigate('/main-categories')
    }
  }, [success])

  useEffect(() => {
    setAvatar(rowData.category_image ? rowData.category_image : (require('@src/assets/images/avatars/avatar-blank.png').default))
    setStatus(parseInt(rowData.is_active) === 1)
    reset({ 
      name: rowData.category_name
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
        <title>{process.env.REACT_APP_NAME} | Edit Main Category</title>
      </Helmet>
      <Card className='p-all'>
        <Row tag='form' className='gy-1 gx-2' onSubmit={handleSubmit(onSubmit)}>
          <Col xs={12} md={12}>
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
          
          <Col xs={12} md={12}>
            <Label className='form-label' for='name'>
              Category Name
            </Label>
            <Controller
              name='name'
              control={control}
              render={({ field }) => (
                <Input id='name' {...register('name')} {...field} placeholder='Category Name' invalid={errors.name && true} />
              )}
            />
            {errors.name && <FormFeedback>{errors.name?.message}</FormFeedback>}
          </Col>
          
          <Col xs={12}>
            <div className='d-flex align-items-center'>
              <div className='form-check form-switch form-check-primary me-25'>
              <Input onChange={() => setStatus(!status)} checked={status} type='switch' id='billing-switch' name='billing-switch' />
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
              Status
              </label>
            </div>
          </Col>


            {/* { parseInt(rowData.is_active) === 1 ? <Col xs={12}>
              <div className='d-flex align-items-center'>
                <div className='form-check form-switch form-check-primary me-25'>
                  <Controller
                    name='isActive'
                    control={control}
                    render={({ field }) => (
                      <Input 
                        type='switch' 
                        id='billing-switch' 
                        name='billing-switch' 
                        {...register('isActive')} 
                        {...field} 
                        defaultChecked={parseInt(rowData.is_active) === 1} />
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
                Status
                </label>
              </div>
              {errors.isActive && <FormFeedback>{errors.isActive?.message}</FormFeedback>}
            </Col> : <Col xs={12}>
              <div className='d-flex align-items-center'>
                <div className='form-check form-switch form-check-primary me-25'>
                  <Controller
                    name='isActive'
                    control={control}
                    render={({ field }) => (
                      <Input 
                        type='switch' 
                        id='billing-switch' 
                        name='billing-switch' 
                        {...register('isActive')} 
                        {...field} />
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
                Status
                </label>
              </div>
              {errors.isActive && <FormFeedback>{errors.isActive?.message}</FormFeedback>}
            </Col>
            } */}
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
