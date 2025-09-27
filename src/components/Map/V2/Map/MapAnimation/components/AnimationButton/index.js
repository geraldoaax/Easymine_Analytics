import { Button } from 'antd'
import { formatMessage } from 'umi'

export const AnimationButton = ({ onClick, disabled, Icon, titleId }) => {
  return (
    <Button
      disabled={disabled}
      onClick={onClick}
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
    >
      {Icon}
      {titleId ? formatMessage({ id: titleId }) : null}
    </Button>
  )
}
