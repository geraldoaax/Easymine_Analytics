import { ImperativeFilter } from '@/components/ImperativeFilter'
import { Button, Col, Row } from 'antd'
import { useContext } from 'react'
import { FormattedMessage } from 'umi'
import { ReportContext } from '../../Context/ReportContext'

export const Filters = () => {
  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
    Search,
  } = useContext(ReportContext)

  return (
    <Row gutter={[16, 16]} align="middle">
      {/* Renderiza os filtros dinamicamente baseado na configuração */}
      <Col>
        <ImperativeFilter
          values={imperativeFiltersValues}
          options={imperativeFilterOptions}
        />
      </Col>

      {/* Botões de ação */}
      <Col>
        <Button type="primary" onClick={Search}>
          <FormattedMessage id="button.search" />
        </Button>
      </Col>

      <Col>
        <Button onClick={ResetImperativeFilters}>
          <FormattedMessage id="button.clear" />
        </Button>
      </Col>
    </Row>
  )
}
