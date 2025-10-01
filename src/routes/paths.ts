export const paths = {
  index: '/',
  login: '/login',
  pageNotFound: '/404',
  dashboard: {
    index: '/dashboard',
  },
  integratedInquiry: {
    index: '/integrated-inquiry',
    interfaceDetail: '/integrated-inquiry/interface/:id',
    interfaceEdit: '/integrated-inquiry/interface/:id/edit',
    messageDetail: '/integrated-inquiry/message/:id',
    messageEdit: '/integrated-inquiry/message/:id/edit',
  },
  commonMessage: {
    index: '/common-message',
    detail: '/common-message/:id',
    create: '/common-message/create',
    edit: '/common-message/:id/edit',
  },
  meta: {
    index: '/meta/standard',
    detail: '/meta/standard/:id',
  },
  message: {
    index: '/message',
    create: '/message/create',
  },
  interface: {
    index: '/interface',
    create: '/interface/create',
  },
  template: {
    index: '/template',
    detail: '/template/:id',
  },
  basicInformation: {
    index: '/basic-information',
    commonHeaderMessage: {
      index: '/basic-information/common-header-message',
      create: '/basic-information/common-header-message/create',
      detail: '/basic-information/common-header-message/:id',
      edit: '/basic-information/common-header-message/:id/edit',
    },
    systemCode: {
      index: '/basic-information/system-code',
    },
    commonCode: {
      index: '/basic-information/common-code',
      create: '/basic-information/common-code/create',
      detail: '/basic-information/common-code/:id',
      edit: '/basic-information/common-code/:id/edit',
    },
  },
  user: {
    index: '/user',
    create: '/user/create',
    detail: '/user/:id',
    edit: '/user/:id/edit',
    loginHistory: '/user-login-history',
  },
  system: {
    index: '/system',
    messageTypeExtendedInformation: {
      index: '/system/message-type-extended-information',
      create: '/system/message-type-extended-information/create',
      detail: '/system/message-type-extended-information/:id',
      edit: '/system/message-type-extended-information/:id/edit',
    },
    extendedInformation: {
      index: '/system/extended-information',
      create: '/system/extended-information/create',
      detail: '/system/extended-information/:id',
      edit: '/system/extended-information/:id/edit',
    },
    businessSystemSetting: '/system/business-system-setting',
    interfaceId: '/system/interface-id-setup',
    deploySystem: {
      index: '/system/deploy',
      list: '/system/deploy/list',
      create: '/system/deploy/create',
      detail: '/system/deploy/:id',
      edit: '/system/deploy/:id/edit',
    },
  },
};
