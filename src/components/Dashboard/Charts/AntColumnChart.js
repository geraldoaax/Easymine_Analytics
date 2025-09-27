import React from 'react'
import { Column } from '@ant-design/plots'

function AntColumnChart({
  columnBackgroundColor,
  columnWidth,
  data = [],
  isGroup = false,
  isStack = false,
  labelPosition = 'middle',
  legendPosition = 'right-top',
  xField = 'label',
  yField = 'value',
  rotate,
  width = 0,
  rotateXaxis = 0,
  scrollBarType, // vertical, horizontal
  scrollColumnWidth, // Column size with scrollbar
  seriesField,
  propsColorLegends = ['#30e7a3', '#ffca74', '#0000fd', '#fa86ae', '#44d1dd'], // prop que prioriza as cores do grafico
  hideLabels, // Propriedade para esconder a label de cima da barra
  labelLine, //Propriedade para labels ficarem com tamanho e acordo com o tamanho da barra
  horizontalSlider,
  labels,
}) {
  const gerLabelColor = ({ [seriesField]: key }) => {
    const index = Array.from(labels).findIndex(label => label.name === key)
    return propsColorLegends[index]
  }

  const columnBackground = columnBackgroundColor
    ? {
        columnBackground: {
          style: {
            fill: columnBackgroundColor,
          },
        },
      }
    : {}

  const scrollBar = scrollBarType
    ? {
        scrollbar: {
          type: scrollBarType,
          categorySize: scrollColumnWidth || columnWidth,
          animate: false,
          style: {
            trackColor: '#292b3d',
            thumbColor: '#1890ff',
          },
        },
      }
    : {}

  const config = {
    // autoFit: width > 0 && false,
    width: width && width,
    data: data, //Configure the data source. The data source is a collection of objects.
    isStack: isStack, //Whether to stack columns.
    isGroup: isGroup, //Whether to group bar charts.
    xField: xField, //Usually the field corresponding to the horizontal coordinate axis.
    yField: yField, //Usually the field corresponding to the vertical coordinate axis
    seriesField: seriesField, //Split fields
    xAxis: {
      label: {
        autoHide: false,
        autoRotate: true,
        // rotate: rotateXaxis && rotateXaxis,
        style: {
          fill: '#fff',
          fontWeight: 500,
          fontSize: 12,
        },
      },
    },
    yAxis: {
      label: {
        style: {
          fill: '#fff',
          fontWeight: 500,
          fontSize: 12,
        },
      },
    },
    color: seriesField && labels ? gerLabelColor : propsColorLegends,
    label: {
      //'top', 'middle', 'bottom'
      position: labelPosition,
      labelLine: labelLine,
      rotate: !!rotate ? (typeof rotate === 'number' ? rotate : 1.3) : 0,
      formatter: (item, obj, index) =>
        hideLabels || hideLabels === true ? `` : item[yField],
      style: {
        fill: '#fff',
        fontWeight: 600,
        fontSize: 11,
      },
    },
    legend: {
      //top, top-right, top-left, bottom, bottom-right, bottom-left, left-bottom, left-top, right-bottom, right-top
      position: legendPosition,
      itemName: {
        style: {
          fill: '#fff',
          fontSize: 14,
          fontWeight: 500,
        },
      },
    },
    //Background style of column graphic
    ...columnBackground,
    maxColumnWidth: columnWidth,
    minColumnWidth: columnWidth,
    ...scrollBar,
  }

  return (
    <Column
      {...config}
      slider={
        horizontalSlider
          ? {
              textStyle: { fill: '#fff', opacity: 100 },
            }
          : undefined
      }
    />
  )
}

export default AntColumnChart
