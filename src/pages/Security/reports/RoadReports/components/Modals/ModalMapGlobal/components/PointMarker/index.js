import { useState } from 'react';
import { Popover, Typography } from 'antd';
import { formatMessage } from '@/utils/locale';
import { Map } from '@/components/Map/V2/Map'

const { Text } = Typography

const Item = ({ labelId, value, unit }) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '5px 0',
        color: '#000',
        fontSize: '21px',
      }}
    >
      <Text
        style={{
          marginRight: '10px',
        }}
      >
        {formatMessage({ id: labelId })}:
      </Text>
      <span>
        <Text>{value}</Text>
        {unit && (
          <span style={{ marginLeft: '5px' }}>{<Text>{unit}</Text>}</span>
        )}
      </span>
    </div>
  )
}


const Info = ({ tag, description, operator, dateTime, onClick }) => {
  return (
    <div onClick={onClick}>
      <Item labelId="field.tag" value={tag} />
      <Item labelId="field.operator" value={operator} />
      <Item labelId="field.dateTime" value={dateTime} />
      <Item labelId="field.description" value={description} />
    </div>
  );
};

export const PointMarker = ({ longitude, latitude, description, tag, operator, dateTime }) => {
  const [open, setOpen] = useState(false);

  const hide = () => {
    setOpen(false);
  };

  const handleOpenChange = (newOpen) => {
    setOpen(newOpen);
  };

  return (
    <Map.Marker longitude={longitude} latitude={latitude}>
      <Popover
        content={<Info tag={tag} description={description} operator={operator} dateTime={dateTime} onClick={hide} />}
        title={tag}
        open={open}
        onOpenChange={handleOpenChange}
      >
        <div
          style={{
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: 'blue',
            border: '2px solid white',
          }}
        />
      </Popover>
    </Map.Marker>
  );
};
