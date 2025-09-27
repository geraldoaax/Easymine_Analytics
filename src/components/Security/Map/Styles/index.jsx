// #region import do react, antd, dva e umi
import React, { PureComponent } from 'react'
import { formatMessage } from 'umi'
import { Radio, Divider } from 'antd'
// #endregion

const radioStyle = {
  display: 'block',
  height: '30px',
  lineHeight: '30px',
}

class Styles extends PureComponent {
  render() {
    const { valueMapStyle, onChangeValue } = this.props

    return (
      <>
        <Divider>Map Styles</Divider>
        <Radio.Group
          buttonStyle="solid"
          onChange={onChangeValue}
          value={valueMapStyle}
        >
          <Radio style={radioStyle} value="streets-v11">
            {formatMessage({ id: 'geoprocess.mapLayer.streets' })}
          </Radio>
          <Radio style={radioStyle} value="light-v10">
            {formatMessage({ id: 'geoprocess.mapLayer.light' })}
          </Radio>
          <Radio style={radioStyle} value="dark-v10">
            {formatMessage({ id: 'geoprocess.mapLayer.dark' })}
          </Radio>
          <Radio style={radioStyle} value="outdoors-v11">
            {formatMessage({ id: 'geoprocess.mapLayer.outdoors' })}
          </Radio>
          <Radio style={radioStyle} value="satellite-v9">
            {formatMessage({ id: 'geoprocess.mapLayer.satellite' })}
          </Radio>
        </Radio.Group>
      </>
    )
  }
}

export default Styles
