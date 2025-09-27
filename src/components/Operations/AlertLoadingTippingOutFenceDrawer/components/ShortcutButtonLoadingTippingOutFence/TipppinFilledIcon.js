import Icon from '@ant-design/icons';


const customIcon = ({ color = "#F00" }) => () =>
  <svg width="1em" height="1em" fill={color} aria-hidden="true" data-icon="bg-colors" focusable="false" version="1.1" viewBox="64 64 896 896" xmlns="http://www.w3.org/2000/svg">
    <path d="m328.4 80.072a9.11 9.11 0 0 0-6.4004 2.627l-48 48a9.11 9.11 0 0 0 0 12.801l67.199 67.199-207.8 207.9c-7.1 7.1-7.1 18.6 0 25.6l255.9 256c7.1 7.1 18.6 7.1 25.6 0l256.1-256c7.1-7.1 7.1-18.6 0-25.6l-256-256c-0.6-0.6-1.3-1.1992-2-1.6992l-78.199-78.201a9.11 9.11 0 0 0-6.4004-2.627zm73.799 171.53 178.9 178.9h-357.7l178.8-178.9zm-282.2 564.4c-4.4 0-8 3.6-8 8v80c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-80c0-4.4-3.6-8-8-8h-784z" />
    <path d="m572.97 776.01 111.35-185.58 114.44 185.58z" fill={color} stroke-width="13.653" />
  </svg>






export const TipppinFilledIcon = ({ color, ...props }) => <Icon component={customIcon({ color })}  {...props} />

