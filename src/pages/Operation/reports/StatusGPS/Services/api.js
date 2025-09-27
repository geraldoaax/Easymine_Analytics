import requestReport from '@/utils/requestReport';
import { SOURCE_DATA_URL } from '../Settings/Constants';

export async function fetchStatusGPS(params) {
  return requestReport(SOURCE_DATA_URL, {
    method: 'POST',
    params,
  });
}
