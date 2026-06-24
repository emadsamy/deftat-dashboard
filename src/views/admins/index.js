// ** React Imports
import { Fragment } from 'react'

// ** Custom Components
import Breadcrumbs from '@components/breadcrumbs'

// ** Third Party Components
import { Row, Col } from 'reactstrap'

// ** Demo Components
import Admins from './Admins'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const Tables = () => {
  return (
    <Fragment>
      <Breadcrumbs data={[{ title: 'Admins' }]} /> {/* { title: 'Admins', link: '/home' }, */}
      <Row>
        <Col sm='12'>
          <Admins />
        </Col>
      </Row>
    </Fragment>
  )
}

export default Tables
