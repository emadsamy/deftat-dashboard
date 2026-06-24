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
import { updateSubCategory, fetchSubCategory, addAvatar, closeModal } from "../../../redux/subCategories/index"
import { helperMainCategories } from "../../../redux/helpers/helpers"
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

const schema = yup
  .object({
    name: yup.string().required("Sub Category Name is required").min(2, "Sub Category Name is too short")
  })
  .required()

const Edit = () => {

  const { id } = useParams()
  const navigate = useNavigate()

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
    resolver: yupResolver(schema)
  })

  const dispatch = useDispatch()
  const rowData = useSelector((state) => state.subCategories.rowData.data)
  const loading = useSelector((state) => state.subCategories.update.loading)
  const success = useSelector((state) => state.subCategories.update.success)
  const mainCategories = useSelector((state) => state.helpers.mainCategories.data)
  const mainCategoriesSuccess = useSelector((state) => state.helpers.mainCategories.success)
  const loadingAvatar = useSelector((state) => state.subCategories.addAvatar.loading)
  const successAvatar = useSelector((state) => state.subCategories.addAvatar.success)
  const [status, setStatus] = useState(false)

  // Avatar
  const [avatar, setAvatar] = useState(rowData.sub_category_image ? rowData.sub_category_image : (require('@src/assets/images/avatars/avatar-blank.png').default))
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
    // setAvatarCompleted(false)
  }

  // Upload Avatar
  function uploadAvatar() {
    dispatch(addAvatar({rowId: id, avatar: categoryImg}))
  }

  const onSubmit = data => {
    const newData = Object.assign(data, {rowId: id, isActive: status})
    dispatch(updateSubCategory(newData))
    // if (categoryImg) {
    //   dispatch(addAvatar({rowId: id, avatar: categoryImg}))
    // }
  }

  useEffect(() => {
    dispatch(fetchSubCategory({dataId: id}))
  }, [id])

  useEffect(() => {
    if (success) {
      navigate('/sub-categories')
    }
  }, [success])

  function selectMainCategory(index) {
    return <Col xs={12} md={6}>
    <Label className='form-label' for='mainCategory'>
      Choose Category
    </Label>
    <Controller
      control={control}
      name='mainCategory'
      render={({ field }) => (
        <Select
          // className={classnames('react-select', { 'is-invalid': errors.mainCategory && true })}
          id='mainCategory'
          isClearable={false}
          classNamePrefix='select'
          theme={selectThemeColors}
          options={mainCategories}
          defaultValue={mainCategories[index]}
          invalid={errors.mainCategory && true}
          {...register('mainCategory')}
          {...field}
        />
      )}
    />
    {errors.mainCategory && <FormFeedback>{errors.mainCategory?.message}</FormFeedback>}
  </Col>
  }

  useEffect(() => {
    setAvatar(rowData.sub_category_image ? rowData.sub_category_image : (require('@src/assets/images/avatars/avatar-blank.png').default))
    setStatus(parseInt(rowData.is_active) === 1)
    setValue('name', rowData.sub_category_name)
    dispatch(helperMainCategories())
  }, [rowData])

  async function categoriesProcess() {
    const newArr = [...mainCategories]
    const index = newArr.findIndex(ctr => ctr.value === parseInt(rowData.category_id))
    setValue('mainCategory', mainCategories[index])
    await selectMainCategory(index)
  }

  useEffect(() => {
    categoriesProcess()
  }, [mainCategories])


  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Edit Sub Category</title>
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

          <Col xs={6} md={6}>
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
          {selectMainCategory()}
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
