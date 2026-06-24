// ** React Imports
import { Fragment } from 'react'

// ** Custom Components
import Breadcrumbs from '@components/breadcrumbs'

// ** Third Party Components
import { Row, Col } from 'reactstrap'

// ** Demo Components
import SubCategories from './SubCategories'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const Tables = () => {
  return (
    <Fragment>
      <Breadcrumbs data={[{ title: 'Sub Categories' }]} />
      <Row>
        <Col sm='12'>
          <SubCategories />
        </Col>
      </Row>
    </Fragment>
  )
}

export default Tables
