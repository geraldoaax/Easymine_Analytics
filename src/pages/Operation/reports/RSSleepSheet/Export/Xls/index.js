import axios from 'axios'
import { useSelector } from 'dva'
import FileSaver from 'file-saver'
import momentTz from 'moment-timezone'
import { useState, useContext } from 'react'
import { getLocale, formatMessage } from 'umi'
import { FileExcelTwoTone } from '@ant-design/icons'
import { Button, Tooltip, Modal, Spin, notification } from 'antd'

import styles from './index.less'
import { getCookies } from '@/utils/cookies'
import { ReportContext } from '../../Context/ReportContext'
import requestReportServer from '@/utils/requestReportServer'
import { SOURCE_DATA_URL, FILENAME_ID } from '../../Settings/Constants'

export const Xls = () => {
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const appcontext = useContext(ReportContext)

  const currentUser = useSelector(state => state.user.currentUser)
  const { UsuarioID } = currentUser

  const { imperativeFiltersValues, optionalFiltersValues } = appcontext
  // const { tipoMaterialID } = optionalFiltersValues;
  const { dateStart, dateEnd, OperatorID } = imperativeFiltersValues
  const dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss')
  const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss')

  const params = {
    language: getLocale(),
    hidetitle: false,
    'rs:Format': 'EXCELOPENXML',
  }

  const data = {
    dataInicial,
    dataFinal,
    OperadorID: OperatorID,
    UsuarioID,
  }

  const handleDownload = async () => {
    setVisible(true)
    setLoading(true)
    try {
      const url = await requestReportServer({
        path: SOURCE_DATA_URL,
        params,
        data,
        exportation: true,
      })
      const token = getCookies('token')
      if (url && token) {
        const options = {
          method: 'POST',
          url: url,
          headers: {
            Authorization: 'Bearer ' + token,
          },
          responseType: 'blob',
        }

        await axios
          .request(options)
          .then(resp => {
            if (resp.status === 200) {
              FileSaver.saveAs(
                resp.data,
                formatMessage({ id: FILENAME_ID }) + '.xlsx'
              )
              setVisible(false)
            } else {
              notification.warning({
                message: formatMessage({
                  id: 'unavailable.service.report.server',
                }),
              })
            }
          })
          .catch(err => {
            console.log(err)
            notification.warning({
              message: formatMessage({
                id: 'unavailable.service.report.server',
              }),
            })
          })
      }
    } catch (error) {
      console.error('Erro durante o download:', error)
      notification.warning({
        message: formatMessage({ id: 'unavailable.service.report.server' }),
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Tooltip
        className={styles.Margin}
        title={formatMessage({ id: 'button.export.xls.tooltip' })}
      >
        <Button
          onClick={() => handleDownload()}
          className={styles.Button}
          shape="circle"
          icon={<FileExcelTwoTone twoToneColor="#00a854" />}
        />
      </Tooltip>
      <Modal
        title={`${formatMessage({ id: 'exporting.data.report.server' })}`}
        data-test-id="ModalExport"
        open={visible}
        onCancel={() => setVisible(false)}
        width="300px"
        height="200px"
        className={styles.modal}
        footer={null}
      >
        <div
          style={{ display: 'flex', width: '100%', justifyContent: 'center' }}
        >
          {loading ? (
            <Spin size="large" />
          ) : (
            <h3 style={{ color: 'red' }}>
              {formatMessage({ id: 'data.export.error.report.server' })}
            </h3>
          )}
        </div>
      </Modal>
    </>
  )
}
