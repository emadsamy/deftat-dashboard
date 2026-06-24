// ** React Imports
import { Fragment } from "react";

// ** Custom Components
import Breadcrumbs from "@components/breadcrumbs";

// ** Third Party Components
import { Row, Col } from "reactstrap";

// ** Demo Components
import Create from "./Create";

// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";

const Tables = () => {
  return (
    <Fragment>
      <Breadcrumbs
        data={[
          { title: "Privacy Policy", link: "/privacy-policy" },
          { title: "Create" },
        ]}
      />
      <Row>
        <Col sm="12">
          <Create />
        </Col>
      </Row>
    </Fragment>
  );
};

export default Tables;
