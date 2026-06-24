// ** React Imports
import { Fragment } from "react";

// ** Custom Components
import Breadcrumbs from "@components/breadcrumbs";

// ** Third Party Components
import { Row, Col } from "reactstrap";

// ** Demo Components
import PrivacyPolicy from "./PrivacyPolicy";

// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";

const Tables = () => {
  return (
    <Fragment>
      <Breadcrumbs data={[{ title: "Privacy Policy" }]} />
      <Row>
        <Col sm="12">
          <PrivacyPolicy />
        </Col>
      </Row>
    </Fragment>
  );
};

export default Tables;
