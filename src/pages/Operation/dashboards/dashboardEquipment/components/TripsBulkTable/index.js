import React from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { Table, Typography } from 'antd'

const { Text } = Typography

function TripsBulkTable({ data = [] }) {
  const columns = [
    {
      title: formatMessage({ id: 'dashboard.equipament.table.machine' }),
      dataIndex: 'desc',
      key: 'desc',
      sorter: (a, b) => a.machine - b.machine,
    },
    {
      title: formatMessage({ id: 'dashboard.equipament.table.trips' }),
      dataIndex: 'trips',
      key: 'trips',
      sorter: (a, b) => a.trips - b.trips,
      align: 'center',
    },
    {
      title: formatMessage({ id: 'dashboard.equipament.table.mass' }),
      dataIndex: 'mass',
      key: 'mass',
      sorter: (a, b) => a.mass - b.mass,
      align: 'center',
    },
  ]

  return (
    <Table
      rowClassName={(record, index) =>
        index % 2 === 0 ? styles.rowLight : styles.rowDark
      }
      dataSource={data}
      columns={columns}
      pagination={false}
      summary={pageData => {
        let totalTrip = 0
        let totalMass = 0

        pageData.forEach(({ trips, mass }) => {
          totalTrip += trips
          totalMass += mass
        })

        return (
          <>
            <Table.Summary.Row
              style={{
                backgroundColor: '#1d91ff',
              }}
            >
              <Table.Summary.Cell align="right">
                <strong>Total:</strong>
              </Table.Summary.Cell>
              <Table.Summary.Cell align="center">
                <Text style={{ color: '#fff' }}>{totalTrip}</Text>
              </Table.Summary.Cell>
              <Table.Summary.Cell align="center">
                <Text style={{ color: '#fff' }}>
                  {parseFloat(totalMass).toFixed(2)}
                </Text>
              </Table.Summary.Cell>
            </Table.Summary.Row>
          </>
        )
      }}
    />
  )
}

export default TripsBulkTable
