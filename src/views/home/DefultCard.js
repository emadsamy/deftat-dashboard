// ** Custom Components
import Avatar from '@components/avatar'

// ** Icons Imports
import * as Icon from 'react-feather'

// ** Reactstrap Imports
import { Row, Col, Card, CardHeader, CardTitle, CardBody } from 'reactstrap'

const CardTransactions = ({title, count, icon, color}) => {

  return (
    <Card className='card-transaction mb-1'>
      <CardBody className='pt-0 pb-0'>
        <Row>
          <Col sm={6} lg={3} className='mb-1'>
            <div className='transaction-item'>
              <div className='d-flex'>
                <Avatar className='rounded' color={color ? color : 'light-primary'} icon={icon} />
                <div>
                  <h6 className='transaction-title'>{count}</h6>
                  <small>{title}</small>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </CardBody>
    </Card>
  )
}

export default CardTransactions
