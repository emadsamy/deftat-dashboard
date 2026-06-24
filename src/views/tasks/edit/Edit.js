// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from "react";
import Map from "google-map-react";
import {
  useNavigate,
  Navigate,
  useParams,
  useLocation,
} from "react-router-dom";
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
  Trash,
  DownloadCloud,
} from "react-feather";
import classnames from "classnames";
import Cleave from "cleave.js/react";
import "cleave.js/dist/addons/cleave-phone.us";
import toast from "react-hot-toast";
import { useDropzone } from "react-dropzone";
import { useDispatch, useSelector } from "react-redux";
import {
  updateTask,
  fetchTask,
  deleteTaskImage,
  addTaskImages,
  closeModal,
} from "../../../redux/tasks/index";
import {
  helperSubCategories,
  helperUsers,
} from "../../../redux/helpers/helpers";
import { GetJwt } from "../../../helpers/index";

// ** Styles
import "@styles/react/libs/react-select/_react-select.scss";

// ** Utils
import { selectThemeColors } from "@utils";
import countries from "../../../helpers/Countries";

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

function MarkerContainer() {
  return (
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
}

const schema = yup
  .object({
    taskName: yup
      .string()
      .required("Task Name is required")
      .min(2, "Task Name is too short"),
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

const Edit = () => {
  const dispatch = useDispatch();
  const rowData = useSelector((state) => state.tasks.rowData.data);
  const loadingRowData = useSelector((state) => state.tasks.rowData.loading);
  const loading = useSelector((state) => state.tasks.update.loading);
  const success = useSelector((state) => state.tasks.update.success);
  const successDeleteImg = useSelector(
    (state) => state.tasks.deleteImage.success
  );
  const loadingDeleteImg = useSelector(
    (state) => state.tasks.deleteImage.loading
  );
  const subCategories = useSelector(
    (state) => state.helpers.subCategories.data
  );
  const [mapPlaceLoading, setMapPlaceLoading] = useState(false);

  const users = useSelector((state) => state.helpers.users.data);
  const dataAddImg = useSelector((state) => state.tasks.addImages.data);
  const loadingAddImg = useSelector((state) => state.tasks.addImages.loading);
  const successAddImg = useSelector((state) => state.tasks.addImages.success);

  const [files, setFiles] = useState([]);
  const [currentImages, setCurrentImages] = useState([]);
  const [currentImageId, setCurrentImageId] = useState(null);

  const [locateLat, setLocateLat] = useState(null);
  const [locateLng, setLocateLng] = useState(null);
  const [defZoom, setDefZoom] = useState(16);
  const [onInit, setOnInit] = useState(false);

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
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    const newData = Object.assign(data, {
      rowId: id,
      lat: locateLat,
      lng: locateLng,
    });
    dispatch(updateTask(newData));
  };

  useEffect(() => {
    dispatch(fetchTask({ dataId: id }));
  }, [id]);

  // useEffect(() => {
  //   dispatch(helperSubCategories())
  //   dispatch(helperUsers())
  // }, [dispatch])

  useEffect(() => {
    if (success) {
      navigate("/tasks");
    }
  }, [success]);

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

  function handleRemoveAllFiles() {
    setFiles([]);
  }

  function uploadImages() {
    dispatch(addTaskImages({ rowId: id, taskImages: files }));
    console.log(files);
  }

  useEffect(() => {
    if (successAddImg) {
      handleRemoveAllFiles();
      dispatch(closeModal());
    }
  }, [successAddImg]);
  // Upload Images

  // Remove Image
  async function removeImage(id) {
    dispatch(deleteTaskImage({ rowId: id }));
    setCurrentImageId(id);
  }

  useEffect(() => {
    if (successDeleteImg) {
      const newArr = currentImages.filter((idx) => idx.id !== currentImageId);
      setCurrentImages(newArr);
      dispatch(closeModal());
    }
  }, [successDeleteImg]);

  function selectSubCategory(index) {
    return (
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
              defaultValue={subCategories[index]}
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
    );
  }

  function selectUser(index) {
    return (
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
              defaultValue={users[index]}
              invalid={errors.userId && true}
              {...register("userId")}
              {...field}
            />
          )}
        />
        {errors.userId && <FormFeedback>{errors.userId?.message}</FormFeedback>}
      </Col>
    );
  }

  // useEffect(() => {
  //   // Sub Categories
  //   const newArr = [...subCategories]
  //   const index = newArr.findIndex(ctr => ctr.value === parseInt(rowData.category_id))
  //   selectSubCategory(index)

  //   // Users
  //   const newArrUsers = [...users]
  //   const userIndex = newArrUsers.findIndex(userRoW => userRoW.value === parseInt(rowData.user_id))
  //   selectUser(userIndex)
  //   reset({
  //     taskName: rowData.task_name,
  //     description: rowData.task_description,
  //     priceFrom: rowData.starting_price,
  //     priceTo: rowData.ending_price,
  //     category: subCategories[index],
  //     userId: users[userIndex]
  //   })
  //   setCurrentImages(rowData.images)
  // }, [rowData && subCategories && users])

  useEffect(() => {
    setValue("taskName", rowData.task_name);
    setValue("description", rowData.task_description);
    setValue("priceFrom", rowData.starting_price);
    setValue("priceTo", rowData.ending_price);
    setCurrentImages(rowData.images);
    dispatch(helperSubCategories());
    dispatch(helperUsers());
  }, [rowData]);

  async function categoriesProcess() {
    const newArr = [...subCategories];
    const index = newArr.findIndex(
      (ctr) => ctr.value === parseInt(rowData.category_id)
    );
    setValue("category", subCategories[index]);
    await selectSubCategory(index);
  }

  useEffect(() => {
    categoriesProcess();
  }, [subCategories]);

  async function usersProcess() {
    const newArrUsers = [...users];
    const userIndex = newArrUsers.findIndex(
      (userRoW) => userRoW.value === parseInt(rowData.user_id)
    );
    setValue("userId", users[userIndex]);
    await selectUser(userIndex);
  }

  useEffect(() => {
    usersProcess();
  }, [users]);

  let redirect = "";
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />;
  }

  /**** Init Map ****/
  // Set Location
  function mapOnChange(e) {
    setLocateLat(e.lat);
    setLocateLng(e.lng);
  }

  // const handleApiLoaded = (map, maps, places) => {
  //   console.log(map)
  //   console.log(maps)
  //   console.log(places)
  // }

  function initMap(locLat, locLng) {
    return (
      <Map
        options={{
          styles: mapStyles.default,
        }}
        bootstrapURLKeys={{ key: "AIzaSyBtwuPEM2cVeJ6U5AIrVYhE-uTVGR7S0oo" }}
        center={[locateLat, locateLng]}
        zoom={defZoom}
        yesIWantToUseGoogleMapApiInternals={true}
        onClick={mapOnChange}
        onChange={(e) => console.log(e)}
        onLoad={(e) => console.log(e)}
        // onGoogleApiLoaded={({ map, maps, places }) => handleApiLoaded(map, maps, places)}
        // google={(e) => console.log(e)}
      >
        <MarkerContainer lat={locateLat} lng={locateLng} />
      </Map>
    );
  }

  async function currentLocation() {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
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

  useEffect(() => {
    if (!loadingRowData) {
      setLocateLat(
        rowData.location_lat ? Number(rowData.location_lat) : locateLat
      );
      setLocateLng(
        rowData.location_lng ? Number(rowData.location_lng) : locateLng
      );
    }
  }, [!loadingRowData]);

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
        <title>{process.env.REACT_APP_NAME} | Edit Task</title>
      </Helmet>
      <Card className="p-all">
        <Row tag="form" className="gy-1 gx-2" onSubmit={handleSubmit(onSubmit)}>
          {/* <Col xs={12} md={4}>
            <Label className='form-label' for='userId'>
              Choose User
            </Label>
            <Controller
              control={control}
              name='userId'
              render={({ field }) => (
                <Select
                  // className={classnames('react-select', { 'is-invalid': errors.userId && true })}
                  id='userId'
                  isClearable={false}
                  classNamePrefix='select'
                  theme={selectThemeColors}
                  options={users}
                  defaultValue={users[0]}
                  invalid={errors.userId && true}
                  {...register('userId')}
                  {...field}
                />
              )}
            />
            {errors.userId && <FormFeedback>{errors.userId?.message}</FormFeedback>}
          </Col> */}
          {selectUser()}
          <Col xs={12} md={4}>
            <Label className="form-label" for="taskName">
              Task Name
            </Label>
            <Controller
              name="taskName"
              control={control}
              render={({ field }) => (
                <Input
                  id="taskName"
                  {...register("taskName")}
                  {...field}
                  placeholder="John"
                  invalid={errors.taskName && true}
                />
              )}
            />
            {errors.taskName && (
              <FormFeedback>{errors.taskName?.message}</FormFeedback>
            )}
          </Col>
          {selectSubCategory()}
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
                  invalid={errors.title && true}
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
          {loadingRowData ? (
            "Loading..."
          ) : (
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
          )}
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
                    <Button
                      disabled={loadingAddImg}
                      onClick={uploadImages}
                      type="button"
                      color="primary"
                    >
                      {loadingAddImg ? (
                        <>
                          <Spinner color="white" size="sm" /> Loading..
                        </>
                      ) : (
                        "Upload Images"
                      )}
                    </Button>
                  </div>
                </Fragment>
              ) : null}
            </>
          </>
          <Col xs={12} md={12}>
            {/* Other Image */}
            <div className="all-images-grid">
              {dataAddImg &&
                dataAddImg.map((row) => (
                  <div key={row.id} className="row-image">
                    <img
                      className="img-fluid w-100 h-100"
                      src={row.image_path}
                    />
                    <Button
                      disabled={loadingDeleteImg}
                      onClick={() => removeImage(row.id)}
                      type="button"
                      color="danger"
                      size="bg"
                      className="btn-icon w-100"
                    >
                      {loadingDeleteImg ? (
                        "Loading..."
                      ) : (
                        <>
                          <Trash size={14} /> Remove Image
                        </>
                      )}
                    </Button>
                  </div>
                ))}
              {/* {currentImages && currentImages.map(row => (<div key={row.id} className='row-image'>
                  <img className='img-fluid w-100 h-100' src={row.image_path} />  
                  <Button disabled={loadingDeleteImg} onClick={() => removeImage(row.id)} type='button' color='danger' size='bg' className='btn-icon w-100'>
                    {loadingDeleteImg ? 'Loading...' : <><Trash size={14} /> Remove Image</>}
                  </Button>
                </div>))} */}
            </div>
          </Col>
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
                "Update"
              )}
            </Button>
          </Col>
        </Row>
      </Card>
    </Fragment>
  );
};

export default Edit;
