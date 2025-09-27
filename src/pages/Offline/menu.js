module.exports = {
  path: '/dashboard/optional/offline',
  name: 'offline',
  authority: ['MODULE', '-32'],
  icon: 'thunderbolt',
  routes: [
    {
      path: '/dashboard/optional/offline/registers',
      name: 'registers',
      authority: ['DIRECTORY', 'CADASTROS'],
      icon: 'database',
      routes: [
        {
          path: '/dashboard/optional/offline/registers/TripDispatches',
          name: 'tripDispatches',
          authority: ['FUNCTIONALITY', '-306'],
          icon: 'gateway',
          component: '@/pages/Offline/registers/TripDispatches',
        },
      ],
    },

    {
      path: '/dashboard/optional/offline/reports',
      name: 'reports',
      authority: ['DIRECTORY', 'RELATORIOS'],
      icon: 'report',
      routes: [
        {
          path: '/dashboard/optional/offline/reports/TripDispatches',
          name: 'tripDispatches',
          authority: ['FUNCTIONALITY', '-307'],
          icon: 'gateway',
          component: '@/pages/Offline/reports/TripDispatches',
        },
      ],
    },
  ],
}
