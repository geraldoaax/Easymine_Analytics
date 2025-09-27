import { Button, Tooltip } from 'antd'
import { formatMessage } from 'umi'

export const MapEditorButton = ({ onClick, disabled, Icon, titleId }) => {
  return (
    <Tooltip title={titleId ? formatMessage({ id: titleId }) : null}>
      <Button
        style={{
          width: '50px',
          height: '40px',
          borderRadius: '10px',
          backgroundColor: disabled ? '#23232E' : '#444457',
          boxShadow: '2px 2px 10px 2px rgba(0,0,0,0.75)',
          zIndex: 1,
          textJustify: 'center',
          marginRight: '5px',
        }}
        disabled={disabled}
        onClick={onClick}
      >
        {Icon}
      </Button>
    </Tooltip>
  )
}
