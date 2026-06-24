import { useEffect, useCallback } from "react"
import { useSkin } from "@hooks/useSkin"
import { Link, useNavigate, Navigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { login } from "../redux/auth/index"
import { Facebook, Twitter, Mail, GitHub } from "react-feather"
import InputPasswordToggle from "@components/input-password-toggle"
import { Helmet } from 'react-helmet'
import {
  Row,
  Col,
  CardTitle,
  CardText,
  Form,
  Label,
  Input,
  Button,
  FormFeedback,
  Spinner
} from "reactstrap"
import "@styles/react/pages/page-authentication.scss"
import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import toast from "react-hot-toast"
import { GetJwt } from '../helpers/index'

const schema = yup
  .object({
    email: yup.string().email("Email must be a valid email").min(6, "Email is too short").required("Email address is required"),
    password: yup.string().min(6, "Password is too short").required("Password is required")
  })
  .required()

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading } = useSelector((state) => state.auth)
  const defaultValues = {
    email: '', // mohammedezzaldinzohry@gmail.com
    password: '' // 12345678
  }
  const {
    register,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues
  })
  const { skin } = useSkin()

  const illustration = skin === "dark" ? "login-v2-dark.svg" : "login-v2.svg",
    source = require(`@src/assets/images/pages/${illustration}`).default

  const onSubmit = (data) => {
    dispatch(login(data))
  }

  // useEffect(() => { 
  //   if (success) {
  //     toast.success(success)
  //   }
  //   if (error) {
  //     toast.error(error)
  //   }
  // }, [success, error])

  let redirect = ""
  if (GetJwt()) {
    redirect = <Navigate to="/" />
  }

  return (
    <>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Login</title>
      </Helmet>
      
      <div className="auth-wrapper auth-cover">
        <Row className="auth-inner m-0">
          <Link className="brand-logo" to="/" onClick={(e) => e.preventDefault()}>
            <img className={`img-fluid main-logo`} src={require('../assets/images/logo/logo.png').default} alt={process.env.REACT_APP_NAME} />
            <h2 className="brand-text text-primary ms-1">{process.env.REACT_APP_NAME}</h2>
          </Link>
          <Col className="d-none d-lg-flex align-items-center p-5" lg="8" sm="12">
            <div className="w-100 d-lg-flex align-items-center justify-content-center px-5">
              <img className="img-fluid" src={source} alt="Login Cover" />
            </div>
          </Col>
          <Col
            className="d-flex align-items-center auth-bg px-2 p-lg-5"
            lg="4"
            sm="12"
          >
            <Col className="px-xl-2 mx-auto" sm="8" md="6" lg="12">
              <CardTitle tag="h2" className="fw-bold mb-1">
                Welcome to {process.env.REACT_APP_NAME}! 👋
              </CardTitle>
              <CardText className="mb-2">
                Please sign-in to your account and start the adventure
              </CardText>
              <Form
                className="auth-login-form mt-2"
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className="mb-1">
                  <Label className="form-label" for="login-email">
                    Email
                  </Label>
                  <Controller
                      control={control}
                      {...register("email")}
                      render={({ field }) => (
                        <Input
                          invalid={errors.email && true}
                          {...field}
                          type="email"
                          id="login-email"
                          placeholder="john@example.com"
                          autoFocus
                        />
                      )}
                    />
                    {errors.email && <FormFeedback>{errors.email?.message}</FormFeedback>}
                </div>
                <div className="mb-1">
                  <div className="d-flex justify-content-between">
                    <Label className="form-label" for="login-password">
                      Password
                    </Label>
                  </div>
                  <Controller
                      control={control}
                      {...register("password")}
                      render={({ field }) => (
                        <InputPasswordToggle
                          invalid={errors.password && true}
                          {...field}
                          type="password"
                          className="input-group-merge"
                          id="login-password"
                        />
                      )}
                    />
                    {errors.password && <FormFeedback>{errors.password?.message}</FormFeedback>}
                </div>
                <Button disabled={loading} type="submit" color="primary" block>
                  {loading ? <><Spinner color='white' size='sm' /> Loading...</> : 'Sign In'}
                </Button>
              </Form>
            </Col>
          </Col>
        </Row>
      </div>
    </>
  )
}

export default Login
