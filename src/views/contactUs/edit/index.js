// ** React Imports
import { Fragment } from "react";

// ** Custom Components
import Breadcrumbs from "@components/breadcrumbs";

// ** Third Party Components
import { Row, Col } from "reactstrap";

// ** Demo Components
import Edit from "./Edit";

// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";

const Tables = () => {
  return (
    <Fragment>
      <Breadcrumbs
        data={[{ title: "Contact Us", link: "/contact-us" }, { title: "Edit" }]}
      />
      <Row>
        <Col sm="12">
          <Edit />
        </Col>
      </Row>
    </Fragment>
  );
};

export default Tables;
