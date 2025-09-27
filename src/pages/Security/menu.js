module.exports = {
  path: '/dashboard/optional/security',
  name: 'security',
  authority: ['MODULE', '-28'],
  icon: 'tool',
  routes: [
    {
      path: '/dashboard/optional/security/controls',
      name: 'controls',
      authority: ['DIRECTORY', 'CONTROLES'],
      icon: 'control',
      routes: [
        {
          path: '/dashboard/optional/security/controls/GeoHeatmapSpeed',
          name: 'GeoHeatmapSpeed',
          authority: ['FUNCTIONALITY', '-267'],
          icon: 'environment',
          component: '@/pages/Security/controls/GeoHeatmapSpeed',
        },
      ],
    },
    {
      path: '/dashboard/optional/security/registers',
      name: 'registers',
      authority: ['DIRECTORY', 'CADASTROS'],
      icon: 'database',
      routes: [
        {
          path: '/dashboard/optional/security/registers/Climate',
          name: 'climate',
          authority: ['FUNCTIONALITY', '-226'],
          icon: 'monitor',
          component: '@/pages/Security/registers/Climate',
        },
        {
          path: '/dashboard/optional/security/registers/SecurityArea',
          name: 'securityArea',
          authority: ['FUNCTIONALITY', '-227'],
          icon: 'monitor',
          component: '@/pages/Security/registers/SecurityArea',
        },
        {
          path:
            '/dashboard/optional/security/registers/SecurityAreaEquipmentType',
          name: 'securityAreaEquipmentType',
          authority: ['FUNCTIONALITY', '-228'],
          icon: 'monitor',
          component: '@/pages/Security/registers/SecurityAreaEquipmentType',
        },
      ],
    },
    {
      path: '/dashboard/optional/security/reports',
      name: 'reports',
      // authority: ['DIRECTORY', 'CADASTROS'],
      icon: 'database',
      routes: [
        // {
        //   path: '/dashboard/basic/operation/reports/SpeedAnomaly',
        //   name: 'SpeedAnomaly',
        //   // authority: ['FUNCTIONALITY', '64'],
        //   icon: 'gateway',
        //   component: '@/pages/Operation/reports/speedAnomaly',
        // },
        {
          path: '/dashboard/optional/security/reports/SpeedAnomalys',
          name: 'SpeedAnomalys',
          authority: ['FUNCTIONALITY', '-229'],
          icon: 'gateway',
          component: '@/pages/Security/reports/SpeedAnomalys',
        },
        {
          path: '/dashboard/optional/security/reports/Tachograph',
          name: 'Tachograph',
          authority: ['FUNCTIONALITY', '-230'],
          icon: 'gateway',
          component: '@/pages/Security/reports/Tachograph',
        },
        {
          path: '/dashboard/optional/security/reports/InfractionOverSpeed',
          name: 'InfractionOverSpeed',
          authority: ['FUNCTIONALITY', '-265'],
          icon: 'gateway',
          component: '@/pages/Security/reports/InfractionOverSpeed',
        },
        {
          path: '/dashboard/optional/security/reports/RoadReports',
          name: 'RoadReports',
          authority: ['FUNCTIONALITY', '-337'],
          icon: 'environment',
          component: '@/pages/Security/reports/RoadReports',
        },
      ],
    },
  ],
}
