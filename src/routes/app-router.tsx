import { createBrowserRouter, Navigate } from 'react-router-dom'

import DashboardLayout from '@/layouts/DashboardLayout'
import AuthLayout from '@/layouts/AuthLayout'
import { GuestOnlyRoute, ProtectedRoute } from '@/routes/route-guards'
import { routes } from '@/routes/route-paths'

import LoginView from '@/views/auth/LoginView'

import ContactsView from '@/views/contacts/ContactsView'

import RecordsView from '@/views/records/RecordsView'
import CreateRecordView from '@/views/records/CreateRecordView'
import RecordDetailView from '@/views/records/RecordDetailView'

import StatusesView from '@/views/statuses/StatusesView'

import AdministrationView from '@/views/administration/AdministrationView'

export const router = createBrowserRouter([
  {
    element: <GuestOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: routes.auth.login,
            element: <LoginView />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <Navigate to={routes.records.root} replace />,
          },
          {
            path: routes.contacts.root,
            element: <ContactsView />,
          },
          {
            path: 'registros',
            children: [
              {
                index: true,
                element: <RecordsView />,
              },
              {
                path: 'nuevo',
                element: <CreateRecordView />,
              },
              {
                path: ':id',
                element: <RecordDetailView />,
              },
            ],
          },
          {
            path: routes.statuses.root,
            element: <StatusesView />,
          },
          {
            path: routes.administration.root,
            element: <AdministrationView />,
          },
        ],
      },
    ],
  },
])
