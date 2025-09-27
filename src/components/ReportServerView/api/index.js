import requestReportServer from '@/utils/requestReportServer'

export const getReport = ({ path, params, data }) => {
    return requestReportServer({
        path,
        data, 
        params: {
            ...params,
            'rs:Format': 'MHTML',
            'rs:timeStamp': Date.now(),
        }
    })
}