// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react'
import Map from 'google-map-react'
import { useNavigate, Navigate, useParams, useLocation } from 'react-router-dom'
import axios from 'axios'
import { Helmet } from 'react-helmet'

// ** Third Party Components
import Select from 'react-select'
import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Home, Check, X, Briefcase, ChevronDown, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Trash, DownloadCloud } from 'react-feather'
import classnames from 'classnames'
import Cleave from 'cleave.js/react'
import 'cleave.js/dist/addons/cleave-phone.us'
import toast from 'react-hot-toast'
import { useDropzone } from 'react-dropzone'
import { useDispatch, useSelector } from "react-redux"
import { updateConfig, fetchConfig, closeModal } from "../../../redux/configurations/index"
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

function MarkerContainer() {
  return <div>
  <img className='img-fluid' style={{width: '30px', height: '30px', position: 'relative', left: '-16px', top: '-13px'}} src={(require('@src/assets/images/icons/location.svg').default)} />
</div> 
}

const schema = yup
  .object({
    configKey: yup.string().required("Key is required").min(2, "Key is too short"),
    configValue: yup.string().required("Value is required").min(1, "Value is too short")
  })
  .required()

const Edit = () => {

  const dispatch = useDispatch()
  const rowData = useSelector((state) => state.configs.rowData.data)
  const loading = useSelector((state) => state.configs.update.loading)
  const success = useSelector((state) => state.configs.update.success)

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

  const onSubmit = data => {
    const newData = Object.assign(data, {
      rowId: id
    })
    dispatch(updateConfig(newData))
  }

  useEffect(() => {
    dispatch(fetchConfig({dataId: id}))
  }, [id])

  useEffect(() => {
    if (success) {
      navigate('/configurations')
    }
  }, [success])

  useEffect(() => {
    setValue('configKey', rowData.key)
    setValue('configValue', rowData.value)
  }, [rowData])

  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Edit Config</title>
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
                <Input id='configKey' {...register('configKey')} {...field} placeholder='John' invalid={errors.configKey && true} />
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
                <Input id='configValue' {...register('configValue')} {...field} placeholder='John' invalid={errors.configValue && true} />
              )}
            />
            {errors.configValue && <FormFeedback>{errors.configValue?.message}</FormFeedback>}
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
