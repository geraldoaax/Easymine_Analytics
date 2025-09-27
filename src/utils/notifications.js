import { notification } from 'antd'

/**
 * @typedef {import('antd/lib/notification').NotificationInstance} NotificationInstance
 * @name openNotificationWithIcon
 * @param {keyof NotificationInstance} type
 * @param {string} returnMessage
 * @param {string} returnDescription
 * @returns {void}
 */
export const openNotificationWithIcon = (
  type,
  returnMessage,
  returnDescription
) => {
  notification[type]({
    message: returnMessage,
    description: returnDescription,
  })
}
