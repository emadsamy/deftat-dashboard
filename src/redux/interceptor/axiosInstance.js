import axios from "axios";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_ENDPOINT,
});

const MySwal = withReactContent(Swal);

// Request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { status } = error.response;
    switch (status) {
      case 401:
        localStorage.removeItem("token");
        break;

      case 404:
        MySwal.fire({
          title: "",
          text: error.response?.data?.message ?? `Something wrong 404 !!`,
          icon: "error",
          showCancelButton: false,
          confirmButtonText: "Ok",
          customClass: {
            confirmButton: "btn btn-primary",
            cancelButton: "btn btn-outline-danger ms-1",
          },
          buttonsStyling: false,
        });
        break;

      case 500:
        MySwal.fire({
          title: "",
          text: error.response?.data?.message ?? `Something wrong 500 !!`,
          icon: "error",
          showCancelButton: false,
          confirmButtonText: "Ok",
          customClass: {
            confirmButton: "btn btn-primary",
            cancelButton: "btn btn-outline-danger ms-1",
          },
          buttonsStyling: false,
        });
        break;

      default:
        return Promise.reject(error);
    }
  }
);

export default axiosInstance;
