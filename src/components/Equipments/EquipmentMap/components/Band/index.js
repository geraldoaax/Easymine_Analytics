import { BandText } from '../BandText'
import styles from './index.less'

export const Band = ({ children }) => {
  return <div className={styles.glass}>{children}</div>
}

Band.Text = BandText
