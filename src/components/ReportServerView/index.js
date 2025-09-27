import { getLocale } from 'umi'
import { Spin, Pagination } from 'antd'
import React, { useEffect, useState } from 'react'
import styles from './index.less'
import { getReport } from './api'

export const ReportServerView = ({
  reportPath,
  reportParams = {},
  search,
  isLoading,
  usePagination = false,
  useDefaultsParams = true,
}) => {
  const [loading, setLoading] = useState(false)
  const [pageNum, setPageNum] = useState(1)
  const [pageData, setPageData] = useState([])
  const [totalPages, setTotalPages] = useState(1)

  const defaultParams = useDefaultsParams
    ? {
        'rc:Toolbar': false,
        language: getLocale(),
        hidetitle: true,
        tableHeaderColor: '#2d2d3b',
        tableBodyColor: '#23232e',
        backColor: '#2c2e41',
        textColor: '#b5b6bc',
      }
    : {}

  const Load = async (pageNmb = 1) => {
    if (reportPath && !loading) {
      setPageNum(pageNmb)
      setLoading(true)
      const pagination = usePagination ? { 'rc:Section': pageNmb } : {}
      const response = await getReport({
        path: reportPath,
        params: {
          ...defaultParams,
          ...pagination,
        },
        data: reportParams,
      })
      setPageData(response ? response.url : [])
      setTotalPages(response ? response.totalPages : 1)
      setPageNum(response ? response.page : 1)
      setLoading(false)
    }
  }

  useEffect(() => {
    isLoading && isLoading(loading)
  }, [loading])

  useEffect(() => {
    search && Load(1)
  }, [search])

  function loadPage(pageNum) {
    setPageNum(pageNum)
    Load(pageNum)
  }

  return pageData.length ? (
    <>
      <div className={styles.divReport}>
        <Spin spinning={loading} size="large" style={{ width: '100%' }}>
          <div className={styles.divReport}>
            {usePagination && (
              <Pagination
                onChange={e => loadPage(e)}
                defaultCurrent={pageNum}
                current={pageNum}
                total={totalPages * 10}
                showSizeChanger={false}
                disabled={loading}
              />
            )}
            <iframe
              title="Report"
              src={pageData}
              style={{
                width: '100%',
                height: '800px',
                border: 0,
              }}
              sandbox="allow-scripts allow-forms"
              frameborder={0}
              seamless={true}
              allowTransparency={true}
            />
          </div>
        </Spin>
      </div>
    </>
  ) : loading ? (
    <Spin size="large" style={{ width: '100%' }} />
  ) : null
}
