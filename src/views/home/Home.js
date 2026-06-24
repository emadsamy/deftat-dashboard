import { useEffect } from 'react'
import { Navigate, NavLink } from 'react-router-dom'
import {
  Row,
  Col,
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  CardText,
  CardLink
} from "reactstrap"
import * as Icon from 'react-feather'
import CardTransactions from './DefultCard'
import VisitorsChart from './VisitorsChart'
import VisitorsCountries from './VisitorsCountries'
import { GetJwt } from '../../helpers/index'
import { useDispatch, useSelector } from "react-redux"
import { entity } from "../../redux/statistics/statistics"

const Home = () => {
  const dispatch = useDispatch()

  const data = useSelector((state) => state.statistics.entity.data)

  useEffect(() => {
    dispatch(entity())
  }, [])

  let redirect = ""
  if (!GetJwt()) {
    redirect = <Navigate to="/login" />
  }
  return (
    <>
      {redirect}
      <div>
        <Card>
          <CardHeader>
            <CardTitle tag='h4'>Statistics</CardTitle>
          </CardHeader>
          <Row>
            <Col xs='12' lg={3}>
              <CardTransactions 
                title="Providers" 
                count={data && data.provider} 
                icon={<Icon.Users size={18} />} 
                />
            </Col> 

            <Col xs='12' lg={3}>
              <CardTransactions 
                title="Users" 
                count={data && data.customer} 
                icon={<Icon.Users size={18} />} 
                color={'light-danger'}
                />
            </Col>

            <Col xs='12' lg={3}>
              <CardTransactions 
                title="Services" 
                count={data && data.services} 
                icon={<Icon.CheckCircle size={18} />}
                color={'light-success'} 
                />
            </Col>  

            <Col xs='12' lg={3}>
              <CardTransactions 
                title="Tasks" 
                count={data && data.tasks} 
                icon={<Icon.CheckSquare size={18} />}
                color={'light-info'} 
                />
            </Col>

            <Col xs='12' lg={3}>
              <CardTransactions 
                title="Packages" 
                count={data && data.packages} 
                icon={<Icon.Package size={18} />}
                color={'light-warning'} 
                />
            </Col>

            <Col xs='12' lg={3}>
              <CardTransactions 
                title="Visitors" 
                count={data && data.visitors} 
                icon={<Icon.Activity size={18} />} 
                />
            </Col>     
          </Row>
        </Card>
        <Row>
          <Col className='mb-2' xs='12' lg={12}>
            <VisitorsChart />
          </Col> 
          <Col className='mb-2' xs='12' lg={12}>
            <VisitorsCountries />
          </Col>         
        </Row>
      </div>
    </>
  )
}

export default Home