/* eslint-disable react/react-in-jsx-scope */
// #region import do react, antd, dva e umi
import MediumCard from '@/components/Charts/MediumCard'
import { ReportContext } from '@/pages/Operation/reports/operations/components/contexts/ReportContext'
import { Collapse, Row, Typography } from 'antd'
import React, { useContext } from 'react'
import StringMask from 'string-mask'
import styles from './index.less'

const mask = new StringMask('###9', { reverse: true })

const { Panel } = Collapse

function Charts() {
  const appcontext = useContext(ReportContext)
  const total = appcontext.data.length

  const summary = appcontext.data.reduce(
    (acc, cycle) => {
      // console.log(cycle, 'cycle')
      acc.massTotal += cycle?.Massa
      switch (cycle.Material) {
        case 'MINÉRIO':
          acc.massMinerio += cycle?.Massa
          break
        case 'ESTÉRIL':
          acc.massEsteril += cycle?.Massa
          break
      }

      return acc
    },
    {
      massTotal: 0,
      massMinerio: 0,
      massEsteril: 0,
    }
  )

  // function numberWithCommas(x) {
  //   return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  // }

  // numberWithCommas(total)
  // console.log(total)

  return (
    <div style={{ width: '100%' }}>
      <Row className={styles.Collapse}>
        <Collapse ghost={['true']} defaultActiveKey={['Charts']}>
          <Panel
            header={
              <Typography style={{ fontSize: 14, color: '#909090' }}>
                Gráficos
              </Typography>
            }
            key="Charts"
          >
            <Row className={styles.Chart} align="middle">
              <MediumCard title="TOTAL DE CICLOS">{total}</MediumCard>
              <MediumCard title="MASSA MOVIMENTADA">
                {summary.massTotal.toFixed(3)}
              </MediumCard>
              {/* <MediumCard title="MASSA MOVIMENTADA MINÉRIO">{summary.massMinerio}</MediumCard>
              <MediumCard title="MASSA MOVIMENTADA ESTÉRIL">{summary.massEsteril}</MediumCard> */}
            </Row>
          </Panel>
        </Collapse>
      </Row>
    </div>
  )
}

export default Charts
