// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet'

// ** Third Party Components
import Select from 'react-select'
import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Home, Check, X, Briefcase, ChevronDown, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Edit, Trash } from 'react-feather'
import { useDispatch, useSelector } from "react-redux"
import { addQuestion, closeModal } from "../../../redux/questions/index"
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
    title: yup.string().required("Title is required").min(2, "Title is too short"),
    body: yup.string().required("Body is required").min(2, "Body is too short")
  })
  .required()

const Create = () => {

  const defaultValues = {
    title: '',
    body: '',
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
  const loading = useSelector((state) => state.questions.add.loading)
  const success = useSelector((state) => state.questions.add.success)

  const onSubmit = data => {
    dispatch(addQuestion(data))
  }

  useEffect(() => {
    if (success) {
      navigate('/questions')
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
        <title>{process.env.REACT_APP_NAME} | Create Question</title>
      </Helmet>
      <Card className='p-all'>
        <Row tag='form' className='gy-1 gx-2' onSubmit={handleSubmit(onSubmit)}>
          <Col xs={12} md={12}>
            <Label className='form-label' for='title'>
              Title (Question)
            </Label>
            <Controller
              name='title'
              control={control}
              render={({ field }) => (
                <Input id='title' {...register('title')} {...field} placeholder='Title' invalid={errors.title && true} />
              )}
            />
            {errors.title && <FormFeedback>{errors.title?.message}</FormFeedback>}
          </Col>

          <Col xs={12} md={12}>
            <Label className='form-label' for='body'>
              Body (Answer)
            </Label>
            <Controller
              name='body'
              control={control}
              render={({ field }) => (
                <Input type='textarea' rows='2' id='body' {...register('body')} {...field} placeholder='Enter a answer here' invalid={errors.body && true} />
              )}
            />
            {errors.body && <FormFeedback>{errors.body?.message}</FormFeedback>}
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
