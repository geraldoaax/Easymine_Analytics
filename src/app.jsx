import { message } from 'antd'
import { storageEnhancer } from 'dva-redux-persist'
export const dva = {
  config: {
    // onAction: createLogger(), // redux-logger removed - uncomment and import if needed
    onError(e) {
      message.error(e.message, 3)
    },
    extraEnhancers: [storageEnhancer()],
  },
}
