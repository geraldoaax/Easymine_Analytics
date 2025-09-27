import React, { memo, useEffect, useState } from 'react';
import { Chart, Geom, Axis, Tooltip, Coord, Legend } from 'bizcharts';
import DataSet from '@antv/data-set';

function Grouped() {
  const data = [
    {
      label: 'Carregamentos',
      Zerado: 2,
      Ok: 60,
      '1º Decil': 10,
      '10º Decil': 10,
    },
    {
      label: 'Basculamentos',
      Zerado: 8,
      Ok: 54,
      '1º Decil': 10,
      '10º Decil': 10,
    },
    {
      label: 'Dmv',
      Zerado: 20,
      Ok: 90,
      '1º Decil': 10,
      '10º Decil': 10,
    },
    {
      label: 'Dmc',
      Zerado: 15,
      Ok: 14,
      '1º Decil': 10,
      '10º Decil': 10,
    },
    {
      label: 'Vmv',
      Zerado: 10,
      Ok: 14,
      '1º Decil': 10,
      '10º Decil': 10,
    },
    {
      label: 'Vmc',
      Zerado: 4,
      Ok: 80,
      '1º Decil': 10,
      '10º Decil': 10,
    },
    {
      label: 'Tempo de ciclo',
      Zerado: 6,
      Ok: 100,
      '1º Decil': 10,
      '10º Decil': 10,
    },
  ];
  const ds = new DataSet();
  const dv = ds.createView().source(data);
  dv.transform({
    type: 'fold',
    fields: ['Zerado', 'Ok', '1º Decil', '10º Decil'],
    key: 'type',
    value: 'value',
  });

  return (
    <div>
      <Chart height={340} padding="auto" data={dv} forceFit>
        <Legend />
        <Coord />
        <Axis
          name="label"
          label={{
            offset: 12,
          }}
        />
        <Axis name="value" position="right" />
        <Tooltip />
        <Geom
          type="interval"
          position="label*value"
          color={['type', ['#F20505', '#BFF207', '#fcaf16', '#F27405']]}
          adjust={[
            {
              type: 'dodge',
              marginRatio: 1 / 32,
            },
          ]}
        />
      </Chart>
    </div>
  );
}
export default memo(Grouped);
