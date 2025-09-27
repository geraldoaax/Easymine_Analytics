import React, { memo } from 'react'
import { PageHeader } from 'antd'

import { ReportProvider } from './Context/ReportContext'
import { Header } from './components/Header'
import { Data } from './Data'
import { Title } from '@/components/report/Title'
import { Container } from './components/Container'

import styles from './index.less'

import { TITLE_ID } from './settings/Constants'

export default memo(() => {
  return (
    <ReportProvider>
      <Title id={TITLE_ID} />
      <Container>
        <PageHeader>
          <Header />
          <Data />
        </PageHeader>
      </Container>
    </ReportProvider>
  )
})
