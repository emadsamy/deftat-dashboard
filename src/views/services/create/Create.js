// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from "react";
import Map from "google-map-react";
import { useNavigate, Navigate } from "react-router-dom";
import axios from "axios";
import { Helmet } from "react-helmet";
// ** Third Party Components
import Select from "react-select";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { mapStyles } from "../../../helpers/MapStyles";
import Places from "../../places/Places";
import {
  Home,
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
  Edit,
  Trash,
  DownloadCloud,
  MapPin,
} from "react-feather";
import classnames from "classnames";
import Cleave from "cleave.js/react";
import "cleave.js/dist/addons/cleave-phone.us";
import toast from "react-hot-toast";
import { useDropzone } from "react-dropzone";
import { useDispatch, useSelector } from "react-redux";
import { addService, closeModal } from "../../../redux/services/index";
import {
  helperSubCategories,
  helperUsers,
} from "../../../redux/helpers/helpers";
import { GetJwt } from "../../../helpers/index";

// ** Styles
import "@styles/react/libs/react-select/_react-select.scss";

// ** Utils
import { selectThemeColors } from "@utils";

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
  FormFeedback,
} from "reactstrap";

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
  <div className="form-check">
    <Input type="checkbox" ref={ref} {...props} />
  </div>
));

const MarkerContainer = ({ text }) => (
  <div>
    <img
      className="img-fluid"
      style={{
        width: "30px",
        height: "30px",
        position: "relative",
        left: "-16px",
        top: "-13px",
      }}
      src={require("@src/assets/images/icons/location.svg").default}
    />
  </div>
);

const schema = yup
  .object({
    serviceName: yup
      .string()
      .required("Service Name is required")
      .min(2, "Service Name is too short"),
    description: yup
      .string()
      .required("Description is required")
      .min(2, "Description is too short"),
    priceFrom: yup
      .number()
      .typeError("Must be a number")
      .required("Price From is required")
      .min(1, "Price From is too short"),
    priceTo: yup
      .number()
      .typeError("Must be a number")
      .min(1, "Price To is too short"),
  })
  .required();

const Create = () => {
  // ** States
  const [avatar, setAvatar] = useState(
    require("@src/assets/images/avatars/avatar-blank.png").default
  );
  const [mainImg, setMainImg] = useState();
  const [files, setFiles] = useState([]);
  const [locateLat, setLocateLat] = useState(null); // 29.8871479
  const [locateLng, setLocateLng] = useState(null); // 30.9305088
  const [onInit, setOnInit] = useState(false);
  const navigate = useNavigate();
  const [mapPlaceLoading, setMapPlaceLoading] = useState(false);

  const dispatch = useDispatch();
  const loading = useSelector((state) => state.services.add.loading);
  const success = useSelector((state) => state.services.add.success);
  const subCategories = useSelector(
    (state) => state.helpers.subCategories.data
  );
  const users = useSelector((state) => state.helpers.users.data);

  const defaultValues = {
    serviceName: "",
    description: "",
    priceFrom: 0,
    priceTo: 0,
  };

  // ** Hooks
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
    defaultValues,
  });

  const onChangeImage = (e) => {
    e.preventDefault();
    setMainImg(e.target.files[0]);
    const reader = new FileReader(),
      files = e.target.files;
    reader.onload = function () {
      setAvatar(reader.result);
    };
    reader.readAsDataURL(files[0]);
  };

  const handleImgReset = () => {
    setAvatar(require("@src/assets/images/avatars/avatar-blank.png").default);
  };

  const onSubmit = async (data) => {
    const newData = Object.assign(data, {
      serviceMainImg: mainImg,
      servicesImages: files,
      lat: locateLat,
      lng: locateLng,
    });
    dispatch(addService(newData));
  };

  useEffect(() => {
    dispatch(helperSubCategories());
    dispatch(helperUsers());
  }, [dispatch]);

  // Upload Images
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles([...files, ...acceptedFiles.map((file) => Object.assign(file))]);
    },
  });

  const renderFilePreview = (file) => {
    if (file.type.startsWith("image")) {
      return (
        <img
          className="rounded"
          alt={file.name}
          src={URL.createObjectURL(file)}
          height="28"
          width="28"
        />
      );
    } else {
      return <FileText size="28" />;
    }
  };

  const handleRemoveFile = (file) => {
    const uploadedFiles = files;
    const filtered = uploadedFiles.filter((i) => i.name !== file.name);
    setFiles([...filtered]);
  };

  const renderFileSize = (size) => {
    if (Math.round(size / 100) / 10 > 1000) {
      return `${(Math.round(size / 100) / 10000).toFixed(1)} mb`;
    } else {
      return `${(Math.round(size / 100) / 10).toFixed(1)} kb`;
    }
  };

  const fileList = files.map((file, index) => (
    <ListGroupItem
      key={`${file.name}-${index}`}
      className="d-flex align-items-center justify-content-between"
    >
      <div className="file-details d-flex align-items-center">
        <div className="file-preview me-1">{renderFilePreview(file)}</div>
        <div>
          <p className="file-name mb-0">{file.name}</p>
          <p className="file-size mb-0">{renderFileSize(file.size)}</p>
        </div>
      </div>
      <Button
        color="danger"
        outline
        size="sm"
        className="btn-icon"
        onClick={() => handleRemoveFile(file)}
      >
        <X size={14} />
      </Button>
    </ListGroupItem>
  ));

  const handleRemoveAllFiles = () => {
    setFiles([]);
  };
  // Upload Images

  useEffect(() => {
    reset({ category: subCategories[0], userId: users[0] });
  }, [subCategories && users]);

  useEffect(() => {
    if (success) {
      navigate("/services");
    }
  }, [success]);

  let redirect = "";
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />;
  }

  function mapOnChange(e) {
    setLocateLat(e.lat);
    setLocateLng(e.lng);
  }

  const handleApiLoaded = (map, maps, places) => {};

  function initMap(locLat, locLng) {
    const defaultProps = {
      center: {
        lat: locLat ? locLat : locateLat,
        lng: locLng ? locLng : locateLng,
      },
      zoom: 16,
    };

    return (
      <Map
        showsUserLocation={true}
        showsTraffic={true}
        showsCompass={true}
        options={{
          styles: mapStyles.default,
        }}
        bootstrapURLKeys={{ key: "AIzaSyBtwuPEM2cVeJ6U5AIrVYhE-uTVGR7S0oo" }}
        // AIzaSyBtwuPEM2cVeJ6U5AIrVYhE-uTVGR7S0oo
        center={[locateLat, locateLng]}
        zoom={defaultProps.zoom}
        // yesIWantToUseGoogleMapApiInternals={true}
        onClick={mapOnChange}
        // onChange={(e) => console.log(e)}
        // onLoad={(e) => console.log(e)}
        onGoogleApiLoaded={({ map, maps, places }) =>
          handleApiLoaded(map, maps, places)
        }
        // google={(e) => console.log(e)}
      >
        <MarkerContainer lat={locateLat} lng={locateLng} />
        {/* {marker} */}
      </Map>
    );
  }

  async function currentLocation() {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // loading: false
        // console.log(position)
        setLocateLat(latitude);
        setLocateLng(longitude);
        setOnInit(true);
      },
      () => {
        // loading: false
      }
    );
    await initMap();
  }

  useEffect(() => {
    currentLocation();
  }, []);

  function myLocate() {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocateLat(latitude);
        setLocateLng(longitude);
      },
      () => {}
    );
  }

  function getPlaceLocation(data) {
    const { lat, lng } = data?.location;
    setLocateLat(lat);
    setLocateLng(lng);
  }

  function placeLoading(status) {
    setMapPlaceLoading(status);
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Create Service</title>
      </Helmet>
      <Card className="p-all">
        {/* <div className='d-flex mb-2'>
          <div className='me-25'>
            <img className='rounded me-50' src={avatar} alt='Generic placeholder image' height='100' width='100' />
          </div>
          <div className='d-flex align-items-end mt-75 ms-1'>
            <div>
              <Button tag={Label} className='mb-75 me-75' size='sm' color='primary'>
                Upload
                <Input type='file' onChange={onChangeImage} hidden accept='image/*' encType="multipart/form-data" />
              </Button>
              <Button className='mb-75' color='secondary' size='sm' outline onClick={handleImgReset}>
                Reset
              </Button>
              <p className='mb-0'>Allowed JPG, GIF or PNG.</p>
            </div>
          </div>
        </div> */}
        <Row tag="form" className="gy-1 gx-2" onSubmit={handleSubmit(onSubmit)}>
          <Col xs={12} md={4}>
            <Label className="form-label" for="userId">
              Choose User
            </Label>
            <Controller
              control={control}
              name="userId"
              render={({ field }) => (
                <Select
                  // className={classnames('react-select', { 'is-invalid': errors.userId && true })}
                  id="userId"
                  isClearable={false}
                  classNamePrefix="select"
                  theme={selectThemeColors}
                  options={users}
                  defaultValue={users[0]}
                  invalid={errors.userId && true}
                  {...register("userId")}
                  {...field}
                />
              )}
            />
            {errors.userId && (
              <FormFeedback>{errors.userId?.message}</FormFeedback>
            )}
          </Col>
          <Col xs={12} md={4}>
            <Label className="form-label" for="serviceName">
              Service Name
            </Label>
            <Controller
              name="serviceName"
              control={control}
              render={({ field }) => (
                <Input
                  id="serviceName"
                  {...register("serviceName")}
                  {...field}
                  placeholder="Service Name"
                  invalid={errors.serviceName && true}
                />
              )}
            />
            {errors.serviceName && (
              <FormFeedback>{errors.serviceName?.message}</FormFeedback>
            )}
          </Col>
          <Col xs={12} md={4}>
            <Label className="form-label" for="category">
              Choose Category
            </Label>
            <Controller
              control={control}
              name="category"
              render={({ field }) => (
                <Select
                  // className={classnames('react-select', { 'is-invalid': errors.category && true })}
                  id="category"
                  isClearable={false}
                  classNamePrefix="select"
                  theme={selectThemeColors}
                  options={subCategories}
                  defaultValue={subCategories[0]}
                  invalid={errors.category && true}
                  {...register("category")}
                  {...field}
                />
              )}
            />
            {errors.category && (
              <FormFeedback>{errors.category?.message}</FormFeedback>
            )}
          </Col>
          <Col xs={12} md={12}>
            <Label className="form-label" for="description">
              Description
            </Label>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <Input
                  type="textarea"
                  rows="2"
                  id="description"
                  {...register("description")}
                  {...field}
                  placeholder="Enter a description here"
                  invalid={errors.description && true}
                />
              )}
            />
            {errors.description && (
              <FormFeedback>{errors.description?.message}</FormFeedback>
            )}
          </Col>
          <Col xs={12} md={6}>
            <Label className="form-label" for="priceFrom">
              Price From
            </Label>
            <Controller
              name="priceFrom"
              control={control}
              render={({ field }) => (
                <Input
                  id="priceFrom"
                  {...register("priceFrom")}
                  {...field}
                  placeholder="10$"
                  invalid={errors.priceFrom && true}
                />
              )}
            />
            {errors.priceFrom && (
              <FormFeedback>{errors.priceFrom?.message}</FormFeedback>
            )}
          </Col>
          <Col xs={12} md={6}>
            <Label className="form-label" for="priceTo">
              Price To
            </Label>
            <Controller
              name="priceTo"
              control={control}
              render={({ field }) => (
                <Input
                  id="priceTo"
                  {...register("priceTo")}
                  {...field}
                  placeholder="20$"
                  invalid={errors.priceTo && true}
                />
              )}
            />
            {errors.priceTo && (
              <FormFeedback>{errors.priceTo?.message}</FormFeedback>
            )}
          </Col>
          <Places
            onGetPlaceLocation={getPlaceLocation}
            onPlaceLoading={placeLoading}
          />
          <div
            className="maps-container"
            style={{ height: "400px", width: "100%" }}
          >
            {mapPlaceLoading ? (
              <div className={`map-place-loading`}>
                <Spinner
                  color="warning"
                  style={{
                    height: "6rem",
                    width: "6rem",
                  }}
                />
              </div>
            ) : (
              ""
            )}
            {onInit ? initMap() : ""}
            <button
              className="mt-2 btn-locate-map"
              onClick={myLocate}
              type="button"
            >
              <img
                className="img-fluid"
                src={require("@src/assets/images/icons/locate.svg").default}
              />
            </button>
          </div>
          {/* <button className='btn btn-primary' onClick={() => initMap(59.9392259, 29.5342857)}>My Locate</button> */}
          <>
            <CardHeader>
              <CardTitle tag="h4">Upload Images</CardTitle>
            </CardHeader>
            <>
              <div {...getRootProps({ className: "dropzone" })}>
                <input {...getInputProps()} />
                <div className="d-flex align-items-center justify-content-center flex-column">
                  <DownloadCloud size={64} />
                  <h5>Drop Files here or click to upload</h5>
                  <p className="text-secondary">
                    Drop files here or click{" "}
                    <a href="/" onClick={(e) => e.preventDefault()}>
                      browse
                    </a>{" "}
                    thorough your machine
                  </p>
                </div>
              </div>
              {files.length ? (
                <Fragment>
                  <ListGroup className="my-2">{fileList}</ListGroup>
                  <div className="d-flex justify-content-end">
                    <Button
                      className="me-1"
                      color="danger"
                      outline
                      onClick={handleRemoveAllFiles}
                    >
                      Remove All
                    </Button>
                    {/* <Button disabled={loadingAddImg} onClick={uploadImages} type='button' color='primary'>
                      {loadingAddImg ? <><Spinner color='white' size='sm' /> Loading..</> : 'Upload Images'}
                    </Button> */}
                  </div>
                </Fragment>
              ) : null}
            </>
          </>
          <Col className="text-end" xs={12}>
            <Button
              disabled={loading}
              type="submit"
              className="mt-2"
              color="primary"
            >
              {loading ? (
                <>
                  <Spinner color="white" size="sm" /> Loading..
                </>
              ) : (
                "Create"
              )}
            </Button>
          </Col>
        </Row>
      </Card>
    </Fragment>
  );
};

export default Create;
