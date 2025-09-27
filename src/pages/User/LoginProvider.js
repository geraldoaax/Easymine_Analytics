import React, { memo, useRef } from 'react'

import { PublicClientApplication } from '@azure/msal-browser'
import { MsalProvider } from '@azure/msal-react'
import { msalConfig } from '../../../config/authConfig'
import LoginPage from './Login'

const msalInstance = new PublicClientApplication(msalConfig)

function LoginProvider() {
  return (
    <MsalProvider instance={msalInstance}>
      <LoginPage></LoginPage>
    </MsalProvider>
  )
}

export default memo(LoginProvider)
