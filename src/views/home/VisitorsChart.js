import { useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useDispatch, useSelector } from "react-redux"
import { visitors } from "../../redux/statistics/statistics"
import { ChevronDown, Archive, Share, Printer, FileText, File, Grid, Copy, Plus, MoreVertical, Edit, Trash } from 'react-feather'
import { 
  Row,
  Col, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardBody, 
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  UncontrolledButtonDropdown,
  UncontrolledDropdown
} from 'reactstrap'

const VisitorsChart = () => {
  const dispatch = useDispatch()

  const visitsData = useSelector((state) => state.statistics.visitors.data)

  const years = [2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030]
  const currentYear = new Date().getFullYear()

  function getVisitors(selectedYear) {
    dispatch(visitors({year: selectedYear ? selectedYear : currentYear}))
  }

  useEffect(() => {
    getVisitors()
  }, [currentYear])

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: false,
        text: `${process.env.REACT_APP_NAME}  Visitors Chart`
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
        borderColor: '#FFE03D',
        backgroundColor: 'rgba(255, 224, 61, 1)'
      }
    ]
  }

  return (
    <Card className='card-transaction pb-2 mb-0'>
      <CardHeader>
        <CardTitle tag='h4'>Visitors</CardTitle>
        <div className='d-flex'>
          <UncontrolledDropdown>
            <DropdownToggle tag='span'>
              <MoreVertical size={15} />
            </DropdownToggle>
            <DropdownMenu end>
              {years.map((row, index) => (
                <DropdownItem key={index} disabled={row > currentYear} tag='button' className='w-100' onClick={() => getVisitors(row)}>
                  <span className='align-middle ms-50'>{row}</span>
                </DropdownItem>
              ))}
            </DropdownMenu>
          </UncontrolledDropdown>
        </div>
      </CardHeader>
      <CardBody className='pt-0 pb-0'>
        <Bar options={options} data={dataAttr} />
      </CardBody>
    </Card>
  )
}

export default VisitorsChart