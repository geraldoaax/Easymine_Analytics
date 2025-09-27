import moment from 'moment'
import { formatMessage } from 'umi'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import styles from './index.less'

const Page = ({
  title,
  dateStart,
  dateEnd,
  children,
  easymineLogo,
  clientLogo,
}) => {
  const dateStartFormatted = moment(dateStart).format(
    getDefaultDateTimeFormat()
  )
  const dateEndFormatted = moment(dateEnd).format(getDefaultDateTimeFormat())
  const dateExecution = moment().format(getDefaultDateTimeFormat())

  return (
    <div className={styles.printPage}>
      <div className={styles.header}>
        <div className={styles.easymineLogo}>
          {easymineLogo && (
            <img
              className={styles.logoImage}
              src={easymineLogo}
              alt="Easymine Logo"
            />
          )}
        </div>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.clientLogo}>
          {clientLogo && (
            <img
              className={styles.logoImage}
              src={clientLogo}
              alt="Client Logo"
            />
          )}
        </div>
      </div>
      <div className={styles.datesInfo}>
        <p>{`${dateStartFormatted}  ${formatMessage({
          id: 'expressions.range.connection',
        })} ${dateEndFormatted}`}</p>
        <p>{dateExecution}</p>
      </div>
      <div className={styles.pageContent}>{children}</div>
    </div>
  )
}

export default Page
