import { useEffect } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import { useDispatch, useSelector } from "react-redux"
import { visitorsCountries } from "../../redux/statistics/statistics"
import { Row, Col, Card, CardHeader, CardTitle, CardBody } from 'reactstrap'

// ChartJS.plugins.register(ArcElement, Tooltip, Legend)

const VisitorsCountries = () => {
  const dispatch = useDispatch()

  const visitsData = useSelector((state) => state.statistics.countries.data)

  useEffect(() => {
    dispatch(visitorsCountries())
  }, [])

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: false,
        text: `${process.env.REACT_APP_NAME} Countries Visitors`
      }
    },
    scales: {
      x: {
        stacked: true
      },
      y: {
        stacked: true
      }
    }
  }
  
  const dataAttr = {
    labels: visitsData && visitsData.entity,
    datasets: [
      {
        fill: true,
        label: 'Visitors',
        data: visitsData && visitsData.count,
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(255, 206, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)',
          'rgba(153, 102, 255, 0.2)',
          'rgba(255, 159, 64, 0.2)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)'
        ],
        borderWidth: 1
      }
    ]
  }

  return (
    <Card className='card-transaction pb-2 mb-0 h-100'>
      <CardHeader>
        <CardTitle tag='h4'>Countries Visitors</CardTitle>
      </CardHeader>
      <CardBody className='pt-0 pb-0 d-flex align-items-center'>
        <Pie data={dataAttr} />
      </CardBody>
    </Card>
  )
}

export default VisitorsCountries