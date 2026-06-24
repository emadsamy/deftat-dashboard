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
import { addSubCategory, closeModal } from "../../../redux/subCategories/index"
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

const Create = () => {
  // ** States
  const [avatar, setAvatar] = useState((require('@src/assets/images/avatars/avatar-blank.png').default))

  const defaultValues = {
    name: '',
    isActive: true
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

  const navigate = useNavigate()

  const dispatch = useDispatch()
  const loading = useSelector((state) => state.subCategories.add.loading)
  const success = useSelector((state) => state.subCategories.add.success)
  const mainCategories = useSelector((state) => state.helpers.mainCategories.data)

  const onSubmit = data => {
    dispatch(addSubCategory(data))
  }

  useEffect(() => {
    dispatch(helperMainCategories())
  }, [dispatch])

  useEffect(() => {
    reset({mainCategory: mainCategories[0]})
  }, [mainCategories])

  useEffect(() => {
    if (success) {
      navigate('/sub-categories')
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
        <title>{process.env.REACT_APP_NAME} | Create Sub Category</title>
      </Helmet>
      <Card className='p-all'>
        <Row tag='form' className='gy-1 gx-2' onSubmit={handleSubmit(onSubmit)}>
          <Col xs={6} md={6}>
            <Label className='form-label' for='name'>
              Sub Category Name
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
          <Col xs={6} md={6}>
            <Label className='form-label' for='mainCategory'>
              Choose Main Category
            </Label>
            <Controller
              control={control}
              name='mainCategory'
              render={({ field }) => (
                <Select
                  id='mainCategory'
                  classNamePrefix='select'
                  theme={selectThemeColors}
                  options={mainCategories}
                  defaultValue={mainCategories[0]}
                  invalid={errors.mainCategory && true}
                  {...register('mainCategory')}
                  {...field}
                />
              )}
            />
            {errors.mainCategory && <FormFeedback>{errors.mainCategory?.message}</FormFeedback>}
          </Col>
          <Col xs={12}>
            <div className='d-flex align-items-center'>
              <div className='form-check form-switch form-check-primary me-25'>
                <Controller
                  name='isActive'
                  control={control}
                  render={({ field }) => (
                    <Input type='switch' id='billing-switch' name='billing-switch' {...register('isActive')} {...field} defaultChecked />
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
              Active
              </label>
            </div>
            {errors.isActive && <FormFeedback>{errors.isActive?.message}</FormFeedback>}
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
