// eslint-disable-next-line no-use-before-define
import React, { useContext } from 'react'
import { Tree } from 'antd'
import { formatMessage } from 'umi'
import { EditOutlined } from '@ant-design/icons'
import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'

function TreeDisregard({ onClose }) {
  const treeData = [
    {
      title: `${formatMessage({ id: 'report.menu.options.tree.Disregard' })}`,
      key: '22',
      icon: <EditOutlined style={{ color: '#44d1dd' }} />,
    },
  ]

  const appcontext = useContext(ReportContext)
  const onSelect = () => {
    appcontext.setMoDisregard(true)

    onClose && onClose()
  }

  return (
    <Tree
      selectable={false}
      onClick={onSelect}
      showIcon
      defaultSelectedKeys={['0-0-0']}
      switcherIcon={<EditOutlined style={{ color: '#44d1dd' }} />}
      treeData={treeData}
    />
  )
}
export default TreeDisregard
