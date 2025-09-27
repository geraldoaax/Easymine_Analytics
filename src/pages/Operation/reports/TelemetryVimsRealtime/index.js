import React from 'react'
import { memo, useState, useContext } from 'react'
import { Row, Col, PageHeader, Tabs, Card } from 'antd'
import { formatMessage } from 'umi'

import { ReportContext, ReportProvider } from './Context/ReportContext'
import { Modals } from './components/Modals'
import { Header } from './components/Header'
import { Data } from './Data'
import { Title } from '@/components/report/Title'
import { Container } from './components/Container'

import styles from './index.less'
import { TITLE_ID } from './Settings/Constants'

export default memo(() => {
  return (
    <ReportProvider>
      <Title id={TITLE_ID} data-test-id="title" />
      <Container>
        <PageHeader>
          <Header />
          <Data />
        </PageHeader>
      </Container>
      <Modals />
    </ReportProvider>
  )
})
