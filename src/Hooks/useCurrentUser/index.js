import { useSelector } from 'dva'
import { TCurrentUser } from './types'

/** 
 * @returns {TCurrentUser|undefined}
 */
export const useCurrentUser = () =>
  useSelector(state => state.user.currentUser)

