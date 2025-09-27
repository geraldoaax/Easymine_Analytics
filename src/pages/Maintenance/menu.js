module.exports = {
  path: '/dashboard/optional/maintenance',
  name: 'maintenance',
  authority: ['MODULE', '-27'],
  icon: 'tool',
  routes: [
    {
      path: '/dashboard/optional/maintenance/registers',
      name: 'registers',
      authority: ['DIRECTORY', 'CADASTROS'],
      icon: 'database',
      routes: [
        {
          path: '/dashboard/optional/maintenance/registers/conformity',
          name: 'conformity',
          authority: ['FUNCTIONALITY', '-212'],
          icon: 'monitor',
          component: '@/pages/Maintenance/registers/Conformity',
        },
        {
          path: '/dashboard/optional/maintenance/registers/checklistItems',
          name: 'checklistItems',
          authority: ['FUNCTIONALITY', '-213'],
          icon: 'monitor',
          component: '@/pages/Maintenance/registers/ChecklistItems',
        },
        {
          path: '/dashboard/optional/maintenance/registers/checklistRelease',
          name: 'checklistRelease',
          authority: ['FUNCTIONALITY', '-214'],
          icon: 'monitor',
          component: '@/pages/Maintenance/registers/ChecklistRelease',
        },

        {
          path: '/dashboard/optional/maintenance/registers/maintenanceReason',
          name: 'maintenanceReason',
          authority: ['FUNCTIONALITY', '-215'],
          icon: 'monitor',
          component: '@/pages/Maintenance/registers/MaintenanceReason',
        },
        {
          path: '/dashboard/optional/maintenance/registers/failureClass',
          name: 'failureClass',
          authority: ['FUNCTIONALITY', '-216'],
          icon: 'monitor',
          component: '@/pages/Maintenance/registers/FailureClass',
        },
        {
          path: '/dashboard/optional/maintenance/registers/maintenanceService',
          name: 'maintenanceService',
          authority: ['FUNCTIONALITY', '-217'],
          icon: 'monitor',
          component: '@/pages/Maintenance/registers/MaintenanceService',
        },
        {
          path:
            '/dashboard/optional/maintenance/registers/maintenancePrediction',
          name: 'maintenancePrediction',
          authority: ['FUNCTIONALITY', '-218'],
          icon: 'monitor',
          component: '@/pages/Maintenance/registers/MaintenancePrediction',
        },
        {
          path: '/dashboard/optional/maintenance/registers/MaintenanceItem',
          name: 'maintenanceItem',
          authority: ['FUNCTIONALITY', '-323'],
          icon: 'monitor',
          component: '@/pages/Maintenance/registers/MaintenanceItem',
        },
        {
          path: '/dashboard/optional/maintenance/registers/checklistNonConformity',
          name: 'checklistNonConformity',
          authority: ['FUNCTIONALITY', '-327'],
          icon: 'monitor',
          component: '@/pages/Maintenance/registers/ChecklistNonConformity',
        },
      ],
    },
    {
      path: '/dashboard/optional/maintenance/controls',
      name: 'controls',
      authority: ['DIRECTORY', 'CONTROLES'],
      icon: 'control',
      routes: [
        {
          path:
            '/dashboard/optional/maintenance/controls/maintenance-monitoring',
          name: 'monitoring',
          authority: ['FUNCTIONALITY', '-219'],
          icon: 'monitor',
          component: '@/pages/Maintenance/controls/MaintenanceMonitoring',
        },
        {
          path: '/dashboard/optional/maintenance/controls/checklist-leave',
          name: 'checklistLeave',
          authority: ['FUNCTIONALITY', '-220'],
          icon: 'download',
          component: '@/pages/Maintenance/controls/MaintenanceChecklistLeave',
        },
        {
          path: '/dashboard/optional/maintenance/controls/MaintenanceSchedule',
          name: 'schedule',
          authority: ['FUNCTIONALITY', '-221'],
          icon: 'schedule',
          component: '@/pages/Maintenance/controls/MaintenanceSchedule',
        },
      ],
    },
    {
      path: '/dashboard/optional/maintenance/reports',
      name: 'reports',
      authority: ['DIRECTORY', 'RELATORIOS'],
      icon: 'report',
      routes: [
        {
          path:
            '/dashboard/optional/maintenance/reports/MaintenancePreventiveAlert',
          name: 'preventive_alert',
          authority: ['FUNCTIONALITY', '-222'],

          icon: 'schedule',
          component: '@/pages/Maintenance/report/MaintenancePreventiveAlert',
        },
        {
          path: '/dashboard/optional/maintenance/reports/MaintenanceReport',
          name: 'maintenanceReport',
          authority: ['FUNCTIONALITY', '-223'],
          icon: 'schedule',
          component: '@/pages/Maintenance/report/MaintenanceReport',
        },
        {
          path: '/dashboard/optional/maintenance/reports/MtbfMttrReport',
          name: 'mtbfMttrReport',
          authority: ['FUNCTIONALITY', '-224'],
          icon: 'schedule',
          component: '@/pages/Maintenance/report/RSMaintenanceMTBFMTTR',
        },
        {
          path: '/dashboard/optional/maintenance/reports/MaintenanceDetails',
          name: 'maintenanceDetails',
          authority: ['FUNCTIONALITY', '-225'],
          icon: 'schedule',
          component: '@/pages/Maintenance/report/RSMaintenanceDetails',
        },
        // {
        //   path: '/dashboard/basic/maintenance/reports/mtbfmttr',
        //   name: 'mtbfmttr',
        //   // authority: ['FUNCTIONALITY', '64'],
        //   icon: 'gateway',
        //   component: '@/pages/maintenance/reports/mtbfmttr',
        // },
        {
          path: '/dashboard/optional/maintenance/reports/MaintenanceRelease',
          name: 'maintenanceRelease',
          authority: ['FUNCTIONALITY', '-326'],
          icon: 'schedule',
          component: '@/pages/Maintenance/report/RSMaintenanceRelease',
        },
      ],
    },
  ],
}
