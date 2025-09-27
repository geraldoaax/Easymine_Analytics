import React, { memo, useContext } from 'react'
import { PageHeader } from 'antd'

import { ReportProvider } from './Context/ReportContext'
import { Title } from '@/components/report/Title'
import { TITLE_ID } from './Settings/Constants'
import { Container } from './components/Container'
import { Header } from './components/Header'
import Data from './components/Data'
import styles from './index.less'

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
