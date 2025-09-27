import { PageHeader } from 'antd'
import { memo } from 'react'

import { Title } from '@/components/report/Title'
import { Container } from './components/Container'
import { Header } from './components/Header'
import { ReportProvider } from './Context/ReportContext'
import { Data } from './Data'

import { TITLE_ID } from './Settings/Constants'

// Template principal do relatório RS
// Este é o arquivo principal que será importado pelas rotas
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
