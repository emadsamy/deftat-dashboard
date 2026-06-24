// ** React Imports
import { Fragment } from 'react'

// ** Custom Components
import Breadcrumbs from '@components/breadcrumbs'

// ** Third Party Components
import { Row, Col } from 'reactstrap'

// ** Demo Components
import PackageDurations from './PackageDurations'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const Tables = () => {
  return (
    <Fragment>
      <Breadcrumbs data={[{ title: 'Package Durations' }]} />
      <Row>
        <Col sm='12'>
          <PackageDurations />
        </Col>
      </Row>
    </Fragment>
  )
}

export default Tables
