import Icon from '@ant-design/icons';


const customIcon = ({ color = "#F00" }) => () =>
  <svg width="1em" height="1em" version="1.1" fill={color} viewBox="0 0 16.933 16.933" xmlns="http://www.w3.org/2000/svg">
    <path d="m14.312 1.9999-12.323 0.043925-0.066663 2.5445h8.0584l-7.9029 7.7349h-0.019637l-5.167e-4 0.019637-0.028939 0.028422 0.028422 5.17e-4 -0.065629 2.496h12.478l-0.088367-2.5885-7.8212 0.027905 7.8197-7.6977-0.54312-0.021187h0.56379l-0.088367-2.5885z" fill={color} />
  </svg>

export const OmissionFilledIcon = ({ color, ...props }) => <Icon component={customIcon({ color })}  {...props} />

