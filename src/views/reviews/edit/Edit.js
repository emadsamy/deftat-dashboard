// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from 'react'
import { useNavigate, Navigate, useParams, useLocation, NavLink } from 'react-router-dom'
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
import Rating from 'react-rating'
import { useDispatch, useSelector } from "react-redux"
import { fetchReview } from "../../../redux/reviews/reviews"
import { GetJwt } from '../../../helpers/index'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'

// ** Utils
import { selectThemeColors } from '@utils'
import countries from '../../../helpers/Countries'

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
    username: yup.string().required("User Name is required").min(4, "User Name is too short"),
    description: yup.string().required("Description is required").min(4, "Description is too short")
  })
  .required()

const Edit = () => {

  const dispatch = useDispatch()
  const rowData = useSelector((state) => state.reviews.rowData.data)
  const loading = useSelector((state) => state.reviews.rowData.loading)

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

  const onSubmit = data => {
    const newData = Object.assign(data, {})
  }

  useEffect(() => {
    dispatch(fetchReview({dataId: id}))
  }, [dispatch])

  useEffect(() => {
    reset({ 
      description: rowData.description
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
        <title>{process.env.REACT_APP_NAME} | View Review</title>
      </Helmet>
      <Card className='p-all'>
        <Row tag='form' className='gy-1 gx-2' onSubmit={handleSubmit(onSubmit)}>
          <Col className='mb-2' xs={12} md={4}>
            <Label className='form-label' for='name'>
              Main Star Rating
            </Label>
            <br />
            <Rating
              readonly
              // direction={dir}
              initialRating={rowData.rate}
              emptySymbol={<Star size={20} fill='#babfc7' stroke='#babfc7' />}
              fullSymbol={<Star size={20} fill={'#FFE03D'} stroke={'#FFE03D'} />}
            />
          </Col>
          <Col className='mb-2' xs={12} md={4}>
            <Label className='form-label' for='username'>
              User Name
            </Label>
            <br />
            {
              rowData.customer && <NavLink to={`/users/${rowData.customer.id}/edit`}>
                <Badge className='text-capitalize' color={'light-primary'}>{rowData.customer.name}</Badge>
              </NavLink>
            }
          </Col>

          <Col className='mb-2' xs={12} md={4}>
            <Label className='form-label' for='username'>
              Review Type
            </Label>
            <br />
            {
              rowData.review_type === 'service' ? <NavLink to={`/services/${rowData.review_id}/edit`}>
                <Badge className='text-capitalize' color={'light-success'}>Show Service</Badge>
              </NavLink> : ''
            }

            {
              rowData.review_type === 'task' ? <NavLink to={`/tasks/${rowData.review_id}/edit`}>
                <Badge className='text-capitalize' color={'light-danger'}>Show Task</Badge>
              </NavLink> : ''
            }

            {
              rowData.review_type === 'provider' ? <NavLink to={`/users/${rowData.review_id}/edit`}>
                <Badge className='text-capitalize' color={'light-primary'}>Show User</Badge>
              </NavLink> : ''
            }
          </Col>
          <Col className='mb-2' xs={12} md={6}>
            <Label className='form-label' for='name'>
              Accuracy Rate
            </Label>
            <br />
            <Rating
              readonly
              // direction={dir}
              initialRating={rowData.accuracy}
              emptySymbol={<Star size={20} fill='#babfc7' stroke='#babfc7' />}
              fullSymbol={<Star size={20} fill={'#FFE03D'} stroke={'#FFE03D'} />}
            />
          </Col>

          <Col className='mb-2' xs={12} md={6}>
            <Label className='form-label' for='name'>
              Communication Rate
            </Label>
            <br />
            <Rating
              readonly
              // direction={dir}
              initialRating={rowData.communication}
              emptySymbol={<Star size={20} fill='#babfc7' stroke='#babfc7' />}
              fullSymbol={<Star size={20} fill={'#FFE03D'} stroke={'#FFE03D'} />}
            />
          </Col>

          <Col className='mb-2' xs={12} md={6}>
            <Label className='form-label' for='name'>
              Quality Rate
            </Label>
            <br />
            <Rating
              readonly
              // direction={dir}
              initialRating={rowData.quality}
              emptySymbol={<Star size={20} fill='#babfc7' stroke='#babfc7' />}
              fullSymbol={<Star size={20} fill={'#FFE03D'} stroke={'#FFE03D'} />}
            />
          </Col>

          <Col className='mb-2' xs={12} md={6}>
            <Label className='form-label' for='name'>
              Time Rate
            </Label>
            <br />
            <Rating
              readonly
              // direction={dir}
              initialRating={rowData.time}
              emptySymbol={<Star size={20} fill='#babfc7' stroke='#babfc7' />}
              fullSymbol={<Star size={20} fill={'#FFE03D'} stroke={'#FFE03D'} />}
            />
          </Col>
          <Col className='mb-2' xs={12} md={12}>
            <Label className='form-label' for='reviewComment'>
              Review Comment
            </Label>
            <div style={{padding: '10px', border: '1px solid #ccc', minHeight: '100px', borderRadius: '6px'}} className=''>
              {rowData.description}
            </div>
          </Col>
          {/* <Col className='text-end' xs={12}>
            <Button disabled={loading} type='submit' color='primary'>
              {loading ? <><Spinner color='white' size='sm' /> Loading..</> : 'Update'}
            </Button>
          </Col> */}
        </Row>
      </Card>
    </Fragment>
  )
}

export default Edit
