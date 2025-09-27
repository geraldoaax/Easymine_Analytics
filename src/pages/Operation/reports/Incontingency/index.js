import React, { memo, useEffect } from 'react'
import { PageHeader } from 'antd'

import { ReportProvider } from './Context/ReportContext'
import { ActivityEditorProvider } from './Context/ActivityEditorContext'
import { usePersistState } from '@/Hooks/usePersistState'

import { Modals } from './components/Modals'
import MenuOptions from './components/Modals/MenuOptions'
import { CycleChangeDMT } from './components/Modals/ModalOptions/CycleChangeDMT'
import { CycleChangeMass } from './components/Modals/ModalOptions/CycleChangeMass'
import { CycleDisregard } from './components/Modals/ModalOptions/CycleDisregard'
import { CycleChangeActivity } from './components/Modals/ModalOptions/CycleChangeActivity'
import { CycleLoadingAndDumpingPoint } from './components/Modals/ModalOptions/CycleLoadingAndDumpingPoint'

import ModalEditActivity from './components/Modals/ModalEditActivity'
import ModalEditActivityGrouping from './components/Modals/ModalEditActivityGrouping'

import { Header } from './components/Header'
import { Data } from './Data'
import { Title } from '@/components/report/Title'
import { Container } from './components/Container'

// #region import api
import { getParameter } from './Services/api'
import { parameter2Bool } from '@/utils/utils'
// # end region import api

import { TITLE_ID } from './Settings/Constants'

export default memo(() => {
  const [, setRegisterZeroDistance] = usePersistState(
    'registrar distancia zerada',
    false
  )

  const [, setRegisterSameDistance] = usePersistState(
    'registrar distancia igual',
    false
  )

  useEffect(() => {
    const getParam = async () => {
      const resultregisterDistanceZero = await getParameter({
        ParametroID: 134,
      })
      const resultregisterSameDistance = await getParameter({
        ParametroID: 145,
      })

      setRegisterZeroDistance(
        parameter2Bool(resultregisterDistanceZero?.Valor, false)
      )
      setRegisterSameDistance(
        parameter2Bool(resultregisterSameDistance?.Valor, false)
      )
    }
    getParam().catch(console.log)
  })
  return (
    <ActivityEditorProvider>
      <ReportProvider>
        <Title id={TITLE_ID} data-test-id="title" />
        <Container>
          <PageHeader>
            <Header />
            <Data />
          </PageHeader>
        </Container>

        <ModalEditActivityGrouping />

        <ModalEditActivity />

        <Modals />
        <CycleChangeDMT />
        <CycleChangeMass />
        <CycleDisregard />
        <CycleChangeActivity />
        <CycleLoadingAndDumpingPoint />
        <MenuOptions />
      </ReportProvider>
    </ActivityEditorProvider>
  )
})
