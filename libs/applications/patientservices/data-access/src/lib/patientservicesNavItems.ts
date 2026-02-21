import { NavItem } from '@errormanagement/shared/domain';

export const patientservicesNavItems: NavItem[] = [
  {
    label: 'Medical Services',
    icon: 'bi-bar-chart',
    route: '/applications/medicalservices',
    permission: 'view_medicalservices',
    children: [
      {
        label: 'Sick Leave',
        icon: 'bi-speedometer2',
        route: '/applications/patientservices/medicalservices/sickleave',
        permission: 'view_medicalservices_sickleave',
      },
      {
        label: 'Medical Report',
        icon: 'bi-speedometer2',
        route: '/applications/patientservices/medicalservices/medicalreport',
        permission: 'view_medicalservices_medicalreport',
      },
      {
        label: 'Vaccines',
        icon: 'bi-speedometer2',
        route: '/applications/patientservices/medicalservices/vaccines',
        permission: 'view_medicalservices_vaccines',
      },

      {
        label: 'Lab Results',
        icon: 'bi-speedometer2',
        route: '/applications/patientservices/medicalservices/labresults',
        permission: 'view_medicalservices_labresults',
      },
    ],
  },
  {
    label: 'Personal Information',
    icon: 'bi-bar-chart',
    route: '/applications/personalinformation',
    children: [
      {
        label: 'Personal Information',
        //    icon: 'bi-speedometer2',
        route: '/applications/personalinformation',
        permission: 'view_personalinformation_dashboard',
      },
      {
        label: 'Health Card',
        //     icon: 'bi-speedometer2',
        route: '/applications/personalinformation/healthcard',
        permission: 'view_personalinformation_healthcard',
      },
    ],
  },
  {
    label: 'Certificates',
    icon: 'bi-bar-chart',
    route: '/applications/Certificates',
    permission: 'view_Certificates',
    children: [
      {
        label: 'Letters',
        //    icon: 'bi-speedometer2',
        route: '/applications/Certificates/letters',
        permission: 'view_Certificates_Letters',
      },
      {
        label: 'Medical Fitness',
        //   icon: 'bi-speedometer2',
        route: '/applications/Certificates/MedicalFitness',
        permission: 'update_Certificates_MedicalFitness',
      },
      {
        label: 'Premarital Certificate',
        //   icon: 'bi-speedometer2',
        route: '/applications/Certificates/premaritalcertificate',
        permission: 'update_Certificates_PremaritalCertificate',
      },
    ],
  },
  {
    label: 'Other Services',
    icon: 'bi-bar-chart',
    route: '/applications/otherservices',
    permission: 'view_OtherServices',
    children: [
      {
        label: 'Blood Donation (Dammi)',
        //   icon: 'bi-speedometer2',
        route: '/applications/otherservices/blooddonation',
        permission: 'view_otherservices_BloodDonation',
      },
      {
        label: "A'awen Service",
        //   icon: 'bi-speedometer2',
        route: '/applications/otherservices/awenservice',
        permission: 'view_otherservices_awenservice',
      },
    ],
  },
  {
    label: 'Payment',
    icon: 'bi-bar-chart',
    route: '/applications/payment',
    permission: 'view_Payment',
    children: [
      {
        label: 'Update Payment Status',
        //    icon: 'bi-speedometer2',
        route: '/applications/payment/updatepaymentstatu',
        permission: 'view_payment_updatepaymentstatu',
      },
      {
        label: 'Reassign Payment',
        //     icon: 'bi-speedometer2',
        route: '/applications/payment/reassignpayment',
        permission: 'update_payment_dashboard',
      },
    ],
  },
  {
    label: 'Data Fix',
    icon: 'bi-bar-chart',
    route: '/applications/datafix',
    permission: 'view_datafix_reports',
    children: [
      {
        label: 'Update Personal Information',
        icon: 'bi-speedometer2',
        route: '/applications/datafix/updatepersonalinformation',
        permission: 'view_datafix_UpdatePersonalInformationd',
      },
      {
        label: 'Update Health Card',
        icon: 'bi-speedometer2',
        route: '/applications/datafix/updatehealthcard',
        permission: 'update_datafix_UpdateHealthCard',
      },
      {
        label: 'Update Sick Leave Status',
        icon: 'bi-speedometer2',
        route: '/applications/datafix/updatesickleavestatus',
        permission: 'update_datafix_UpdateSickLeaveStatus',
      },
      {
        label: 'Update Medical Report Status',
        icon: 'bi-speedometer2',
        route: '/applications/datafix/updatemedicalreportstatus',
        permission: 'update_datafix_UpdateMedicalReportStatus',
      },
    ],
  },
  {
    label: 'Appointments',
    icon: 'bi-bar-chart',
    route: '/applications/Appointments',
    permission: 'view_Appointments',
    children: [
      {
        label: 'Telemedicine',
        icon: 'bi-speedometer2',
        route: '/applications/Appointments/create',
        permission: 'view_Appointments_dashboard',
      },
      {
        label: 'Doctor For Every Citizen (DFEC)',
        icon: 'bi-speedometer2',
        route: '/applications/Appointments/update',
        permission: 'update_Appointments_dashboard',
      },
    ],
  },
];
