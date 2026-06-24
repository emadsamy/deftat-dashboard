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
import { useDispatch, useSelector } from "react-redux"
import { updateQuestion, fetchQuestion } from "../../../redux/questions/index"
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

const Edit = () => {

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

  const dispatch = useDispatch()
  const rowData = useSelector((state) => state.questions.rowData.data)
  const loading = useSelector((state) => state.questions.update.loading)
  const success = useSelector((state) => state.questions.update.success)
  const [status, setStatus] = useState(false)

  const onSubmit = data => {
    const newData = Object.assign(data, {rowId: id, isActive: status})
    dispatch(updateQuestion(newData))
  }

  useEffect(() => {
    dispatch(fetchQuestion({dataId: id}))
  }, [id])

  useEffect(() => {
    if (success) {
      navigate('/questions')
    }
  }, [success])

  useEffect(() => {
    setStatus(parseInt(rowData.status) === 1)
    reset({ 
      title: rowData.title,
      body: rowData.body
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
        <title>{process.env.REACT_APP_NAME} | Edit Question</title>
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
