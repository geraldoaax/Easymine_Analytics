/* eslint-disable react/react-in-jsx-scope */
import { ReportContext } from '@/pages/Operation/reports/operations/components/contexts/ReportContext'
import {
  ClockCircleTwoTone,
  FileExcelTwoTone,
  FilePdfTwoTone,
} from '@ant-design/icons'
import {
  Button,
  Col,
  Collapse,
  Form,
  notification,
  PageHeader,
  Progress,
  Row,
  Statistic,
  Tooltip,
  Typography,
} from 'antd'
import moment from 'moment'
import { memo, useContext, useEffect } from 'react'
import { formatMessage } from 'umi'
import DownloadExcel from '../Export'
import Filter from '../Filter'
import Print from '../Print'
import styles from './Header.less'

const { Panel } = Collapse
const { Countdown } = Statistic

function Header() {
  const time = 60000
  const [form] = Form.useForm()
  const deadline = Date.now() + time
  const appcontext = useContext(ReportContext)

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  let interval = null

  useEffect(() => {
    if (appcontext.autoExec) {
      interval = setInterval(() => {
        appcontext.resetConst()
      }, time)
    } else {
      clearInterval(interval)
    }
  }, [appcontext.autoExec])

  const handlePrint = () => {
    setShownPrint(false)
    return <Print />
  }

  async function handleAuto() {
    const { dateStart, dateEnd } = appcontext
    if (
      moment(dateStart, true).isValid() &&
      moment(dateEnd, true).isValid() &&
      appcontext.data.length > 0
    ) {
      appcontext.UpdateAutoExec()
    } else {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'report.message.validation.Search' })
      )
    }
  }

  const returnPrint = () => {
    //console.log('clicou')
    appcontext.setShownPrint(true)
  }

  function handleVisibleFilters() {
    if (appcontext.autoExec === true) {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'report.message.validation.filters' })
      )
      return
    }
    appcontext.resetConst()
    appcontext.SetVisibleFilters(true)
  }

  const returnExcel = () => {
    //console.log('clicou')
    appcontext.setShownExcel(true)
  }

  const SpinTimeReload = () => (
    <Row>
      <Col span={8}>
        <ClockCircleTwoTone
          twoToneColor={appcontext.autoExec ? '#ffbf00' : '#4444'}
        />
      </Col>
      <Col span={12}>
        <Countdown
          valueStyle={{
            fontSize: 14,
            paddingLeft: 10,
            paddingTop: 15,
            fontFamily: Blob,
            fontWeight: 'bold',
          }}
          value={appcontext.autoExec ? deadline : 0}
          Text={formatMessage({ id: 'report.seconds' })}
          format="ss"
        />
      </Col>
    </Row>
  )

  return (
    <>
      <div style={{ width: '100%', marginTop: '0px' }}>
        <PageHeader className={styles.PageHeader}>
          <Row className={styles.DateText} gutter={(16, 16)} align="middle">
            <Filter />
          </Row>

          <Row className={styles.Collapse}>
            <Collapse ghost={['true']} defaultActiveKey={['Header']}>
              <Panel
                header={
                  <Typography
                    style={{
                      fontSize: 14,
                      color: '#909090',
                    }}
                  >
                    Status
                  </Typography>
                }
                key="Header"
                style={{
                  backgroundColor: '#2c2e41',
                  borderRadius: '8px',
                  paddingBottom: '4px',
                }}
              >
                <Row className={styles.HeaderRow} gutter={2} align="middle">
                  <Col span={8}>
                    <span>{`${
                      appcontext.dataProcess === undefined ||
                      appcontext.dataProcess === 0 ||
                      appcontext.dataProcess === 10
                      ? appcontext.data.length
                      : appcontext.dataProcess.length
                      } ${formatMessage({ id: 'report.records' })}.`}</span>

                    <Progress
                      strokeColor={{
                        from: '#108ee9',
                        to: '#87d068',
                      }}
                      percent={`${
                        appcontext.progressPercent !== 'NaN'
                        ? appcontext.progressPercent
                        : 0
                        }`}
                    />
                  </Col>
                  <Col span={2}>
                    <Tooltip
                      className={styles.Margin}
                      title={formatMessage({ id: 'status.exportPDF' })}
                    >
                      <Button
                        shape="circle"
                        style={{ position: 'absolute', top: '1%' }}
                        icon={<FilePdfTwoTone twoToneColor="#f04134" />}
                        onClick={returnPrint}
                      ></Button>
                    </Tooltip>
                  </Col>
                  <Col span={2}>
                    <Tooltip
                      className={styles.Margin}
                      title={formatMessage({ id: 'status.exportExcel' })}
                    >
                      {/* <Button
                        onClick={returnExcel}
                        style={{ position: 'absolute', top: '1%' }}
                        shape="circle"
                        icon={<FileExcelTwoTone twoToneColor="#00a854" />}
                      ></Button> */}
                    </Tooltip>
                  </Col>
                </Row>
              </Panel>
            </Collapse>
          </Row>
          {appcontext.showPrint ? <Print /> : null}
          {appcontext.showExcel ? <DownloadExcel /> : null}
        </PageHeader>
      </div>
    </>
  )
}

export default memo(Header)

/*<Col span={2}>
              <Button
                size="large"
                onClick={handleVisibleFilters}
                shape="circle"
                icon={<FilterOutlined />}
              />
            </Col>
              */

/*
              <Col span={2}>
              <Tooltip
                title={
                  appcontext.autoExe
                    ? `${formatMessage({ id: 'report.disableAutomaticUpdate' })}`
                    : `${formatMessage({ id: 'report.enableAutomaticUpdate' })}`
                }
              >
                 <Button onClick={handleAuto} shape="circle" icon={<SpinTimeReload />}></Button>
              </Tooltip>
            </Col>
            */
