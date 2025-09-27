/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { memo, useEffect, useState } from 'react'
import { Select, Tooltip, Typography, Col, Row } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetch } from './services/api'

const { Option } = Select
const { Text } = Typography

function SelectActivityProduction({
  onChange,
  value,
  disabled,
  sectorId,
  allowSelectAll = false,
  allowClear = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  const checkExist = ID => {
    return (
      (_.isArray(data) && data.find(item => item[ID] === value)) ||
      (allowSelectAll && value === -1)
    )
  }

  async function loadData() {
    if (checkExist('FrontID')) {
      return setData(data)
    }

    setData([])

    setLoading(true)

    const result = await fetch({
      sectorID: sectorId || -1,
    })

    if (result.length > 0) {
      setData(result)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value, sectorId])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'activity.placeholder.title' })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      allowClear={allowClear}
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          TODAS
        </Option>
      )}
      {data.map(item => (
        <Option key={item.FrontID} value={item.FrontID}>
          <Tooltip
            placement="top"
            overlayStyle={{ maxWidth: '800px' }}
            title={
              <Col
                style={{
                  border: '#5698 1px solid',
                  borderRadius: '25px',
                  padding: 5,
                }}
              >
                <Row>
                  <Text
                    style={{
                      fontSize: 16,
                      color: value === item.FrontID ? '#f9f6f9' : '#BBB',
                    }}
                  >
                    {item.SourceDescription}
                  </Text>
                </Row>
                <Row>
                  <Text
                    style={{
                      fontSize: 14,
                      color: value === item.FrontID ? '#f9f6f9' : '#00a854',
                    }}
                  >
                    {' ('}
                    {item.Material}
                    {') '}
                  </Text>
                </Row>

                <Row>
                  <Text
                    style={{
                      fontSize: 16,
                      color: value === item.FrontID ? '#f9f6f9' : '#fcaf16',
                    }}
                  >
                    {' => '}
                    {item.TagPrefix}-{item.TagNumber}
                    {' => '}
                  </Text>
                </Row>
                <Row>
                  <Text
                    style={{
                      fontSize: 16,
                      color: value === item.FrontID ? '#f9f6f9' : '#BBB',
                    }}
                  >
                    Destino: {item.DestinyDescription}
                  </Text>
                </Row>
                {item.CorteLavra ? (
                  <Row>
                    <Text
                      style={{
                        fontSize: 14,
                        color: value === item.FrontID ? '#f9f6f9' : '#90f4f6',
                      }}
                    >
                      {` (${item.CorteLavra}) `}
                    </Text>
                  </Row>
                ) : (
                  <></>
                )}
              </Col>
            }
          >
            <Text
              style={{
                fontSize: 16,

                color: value === item.FrontID ? '#f9f6f9' : '#BBB',
              }}
            >
              {item.SourceDescription}
            </Text>

            <Text
              style={{
                fontSize: 14,

                color: value === item.FrontID ? '#f9f6f9' : '#00a854',
              }}
            >
              {' ('}

              {item.Material}

              {') '}
            </Text>

            <Text
              style={{
                fontSize: 16,

                color: value === item.FrontID ? '#f9f6f9' : '#fcaf16',
              }}
            >
              {' => '}
              {item.TagPrefix}-{item.TagNumber}
              {' => '}
            </Text>

            <Text
              style={{
                fontSize: 16,

                color: value === item.FrontID ? '#f9f6f9' : '#BBB',
              }}
            >
              Destino: {item.DestinyDescription}
            </Text>

            {item.CorteLavra ? (
              <Text
                style={{
                  fontSize: 14,
                  color: value === item.FrontID ? '#f9f6f9' : '#90f4f6',
                }}
              >
                {` (${item.CorteLavra}) `}
              </Text>
            ) : (
              <></>
            )}
          </Tooltip>
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectActivityProduction)
