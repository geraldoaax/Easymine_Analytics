// eslint-disable-next-line no-use-before-define
import React, { useContext } from 'react'
import { Tree } from 'antd'
import { formatMessage } from 'umi'
import { DotChartOutlined  } from '@ant-design/icons'
import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'

function TreeLoadingAndDumpingPoint({ onClose }) {
  const treeData = [
    {
      title: `${formatMessage({ id: 'report.menu.options.tree.LoadingAndDumpingPoint' })}`,
      key: '23',
      icon: <DotChartOutlined style={{ color: '#44d1dd' }} />,
    },
  ]

  const appcontext = useContext(ReportContext)
  const onSelect = () => {
    appcontext.setMoLoadingAndDumpingPoint(true)

    onClose && onClose()
  }

  return (
    <Tree
      selectable={false}
      onClick={onSelect}
      showIcon
      defaultSelectedKeys={['0-0-0']}
      switcherIcon={<DotChartOutlined style={{ color: '#44d1dd' }} />}
      treeData={treeData}
    />
  )
}
export default TreeLoadingAndDumpingPoint
