// ** React Imports
import { Fragment } from "react";

// ** Custom Components
import Breadcrumbs from "@components/breadcrumbs";

// ** Third Party Components
import { Row, Col } from "reactstrap";

// ** Demo Components
import Attributes from "./Attributes";

// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";

const Tables = () => {
  return (
    <Fragment>
      <Breadcrumbs data={[{ title: "Attributes" }]} />
      <Row>
        <Col sm="12">
          <Attributes />
        </Col>
      </Row>
    </Fragment>
  );
};

export default Tables;
