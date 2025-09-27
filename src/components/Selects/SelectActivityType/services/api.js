import request from '@/utils/request';
import { ActivityType } from './types';


/**
 * 
 * @returns {Promise<ActivityType[]>}
 */
export const list = () => {
  return request('activities-type', {
    method: 'GET',
  });
}