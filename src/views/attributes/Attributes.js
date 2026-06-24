// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from "react";
import { Navigate, NavLink } from "react-router-dom";
import axios from "axios";
import { Helmet } from "react-helmet";
import moment from "moment";

// ** Customize Modal Component
import SwitchOff from "./SwitchOff";
import SwitchOn from "./SwitchOn";

// ** Third Party Components
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import {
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
} from "react-feather";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
const MySwal = withReactContent(Swal);
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAttributes,
  deleteAttribute,
  closeModal,
} from "../../redux/attributes/index";
import { GetJwt } from "../../helpers/index";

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
} from "reactstrap";

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
  <div className="form-check">
    <Input type="checkbox" ref={ref} {...props} />
  </div>
));

const Attributes = () => {
  // ** States
  const [deleteModal, setDeleteModal] = useState(false);
  const [toaster, setToaster] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [dataObj, setDataObj] = useState({});

  const [currentPage, setCurrentPage] = useState(0);
  const [counterRows, setCounterRows] = useState(10);
  const [dataRowsCounter, setDataRowsCounter] = useState(0);

  const dispatch = useDispatch();
  const data = useSelector((state) => state.attributes.data);
  const loading = useSelector((state) => state.attributes.loading);
  const loadingDelete = useSelector((state) => state.attributes.delete.loading);
  const successDelete = useSelector((state) => state.attributes.delete.success);

  // ** Vars
  const states = [
    "success",
    "danger",
    "warning",
    "info",
    "dark",
    "primary",
    "secondary",
  ];

  const status = {
    1: { title: "Current", color: "light-primary" },
    2: { title: "Professional", color: "light-success" },
    3: { title: "Rejected", color: "light-danger" },
    4: { title: "Resigned", color: "light-warning" },
    5: { title: "Applied", color: "light-info" },
  };

  useEffect(() => {
    if (successDelete) {
      MySwal.fire({
        icon: "success",
        title: "Removed!",
        text: "Attribute removed successfully.",
        customClass: {
          confirmButton: "btn btn-success",
        },
      });
    }
  }, [successDelete]);

  async function deleteData(id) {
    await dispatch(deleteAttribute({ dataId: id }));
    dispatch(closeModal());
  }

  //  Delete Row
  const handleConfirmCancel = (id, name) => {
    return MySwal.fire({
      title: "",
      text: `Are you sure you would like to remove this attribute? ${name}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: loadingDelete ? (
        <>
          <Spinner color="white" size="sm" /> Loading..
        </>
      ) : (
        "Yes"
      ),
      customClass: {
        confirmButton: "btn btn-primary",
        cancelButton: "btn btn-outline-danger ms-1",
      },
      buttonsStyling: false,
    }).then(async function (result) {
      if (result.value) {
        deleteData(id);
      } else if (result.dismiss === MySwal.DismissReason.cancel) {
        MySwal.fire({
          title: "Cancelled",
          text: "Remove Attribute Cancelled!!",
          icon: "error",
          customClass: {
            confirmButton: "btn btn-success",
          },
        });
      }
    });
  };

  useEffect(() => {
    dispatch(fetchAttributes());
  }, [dispatch]);

  // Delete Row
  function deleteFakeRow(status, id) {
    if (status) {
      // data.splice(index, 1)
      // setData((data) => [...data])
      const newArr = data.filter((row) => row.id !== id);
      setData(newArr);
    }
  }

  // Edit  Row
  // function editFakeRow(index, data, status) {
  //   if (status) {
  //     if (data[index]) {
  //       let newArr = [...data];
  //       newArr[index].comment = data.comment;
  //       setComments(newArr);
  //     }
  //   }
  // }

  // ** Table Common Column
  const columns = [
    {
      name: "Key",
      maxWidth: "250px",
      sortable: (row) => row.key,
      selector: (row) => row.key,
    },
    {
      name: "Value",
      maxWidth: "500px",
      sortable: (row) => row.value,
      selector: (row) => row.value,
    },
    {
      name: "Status",
      maxWidth: "250px",
      sortable: (row) => parseInt(row.status),
      cell: (row) => {
        return parseInt(row.status) === 1 ? (
          <SwitchOn key={row.id} id={row.id} status={parseInt(row.status)} />
        ) : (
          <SwitchOff key={row.id} id={row.id} status={parseInt(row.status)} />
        );
      },
    },
    {
      name: "Created At",
      sortable: true,
      minWidth: "100px",
      selector: (row) => {
        return row.created_at ? moment(row.created_at).format("LL") : "--";
      },
    },
    {
      name: "Actions",
      allowOverflow: true,
      maxWidth: "50px",
      cell: (row, index) => {
        return (
          <div className="d-flex">
            <UncontrolledDropdown>
              <DropdownToggle className="pe-1" tag="span">
                <MoreVertical size={15} />
              </DropdownToggle>
              <DropdownMenu end>
                <NavLink to={`${row.id}/edit`}>
                  <DropdownItem tag="button" className="w-100">
                    <Edit size={15} />
                    <span className="align-middle ms-50">View / Edit</span>
                  </DropdownItem>
                </NavLink>
                <DropdownItem
                  tag="button"
                  className="w-100"
                  onClick={() => handleConfirmCancel(row.id, row.key)}
                >
                  <Trash size={15} />
                  <span className="align-middle ms-50">Delete</span>
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>
          </div>
        );
      },
    },
  ];

  // ** Function to handle filter
  const handleFilter = (e) => {
    const value = e.target.value;
    let updatedData = [];
    setSearchValue(value);

    const status = {
      1: { title: "Un Active", color: "light-danger" },
      2: { title: "Active", color: "light-success" },
    };

    if (value.length) {
      updatedData = data.filter((item) => {
        const startsWith =
          item.key.toLowerCase().startsWith(value.toLowerCase()) ||
          item.value.toLowerCase().startsWith(value.toLowerCase()) ||
          item.status?.toLowerCase().startsWith(value?.toLowerCase()) ||
          item.created_at?.toLowerCase().startsWith(value?.toLowerCase());

        const includes =
          item.key.toLowerCase().includes(value.toLowerCase()) ||
          item.value.toLowerCase().includes(value.toLowerCase()) ||
          item.status?.toLowerCase().includes(value?.toLowerCase()) ||
          item.created_at?.toLowerCase().includes(value?.toLowerCase());

        if (startsWith) {
          return startsWith;
        } else if (!startsWith && includes) {
          return includes;
        } else return null;
      });
      setFilteredData(updatedData);
      setDataRowsCounter(updatedData.length);
      setSearchValue(value);
    } else {
      setDataRowsCounter(data.length);
    }
  };

  // ** Function to handle Pagination
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  // ** Custom Pagination
  const CustomPagination = () => {
    return (
      <Row className="justify-content-between mx-0">
        <Col
          className="d-flex align-items-center justify-content-start mt-1 mb-1"
          md="auto"
          sm="auto"
        >
          <div className="d-flex mt-md-0 mt-1">
            {dataRowsCounter ? dataRowsCounter : data.length} Total
          </div>
        </Col>
        <Col
          className="d-flex align-items-center justify-content-start"
          md="auto"
          sm="auto"
        >
          <ReactPaginate
            previousLabel=""
            nextLabel=""
            forcePage={currentPage}
            onPageChange={(page) => handlePagination(page)}
            pageCount={
              searchValue.length
                ? Math.ceil(filteredData.length / counterRows)
                : Math.ceil(data.length / counterRows) || 1
            }
            breakLabel="..."
            pageRangeDisplayed={2}
            marginPagesDisplayed={2}
            activeClassName="active"
            pageClassName="page-item"
            breakClassName="page-item"
            nextLinkClassName="page-link"
            pageLinkClassName="page-link"
            breakLinkClassName="page-link"
            previousLinkClassName="page-link"
            nextClassName="page-item next-item"
            previousClassName="page-item prev-item"
            containerClassName="pagination react-paginate separated-pagination pagination-sm justify-content-end mt-1"
          />
        </Col>
      </Row>
    );
  };

  const close = (
    <button
      onClick={() => setToaster(false)}
      type="button"
      className="ms-1 btn-close"
    >
      <span>×</span>
    </button>
  );

  async function counterBoxHandler(e) {
    setCounterRows(e.target.value);
    setCurrentPage(0);
    await dispatch(fetchAttributes());
  }

  let redirect = "";
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />;
  }

  return (
    <Fragment>
      {redirect}
      <Helmet>
        <title>{process.env.REACT_APP_NAME} | Attributes</title>
      </Helmet>
      <Card>
        <div className="table-bar d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <label htmlFor="rows-per-page">Show</label>
            <Input
              className="mx-50"
              type="select"
              id="rows-per-page"
              value={counterRows}
              onChange={counterBoxHandler}
              style={{ width: "5rem" }}
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </Input>
            <label htmlFor="rows-per-page">Entries</label>
          </div>

          <div className="d-flex">
            <div className="table-bar-input d-flex align-items-center">
              <Label className="me-1 mb-0" for="search-input">
                Search
              </Label>
              <Input
                className="dataTable-filter h-100"
                type="text"
                bsSize="sm"
                id="search-input"
                value={searchValue}
                onChange={handleFilter}
                disabled={loading}
              />
            </div>

            <div className="table-bar-action pl-1rem">
              <NavLink to="create">
                <Button className="mr-2 ml-0" color="primary">
                  <Plus size={15} />
                  <span className="align-middle ms-50">Add Attribute</span>
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
        {loading ? (
          <div className={`spinner-container`}>
            <Spinner className="me-25" size="lg" />
          </div>
        ) : (
          <div className="react-dataTable react-dataTable-selectable-rows">
            <DataTable
              noHeader
              pagination
              // selectableRows
              columns={columns}
              rowKey={(data) => data.id}
              key={(data) => data.id}
              paginationPerPage={counterRows}
              className="react-dataTable"
              sortIcon={<ChevronDown size={10} />}
              paginationComponent={CustomPagination}
              selectableRowsComponent={BootstrapCheckbox}
              data={searchValue.length ? filteredData : data}
              paginationDefaultPage={currentPage + 1}
              paginationRowsPerPageOptions={[10, 25, 50, 100]}
            />
          </div>
        )}
      </Card>
      {toaster ? (
        <Toast className="toaster-tables">
          <ToastHeader close={close} icon="success">
            Success
          </ToastHeader>
          <ToastBody>Successfully added new attribute</ToastBody>
        </Toast>
      ) : (
        ""
      )}
    </Fragment>
  );
};

export default Attributes;
