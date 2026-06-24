// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from "react";
import {
  useNavigate,
  Navigate,
  useParams,
  useLocation,
  NavLink,
} from "react-router-dom";
import axios from "axios";
import { Helmet } from "react-helmet";

// ** Third Party Components
import Select from "react-select";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  Home,
  Star,
  Mail,
  Phone,
  Smartphone,
  Check,
  X,
  Briefcase,
  ChevronDown,
  Archive,
  Share,
  Printer,
  FileText,
  File,
  Grid,
  Copy,
  Plus,
  MoreVertical,
  Trash,
} from "react-feather";
import classnames from "classnames";
import Cleave from "cleave.js/react";
import "cleave.js/dist/addons/cleave-phone.us";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { fetchContactUsRow } from "../../../redux/contactUs/contactUs";
import { GetJwt } from "../../../helpers/index";

// ** Styles
import "@styles/react/libs/react-select/_react-select.scss";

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
  FormFeedback,
} from "reactstrap";

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
  <div className="form-check">
    <Input type="checkbox" ref={ref} {...props} />
  </div>
));

const schema = yup
  .object({
    username: yup
      .string()
      .required("User Name is required")
      .min(4, "User Name is too short"),
    description: yup
      .string()
      .required("Description is required")
      .min(4, "Description is too short"),
  })
  .required();

const Edit = () => {
  const dispatch = useDispatch();
  const rowData = useSelector((state) => state.contactUs.rowData.data);
  const loading = useSelector((state) => state.contactUs.rowData.loading);

  const { id } = useParams();
  const navigate = useNavigate();

  const {
    setError,
    clearErrors,
    reset,
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    const newData = Object.assign(data, {});
  };

  useEffect(() => {
    dispatch(fetchContactUsRow({ dataId: id }));
  }, [dispatch]);

  useEffect(() => {
    reset({
      description: rowData.message,
    });
  }, [rowData]);

  let redirect = "";
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />;
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | View Contact</title>
      </Helmet>
      <Card className="p-all">
        <Row tag="form" className="gy-1 gx-2" onSubmit={handleSubmit(onSubmit)}>
          <Col xs={12} md={12} className="mb-2">
            <Label className="form-label trans-key-title" for="packageName">
              <h5>
                <b>Full Name</b>
              </h5>
            </Label>
            <div className={"trans-key-value"}>
              <Badge className="text-capitalize" color={"danger"}>
                {rowData.first_name} {rowData.last_name}
              </Badge>
            </div>
          </Col>

          <Col xs={12} md={12} className="mb-2">
            <Label className="form-label trans-key-title" for="packageName">
              <h5>
                <b>Email</b>
              </h5>
            </Label>
            <div className={"trans-key-value"}>
              <Badge className="text-capitalize" color={"danger"}>
                <a href={`mailto:${rowData.email}`}>{rowData.email}</a>
              </Badge>
            </div>
          </Col>

          <Col xs={12} md={12} className="mb-2">
            <Label className="form-label trans-key-title" for="packageName">
              <h5>
                <b>Phone Number</b>
              </h5>
            </Label>
            <div className={"trans-key-value"}>
              <Badge className="text-capitalize" color={"danger"}>
                <a href={`tel:${rowData.phone_number}`}>
                  +{rowData.phone_number}
                </a>
              </Badge>
            </div>
          </Col>

          <Col className="mb-2" xs={12} md={12}>
            <Label className="form-label" for="reviewComment">
              Message
            </Label>
            <div
              style={{
                padding: "10px",
                border: "1px solid #ccc",
                minHeight: "100px",
                borderRadius: "6px",
              }}
              className=""
            >
              {rowData.message}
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
  );
};

export default Edit;
