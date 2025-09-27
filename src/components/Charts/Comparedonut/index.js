import React, { memo, useEffect, useState } from 'react';
import { Chart, Tooltip, Legend, Facet } from 'bizcharts';
import DataSet from '@antv/data-set';

function Comparedonut() {
  const data = [
    {
      year: 'Basculamentos(200)',
      area: 'Carga',
      profit: 100,
    },
    {
      year: 'Basculamentos(200)',
      area: 'Auto',
      profit: 10,
    },
    {
      year: 'Basculamentos(200)',
      area: 'Manual',
      profit: 200,
    },
    {
      year: 'Carregamentos(190)',
      area: 'Carga',
      profit: 100,
    },
    {
      year: 'Carregamentos(190)',
      area: 'Auto',
      profit: 10,
    },
    {
      year: 'Carregamentos(190)',
      area: 'Manual',
      profit: 200,
    },
  ];
  const { DataView } = DataSet;
  const cols = {
    percent: {
      formatter: val => `${(val * 100).toFixed(2)}%`,
    },
  };
  const id = 0;

  return (
    <div>
      <Chart data={data} height={340} padding="auto" forceFit>
        <Tooltip showTitle={false} />
        <Legend offsetY={-30} />
        <Facet
          type="rect"
          fields={['year']}
          padding={2}
          colTitle={{
            offsetY: 10,
            style: {
              fontSize: 16,
              textAlign: 'center',
              fill: '#999',
            },
          }}
          eachView={(view, facet) => {
            const { data } = facet;
            const dv = new DataView();
            dv.source(data).transform({
              type: 'percent',
              field: 'profit',
              dimension: 'area',
              as: 'percent',
            });
            view.source(dv, {
              percent: {
                formatter: val => `${(val * 100).toFixed(2)}%`,
              },
            });
            view.coord('theta', {
              innerRadius: 0.35,
            });
            view
              .intervalStack()
              .position('percent')
              .color('area', ['#F20505', '#BFF207', '#fcaf16', '#F27405'])
              .label('percent', {
                offset: -8,
              })
              .style({
                lineWidth: 1,
                stroke: '#000c17',
              });
          }}
        />
      </Chart>
    </div>
  );
}
export default memo(Comparedonut);
