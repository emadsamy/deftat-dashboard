// ** React Imports
import { Fragment } from 'react'

// ** Custom Components
import Breadcrumbs from '@components/breadcrumbs'

// ** Third Party Components
import { Row, Col } from 'reactstrap'

// ** Demo Components
import ProviderContacts from './ProviderContacts'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const Tables = () => {
  return (
    <Fragment>
      <Breadcrumbs data={[{ title: 'Provider Contacts' }]} />
      <Row>
        <Col sm='12'>
          <ProviderContacts />
        </Col>
      </Row>
    </Fragment>
  )
}

export default Tables
