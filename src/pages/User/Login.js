import React, { memo, useEffect, useRef, useState } from 'react'
import { useSelector, useDispatch } from 'dva'
import { formatMessage, FormattedMessage } from 'umi'
import { Alert } from 'antd'
import Login from '@/components/Login'
import styles from './Login.less'
import md5 from 'md5'
import crypto from 'crypto-js'
import {
  useMsal,
  AuthenticatedTemplate,
  UnauthenticatedTemplate,
} from '@azure/msal-react'
import { loginRequest } from '../../../config/authConfig'
import { Button, Typography } from 'antd'

import { configureCookiesClient } from '@/utils/cookies'
import SelectClient from '@/components/SelectClient'

const { Title } = Typography
const { UserName, Password, Submit } = Login

function LoginPage() {
  const dispatch = useDispatch()
  const login = useSelector(state => state.login)
  const submitting = useSelector(state => state.loading.effects['login/login'])

  const loginForm = useRef(null)
  const { instance, accounts, useIsAuthenticated } = useMsal()

  async function handleLogin(instance, accounts) {
    const request = {
      ...loginRequest,
      account: accounts[0],
    }
    await instance
      .acquireTokenSilent(request)
      .then(response => {
        if (response.account.username) {
          let values = {
            Login: `${response.account.username}`,
            password: 'Login Azure',
            TipoLogin: 'AZ',
          }

          dispatch({
            type: 'login/login',
            payload: {
              ...values,
              type: 'account',
            },
          })
        }
      })
      .catch(e => {
        instance.acquireTokenRedirect(request)
      })
  }

  function onSubmit(err, values) {
    if (!err) {
      values.Login = values.Login.toLocaleUpperCase()

      dispatch({
        type: 'login/login',
        payload: {
          ...values,
          type: 'account',
        },
      })
    }
  }

  function onPasswordPressEnter(e) {
    e.preventDefault()
    loginForm.current.validateFields(onSubmit)
  }

  function signOutClickHandler(instance, accounts) {
    const logoutRequest = {
      account: instance.getAccountByHomeId(accounts[0].homeAccountId),
      //postLogoutRedirectUri: 'http://localhost:8000/',
    }
    console.log(
      'account',
      instance.getAccountByHomeId(accounts[0].homeAccountId)
    )
    instance.logoutRedirect()
  }

  function renderMessage(content) {
    return (
      <Alert
        style={{ marginBottom: 24 }}
        message={content}
        type="error"
        showIcon
      />
    )
  }

  if (!API_URL_MULTCONFIG) {
    configureCookiesClient(0)
  }
  sessionStorage.removeItem('persist:dav')

  return (
    <div className={styles.main}>
      {API_URL_MULTCONFIG && (
        <SelectClient
          className={styles.select}
          disabled={submitting}
        ></SelectClient>
      )}

      <Login defaultActiveKey="account" onSubmit={onSubmit} ref={loginForm}>
        {login.status === 'error' &&
          login.type === 'account' &&
          !submitting &&
          renderMessage(
            formatMessage({ id: 'app.login.message-invalid-credentials' })
          )}

        <div>
          {/* <Checkbox checked={autoLogin} onChange={this.changeAutoLogin}>
            <FormattedMessage id="app.login.remember-me" />
          </Checkbox>
          <a style={{ float: 'right', zIndex: 10 }} href="">
            <FormattedMessage id="app.login.forgot-password" />
          </a> */}
        </div>
        <UserName
          name="Login"
          disabled={submitting}
          placeholder={formatMessage({ id: 'placeholder.userName' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'validation.userName.required' }),
            },
          ]}
        />
        <Password
          disabled={submitting}
          name="password"
          placeholder={formatMessage({ id: 'placeholder.password' })}
          rules={[
            {
              required: true,
              message: formatMessage({ id: 'validation.password.required' }),
            },
          ]}
          onPressEnter={onPasswordPressEnter}
        />
        <Submit loading={submitting}>
          <FormattedMessage id="app.login.login" />
        </Submit>

        <UnauthenticatedTemplate>
          <br />
          <Button
            loading={submitting}
            type="primary"
            size="large"
            block
            onClick={() => handleLogin(instance, accounts).then()}
          >
            <FormattedMessage id="app.login.loginAZ" />
          </Button>
        </UnauthenticatedTemplate>
        <AuthenticatedTemplate>
          <br />
          <Button
            loading={submitting}
            size="large"
            block
            type="primary"
            onClick={() => handleLogin(instance, accounts).then()}
          >
            <FormattedMessage id="app.login.loginEasymine" />
          </Button>
          <br />
          <br />
          <Button
            loading={submitting}
            size="large"
            block
            danger
            onClick={() => signOutClickHandler(instance, accounts)}
          >
            <FormattedMessage id="app.login.logOutAz" />
          </Button>
        </AuthenticatedTemplate>

        {/* <div className={styles.other}>
          <Link className={styles.register} to="/user/register">
            <FormattedMessage id="app.login.signup" />
          </Link>
        </div> */}
        {/* <Title level={5} className={styles.versionMin}>
          {appVersion}
        </Title> */}
      </Login>
    </div>
  )
}

export default memo(LoginPage)
