import { GlobalOutlined } from '@ant-design/icons'
import { Menu } from 'antd'
import React from 'react'
import { formatMessage, getLocale, setLocale } from 'umi'
import HeaderDropdown from '../HeaderDropdown'
import styles from './index.less'

const SelectLang = props => {
  const { className } = props
  const selectedLang = getLocale()

  const changeLang = ({ key }) => {
    setLocale(key, false), location.reload()
  }

  // const locales = ['pt-BR'];
  // const languageLabels = {
  //   'pt-BR': 'Português',
  // };
  // const languageIcons = {
  //   'pt-BR': '🇧🇷',
  // };
  const locales = ['en-US', 'pt-BR', 'es-ES', 'zh-CN']

  const languageLabels = {
    'en-US': 'English',
    'pt-BR': 'Português BR',
    'es-ES': 'Spanish',
    'zh-CN': '中文',
  }

  const languageIcons = {
    'en-US': 'EN-US',
    'pt-BR': 'PT-BR',
    'es-ES': 'ES-ES',
    'zh-CN': 'ZH-CN',
  }
  const langMenu = (
    <Menu
      className={styles.menu}
      selectedKeys={[selectedLang]}
      onClick={changeLang}
    >
      {locales.map(locale => (
        <Menu.Item key={locale}>
          <span role="img" aria-label={languageLabels[locale]}>
            {languageIcons[locale]}
          </span>{' '}
          {languageLabels[locale]}
        </Menu.Item>
      ))}
    </Menu>
  )
  return (
    <HeaderDropdown overlay={langMenu} placement="bottomRight">
      <span>
        <GlobalOutlined
          title={formatMessage({
            id: 'navBar.lang',
          })}
        />
      </span>
    </HeaderDropdown>
  )
}

export default SelectLang
