// const OPERATION_MODULE = require('../src/pages/Operation/route.json');
// const MAINTENANCE_MODULE = require('../src/pages/Maintenance/route.json');

import MAINTENANCE_MODULE from '../src/pages/Maintenance/menu.js'
import OPERATION_MODULE from '../src/pages/Operation/menu.js'
import PLANNING_MODULE from '../src/pages/Planning/menu.js'
import PRODUCTION_MODULE from '../src/pages/Production/menu.js'
import SECURITY_MODULE from '../src/pages/Security/menu.js'
import FUEL_MODULE from '../src/pages/Fuel/menu.js'
import FREIGHT_TERMINAL_MODULE from '../src/pages/FreightTerminal/menu.js'
import OFFLINE_MODULE from '../src/pages/Offline/menu.js'

export default [
  {
    path: '/',
    redirect: '/user',
  },
  {
    path: '/user',
    component: '../layouts/UserLayout',
    wrappers: ['@/wrappers/Guest'],
    routes: [
      {
        path: '/user',
        redirect: '/user/login',
      },
      {
        path: '/user/login',
        name: 'login',
        component: './User/LoginProvider',
      },
      {
        path: '/user/register',
        name: 'register',
        component: './User/Register',
      },
      {
        path: '/user/register-result',
        name: 'register.result',
        component: './User/RegisterResult',
      },
      {
        component: '404',
      },
      {
        component: './500',
      },
    ],
  },
  {
    path: '/dashboard',
    component: '../layouts/DashboardLayout',
    wrappers: ['@/wrappers/Auth', '@/wrappers/Socket'],
    routes: [
      {
        path: '/dashboard',
        redirect: '/dashboard/basic',
      },
      {
        path: '/dashboard/basic',
        name: 'Basic',
        icon: 'project',
        routes: [
          OPERATION_MODULE,
          PLANNING_MODULE,
          PRODUCTION_MODULE,
          FREIGHT_TERMINAL_MODULE,
        ],
      },
      {
        path: '/dashboard/optional',
        name: 'Optional',
        icon: 'rocket',
        routes: [
          FUEL_MODULE,
          MAINTENANCE_MODULE,
          SECURITY_MODULE,
          OFFLINE_MODULE,
        ],
      },
    ],
  },
  /* {
    component: './404',
  },
  {
    component: './500',
  }, */
]

