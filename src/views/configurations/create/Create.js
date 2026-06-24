// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react'
import Map from 'google-map-react'
import { useNavigate, Navigate } from 'react-router-dom'
import axios from 'axios'
import { Helmet } from 'react-helmet'
// ** Third Party Components
import Select from 'react-select'
import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Home, Check, X, Briefcase, ChevronDown, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Edit, Trash, DownloadCloud, MapPin } from 'react-feather'
import classnames from 'classnames'
import Cleave from 'cleave.js/react'
import 'cleave.js/dist/addons/cleave-phone.us'
import toast from 'react-hot-toast'
import { useDropzone } from 'react-dropzone'
import { useDispatch, useSelector } from "react-redux"
import { addConfig, closeModal } from "../../../redux/configurations/index"
import { helperSubCategories, helperUsers } from "../../../redux/helpers/helpers"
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

const MarkerContainer = ({ text }) => <div>
    <img className='img-fluid' style={{width: '30px', height: '30px', position: 'relative', left: '-16px', top: '-13px'}} src={(require('@src/assets/images/icons/location.svg').default)} />
  </div>

const schema = yup
  .object({
    configKey: yup.string().required("Key is required").min(2, "Key is too short"),
    configValue: yup.string().required("Value is required").min(1, "Value is too short")
  })
  .required()

const Create = () => {
  // ** States
  const navigate = useNavigate()

  const dispatch = useDispatch()
  const loading = useSelector((state) => state.configs.add.loading)
  const success = useSelector((state) => state.configs.add.success)

  const defaultValues = {
    configKey: '',
    configValue: ''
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

  const onSubmit = async data => {
    dispatch(addConfig(data))
  }

  useEffect(() => {
    if (success) {
      navigate('/configurations')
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
        <title>Deft@ | Create Config</title>
      </Helmet>
      <Card className='p-all'>
        <Row tag='form' className='gy-1 gx-2' onSubmit={handleSubmit(onSubmit)}>
          <Col xs={12} md={6}>
            <Label className='form-label' for='configKey'>
              Key
            </Label>
            <Controller
              name='configKey'
              control={control}
              render={({ field }) => (
                <Input id='configKey' {...register('configKey')} {...field} placeholder='Task Name' invalid={errors.configKey && true} />
              )}
            />
            {errors.configKey && <FormFeedback>{errors.configKey?.message}</FormFeedback>}
          </Col>
          <Col xs={12} md={6}>
            <Label className='form-label' for='configValue'>
            Value
            </Label>
            <Controller
              name='configValue'
              control={control}
              render={({ field }) => (
                <Input id='configValue' {...register('configValue')} {...field} placeholder='Task Name' invalid={errors.configValue && true} />
              )}
            />
            {errors.configValue && <FormFeedback>{errors.configValue?.message}</FormFeedback>}
          </Col>
          <Col className='text-end' xs={12}>
            <Button disabled={loading} type='submit' color='primary'>
              {loading ? <><Spinner color='white' size='sm' /> Loading..</> : 'Create'}
            </Button>
          </Col>
        </Row>
      </Card>
    </Fragment>
  )
}

export default Create
