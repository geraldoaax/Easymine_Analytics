// eslint-disable-next-line no-use-before-define
import React, { useContext } from 'react'
import { Tree } from 'antd'
import { formatMessage } from 'umi'
import { MehOutlined, EditOutlined } from '@ant-design/icons'
import { ReportContext } from '@/pages/Operation/reports/Incontingency/Context/ReportContext'

function TreeChangeDTM({ onClose }) {
  const treeData = [
    {
      title: `${formatMessage({
        id: 'report.menu.options.tree.DMT',
      })}`,
      key: '21',
      icon: <EditOutlined style={{ color: '#44d1dd' }} />,
    },
  ]

  const appcontext = useContext(ReportContext)
  const onSelect = () => {
    appcontext.setMoChangeDMT(true)

    onClose && onClose()
  }

  return (
    <Tree
      selectable={false}
      onClick={onSelect}
      showIcon
      defaultSelectedKeys={['0-0-0']}
      switcherIcon={<MehOutlined />}
      treeData={treeData}
    />
  )
}
export default TreeChangeDTM
