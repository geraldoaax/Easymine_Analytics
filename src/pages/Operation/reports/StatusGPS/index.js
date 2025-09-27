import React, { memo } from 'react'
import { PageHeader } from 'antd'

import { Header } from './components/Header'
import { Title } from '@/components/report/Title'
import StatusGPSTable from './components/StatusGPSTable/index'
import { Container } from './components/Container'
import { TITLE_ID } from './Settings/Constants'
import { ReportProvider } from './Context/ReportContext'

export default memo(() => {
  return (
    <ReportProvider>
      <Title id={TITLE_ID} />
      <Container>
        <PageHeader>
          <Header />
          <StatusGPSTable />
        </PageHeader>
      </Container>
    </ReportProvider>
  )
})
