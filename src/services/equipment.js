import request from '@/utils/request';

export async function listEquipmentMessagesUnread() {
  return request('equipment-message-count-unread', {
    method: 'GET',
  });
}
