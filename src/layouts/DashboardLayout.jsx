import React, { useEffect, useState, memo } from 'react'
import ProLayout, { PageContainer } from '@ant-design/pro-layout'
import { useSelector, useDispatch } from 'dva'
import { Link, connect, formatMessage, history } from 'umi'
import { useIntl } from 'react-intl'
import Authorized from '@/utils/Authorized'
import RightContent from '@/components/GlobalHeader/RightContent'
import GlobalFooter from '@/components/GlobalFooter'
import PageLoading from '@/components/PageLoading'
import logo from '../assets/logo.png'
import logo2 from '../assets/logo-no-text.png'

import { menu } from '@/defaultSettings'
import { SearchBox } from '@/components/Menu/SearchBox'
import { filterMenu, mapMenuOptions } from './Utils/Filter'
import { check } from './Utils/MenuPermission'
import { Row } from 'antd'
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons'
import { usePersistState } from '@/Hooks/usePersistState'

// #region import api
import { getParameter } from './services/api'
import { parameter2Bool } from '@/utils/utils'
// # end region import api

// import ModalMessagesByEquipment from '@/pages/Operation/components/ModalMessageEquipment/components/ModalMessagesByEquipment';

const menuDataRender = menuList =>
  menuList.map(item => {
    const localItem = {
      ...item,
      children: item.children ? menuDataRender(item.children) : [],
    }
    return check(item.authority, localItem, null)
  })

const CompactButton = ({ collapsed, onClick }) => {
  return collapsed ? (
    <MenuUnfoldOutlined
      onClick={onClick}
      style={{ fontSize: 16, paddingRight: 5 }}
    />
  ) : (
    <MenuFoldOutlined
      onClick={onClick}
      style={{ fontSize: 32, paddingRight: 5 }}
    />
  )
}

const Logo = ({ collapsed, onClick }) => {
  return (
    <img
      onClick={onClick}
      src={collapsed ? logo2 : logo}
      // object-fit="cover"
      style={collapsed ? { marginLeft: 3, height: 30, width: 30 } : {}}
    />
  )
}

const setUserPermissionStore = user => {
  if (!user) {
    return false
  }
  localStorage.setItem(
    'AREA',
    _.get(user, 'Areas', []).map(val => val.toString())
  )
  localStorage.setItem(
    'MODULE',
    _.get(user, 'Modulos', []).map(val => val.toString())
  )
  localStorage.setItem(
    'DIRECTORY',
    _.get(user, 'Diretorios', []).map(val => val.toString())
  )
  localStorage.setItem(
    'FUNCTIONALITY',
    _.get(user, 'Funcionalidades', []).map(val => val.toString())
  )
  return true
}

const DashboardLayout = ({ children, routes, ...props }) => {
  const [, setShowMonitoringBar] = usePersistState(
    'mostrar barra de monitoramento',
    false
  )
  const [, setRefreshTimeMonitoringBar] = usePersistState(
    'tempo de refresh para barra de monitoramento',
    1000
  )

  const [, setSoundAlert] = usePersistState(
    'apresentar alerta sonoro quando equipamento entrar manutenção',
    false
  )

  const [keyWord, setKeyWord] = useState('')
  const [options, setOptions] = useState([])
  const [collapsed, setCollapsed] = useState(false)

  const toogleCollapsed = () => setCollapsed(prev => !prev)

  const { formatMessage } = useIntl()
  const settings = useSelector(state => state.settings)

  const user = useSelector(state => state.user.currentUser)
  const permissions = setUserPermissionStore(user)

  useEffect(() => {
    const getParam = async () => {
      const showMonitoringBar = await getParameter({
        ParametroID: 139,
      })

      const refreshTimeMonitoringBar = await getParameter({
        ParametroID: 140,
      })

      const soundAlert = await getParameter({
        ParametroID: 144,
      })

      setShowMonitoringBar(parameter2Bool(showMonitoringBar?.Valor, false))
      setRefreshTimeMonitoringBar(
        refreshTimeMonitoringBar?.Valor
          ? +refreshTimeMonitoringBar?.Valor
          : 1000
      )
      setSoundAlert(parameter2Bool(soundAlert?.Valor, false))
    }
    getParam().catch(console.log)
  })

  return (
    <div
      style={{
        height: '100vh',
      }}
    >
      <ProLayout
        logo={<Logo collapsed={collapsed} />}
        siderWidth={280}
        collapsed={collapsed}
        onCollapse={en => setCollapsed(en)}
        menuItemRender={(menuItemProps, defaultDom) => {
          if (menuItemProps.isUrl) {
            return defaultDom
          }

          return <Link to={menuItemProps.path}>{defaultDom}</Link>
        }}
        menuExtraRender={item => {
          const { collapsed } = item

          return (
            <Row>
              <CompactButton onClick={toogleCollapsed} collapsed={collapsed} />
              {!collapsed && (
                <SearchBox
                  data={options}
                  value={keyWord}
                  onSearch={e => {
                    setKeyWord(e)
                  }}
                  onSelect={path => {
                    history.replace(path || '/')
                  }}
                />
              )}
            </Row>
          )
        }}
        breadcrumbRender={(routers = []) => [
          {
            path: '/',
            breadcrumbName: formatMessage({
              id: 'menu.home',
              defaultMessage: 'Home',
            }),
          },
          ...routers,
        ]}
        itemRender={(route, params, routes, paths) => {
          const first = routes.indexOf(route) === 0
          return first ? (
            <Link to={paths.join('/')}>{route.breadcrumbName}</Link>
          ) : (
            <span>{route.breadcrumbName}</span>
          )
        }}
        postMenuData={menus => {
          const home = menus.slice(0, 1) // home não pode ser filtrado
          const menu = menus.slice(1)
          const filteredMenu = filterMenu(menu || [], keyWord)
          const newOptions = mapMenuOptions(filteredMenu, menu)

          // evita overrender
          if (!_.isEqual(newOptions, options)) {
            setOptions(newOptions)
          }

          return [...home, ...filteredMenu]
        }}
        footerRender={GlobalFooter}
        collapsedButtonRender={false}
        menuDataRender={menuDataRender}
        formatMessage={formatMessage}
        rightContentRender={() => <RightContent />}
        {...settings}
        {...props}
        fixSiderbar={true}
      >
        {children}
      </ProLayout>
    </div>
  )
}

export default DashboardLayout
