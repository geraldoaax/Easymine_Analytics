import React, { memo, useEffect } from 'react'
import { useSelector, useDispatch } from 'dva'
import { LogoutOutlined, UserOutlined } from '@ant-design/icons'
import { Avatar, Menu, Spin, Tooltip } from 'antd'
import { FormattedMessage, history } from 'umi'
import { formatMessage } from 'umi'
// import ModalUser from '@/pages/Configuration/registers/Users/components/ModalUser';
// import model from '@/pages/Configuration/registers/Users/components/ModalUser/models/modal-user';
import HeaderDropdown from '../HeaderDropdown'
import styles from './index.less'
import { getCookies } from '@/utils/cookies'

function AvatarDropdown({ menu = true }) {
  const dispatch = useDispatch()
  const currentUser = useSelector(state => state.user.currentUser)
  const revokingToken = useSelector(
    state => state.loading.effects['login/logout']
  )
  const navigate = path => {
    history.replace(path || '/')
  }

  useEffect(() => {}, [currentUser])

  function onMenuClick(event) {
    const { key } = event

    if (key === 'center') {
      dispatch(openModal(currentUser))

      return
    }

    if (key === 'logout') {
      const refresh = getCookies('refreshToken')
      dispatch({
        type: 'login/logout',
        payload: {
          revokeToken: true,
          refreshToken: `${refresh}`,
        },
      })

      return
    }

    history.push(`/account/${key}`)
  }

  if (!menu) {
    return (
      <span className={`${styles.action} ${styles.account}`}>
        <Avatar
          size="small"
          className={styles.avatar}
          src={currentUser.avatar}
          alt="avatar"
        />
        <span className={styles.name}>{currentUser.name}</span>
      </span>
    )
  }

  const menuHeaderDropdown = (
    <Menu className={styles.menu} selectedKeys={[]} onClick={onMenuClick}>
      <Menu.Item key="center">
        <UserOutlined />
        <FormattedMessage
          id="menu.account.center"
          defaultMessage="account center"
        />
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="logout" disabled={revokingToken}>
        {revokingToken ? <Spin size="small" /> : <LogoutOutlined />}
        <FormattedMessage id="menu.account.logout" defaultMessage="logout" />
      </Menu.Item>
      {/* <ModalUser /> */}
    </Menu>
  )

  return currentUser && currentUser.Nome ? (
    <HeaderDropdown overlay={menuHeaderDropdown}>
      <span className={`${styles.action} ${styles.account}`}>
        <Avatar
          icon={<UserOutlined />}
          size="small"
          className={styles.avatar}
          src={currentUser.avatar}
          alt="avatar"
        />
        <span className={styles.name}>{currentUser.Nome}</span>
      </span>
    </HeaderDropdown>
  ) : (
    <Tooltip
      title={formatMessage({
        id: 'menu.account.logout',
      })}
    >
      <Spin
        size="small"
        style={{
          marginLeft: 8,
          marginRight: 8,
        }}
        onClick={() => {
          navigate('/user/login')
        }}
      />
    </Tooltip>
  )
}

export function openModal(user) {
  return {
    type: `${model.namespace}/openModal`,
    payload: user,
  }
}

export default AvatarDropdown
