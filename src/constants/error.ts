type TErrorMessage = {
  [key: string]: {
    name: string;
    code: string;
    field: string;
    description: string;
    descriptionEn: string;
  };
};

type TErrorInterface = {
  [key: string]: {
    name: string;
    code: string;
    field: string;
    description?: string;
    descriptionEn: string;
  };
};
export const ERROR_MESSAGE: TErrorMessage = {
  MSG_VAL_001: {
    name: 'BUSINESS_SYSTMECODE_NOT_FOUND',
    code: 'MSG_VAL_001',
    field: 'businessSystemCode',
    description: '업무 시스템 코드 시스템 상에서 찾을 수 없음',
    descriptionEn: 'Business system code not found',
  },
  MSG_VAL_002: {
    name: 'COMMON_MESSAGE_NOT_MATCH_WITH_BUSINESS_CODE',
    code: 'MSG_VAL_002',
    field: 'commonMessages',
    description: '공통 메시지로 입력한 resourceId로 공통메시지를 찾을 수 없음',
    descriptionEn: 'Common message code not match with business system code',
  },
  MSG_VAL_003: {
    name: 'SELF_PARENT',
    code: 'MSG_VAL_003',
    field: 'parentMessages',
    description: '자기 자신을 상위 메시지로 사용함',
    descriptionEn: 'Message can not be parent message of itself',
  },
  MSG_VAL_004: {
    name: 'PARENT_MESSAGE_NOT_FOUND',
    code: 'MSG_VAL_004',
    field: 'parentMessages',
    description: '상위 메시지로 입력한 resourceId로 메시지를 찾을 수 없음',
    descriptionEn: 'Parent message not found',
  },
  MSG_VAL_005: {
    name: 'FORMAT_NOT_FOUND',
    code: 'MSG_VAL_005',
    field: 'format',
    description:
      'MessageType code에 해당하는 MessageType을 찾을 수 없음 (백엔드에선 common, header, body를 구분하기 위한 type이 이미 존재해서 format으로 명명)',
    descriptionEn: 'Format not found',
  },
  MSG_VAL_006: {
    name: 'MISSING_REQUIRED_EXT_PROPERTY',
    code: 'MSG_VAL_006',
    field: 'properties',
    description: 'MessageType에 해당하는 메시지 확장 속 성중 missingKey에 해당하는 요소가 빠짐.',
    descriptionEn: 'Required extended property for message format is missing',
  },
  MSG_VAL_007: {
    name: 'DUPLICATED_FIELD_PHSYCIAL_NAME',
    code: 'MSG_VAL_007',
    field: 'physicalName', //messageFields.physicalName
    description: '필드에 입력한 physicalName이 중복되었음.',
    descriptionEn: 'Physical name of fields are duplicated',
  },
  MSG_VAL_008: {
    name: 'DUPLICATED_FIELD_LOGICAL_NAME',
    code: 'MSG_VAL_008',
    field: 'logicalName', //messageFields.logicalName
    description: '필드에 입력한 logicalName이 중복되었음.',
    descriptionEn: 'Logical name of fields are duplicated',
  },
  MSG_VAL_009: {
    name: 'MALFORMED_FIELD_LENGTH',
    code: 'MSG_VAL_009',
    field: 'length', //messageFields.length
    description:
      '필드에 입력한 length값이 올바르지 못함.올바른 정수형 값 혹은 선언한 다른 필드의PhysicalName을 담아야함.',
    descriptionEn: 'Length of field must be integer or physical name of integer field',
  },
  MSG_VAL_010: {
    name: 'MALFORMED_FIELD_ARRAY_SIZE',
    code: 'MSG_VAL_010',
    field: 'arraySize', //messageFields.arraySize
    description:
      '필드에 입력한 arraySize값이 올바르지 못함. 올바른 정수형 값 혹은 선언한 다른 필드의 PhysicalName을 담아야함.',
    descriptionEn: 'Array size of field must be integer or physical name of integer field',
  },
  MSG_VAL_011: {
    name: 'INCLUDE_VALUE_WITH_OUT_INCLUDE_TYPE',
    code: 'MSG_VAL_011',
    field: 'include', //messageFields.include
    description: '필드 타입이 include가 아닌데 include 항목에 값이 있을 경우.',
    descriptionEn: 'Include value must be with field type INCLUDE',
  },
  MSG_VAL_012: {
    name: 'MISSING_REQUIRED_FIELD_EXT_PROPERTY',
    code: 'MSG_VAL_012',
    field: 'properties', //messageFields.properties
    description: 'MessageType에 해당하는 메시지 필드 확 장 속성 중 missingKey에 해당하는 요소가빠짐.',
    descriptionEn: 'Required extended property (field) for message format is missing',
  },
  MSG_VAL_013: {
    name: 'PROPERTY_VALUE_IS_NOT_IN_OPTION_VALUES',
    code: 'MSG_VAL_013',
    field: 'properties',
    description:
      'MessageType에 해당하는 메시지 확장 속성 중 key에 맞는 optionList내의 값이 아닌 임의의 value를 입력함.',
    descriptionEn: 'Input value of property is not in option values',
  },
  MSG_VAL_014: {
    name: 'FIELD_PROPERTY_VALUE_IS_NOT_IN_OPTION_VALUES',
    code: 'MSG_VAL_014',
    field: 'properties', //messageFields.properties
    description:
      'MessageType에 해당하는 메시지 필드 확 장 속성 중 key에 맞는 optionList내의 값이 아닌 임의의 value를 입력함',
    descriptionEn: 'Input value of field property is not in option values',
  },
  MSG_VAL_015: {
    name: 'COMMON_MESSAGE_BUSINESS_CODE_MUST_BE_NON_NULL',
    code: 'MSG_VAL_015',
    field: 'businessSystemCode',
    description: '공통 메시지는 업무 시스템 코드를 필수로입력해야함.',
    descriptionEn: 'Business system code of common message must be non-null',
  },
  MSG_VAL_016: {
    name: 'COMMON_MESSAGE_FOR_BUSINESS_CODE_ALREADY_EXISTS',
    code: 'MSG_VAL_016',
    field: 'businessSystemCode',
    description: 'MessageType - 업무시스템코드로 이미 등 록된 공통메시지가 존재',
    descriptionEn: 'Common message for business system code is already exists',
  },
  MSG_VAL_017: {
    name: 'COMMON_MESSAGE_DOES_NOT_HAVE_COMMON_MESSAGE',
    code: 'MSG_VAL_017',
    field: 'commonMessages',
    description: '공통메시지는 공통메시지가 없음.',
    descriptionEn: 'Common messages type does not have common message',
  },
  MSG_VAL_018: {
    name: 'COMMON_MESSAGE_DOES_NOT_HAVE_PARENT_MESSAGE',
    code: 'MSG_VAL_018',
    field: 'parentMessages',
    description: '공통메시지는 상위메시지가 없음.',
    descriptionEn: 'Common messages type does not have parent message',
  },
  MSG_VAL_019: {
    name: 'MISSING_REQUIRED_PROPERTY',
    code: 'MSG_VAL_019',
    field: 'message',
    description: '필수 값은 null을 입력할 수 없음.',
    descriptionEn: 'Required property must not be null',
  },
  MSG_VAL_020: {
    name: 'MISSING_REQUIRED_FIELD_PROPERTY',
    code: 'MSG_VAL_020',
    field: 'messageFields',
    description: '필수 값은 null을 입력할 수 없음.',
    descriptionEn: 'Required field property must not be null',
  },
  MSG_VAL_021: {
    name: 'MISSING_REQUIRED_FIELD_PROPERTY_LENGTH',
    code: 'MSG_VAL_021',
    field: 'length', //messageFields.length
    description: '필드 타입이 include나 group이 아닌경우 length는 필수 값.',
    descriptionEn: 'Field length must not be null when type is not INCLUDE nor GROUP',
  },
  MSG_VAL_022: {
    name: 'INCLUDE_MESSAGE_NOT_FOUND',
    code: 'MSG_VAL_022',
    field: 'include', //messageFields.include
    description: 'include로 입력한 메시지의 messageId로 메시지를 찾을 수 없음. ',
    descriptionEn: 'Include message not found',
  },
  MSG_VAL_023: {
    name: 'INCLUDE_MESSAGE_NOT_REGISTERED',
    code: 'MSG_VAL_023',
    field: 'include', //messageFields.include
    description: 'include로 입력한 메시지가 등록상태가 아님.',
    descriptionEn: 'Include message is not registered',
  },
  MSG_VAL_024: {
    name: 'HEADER_MESSAGE_INTERFACE_TYPE_MUST_NOT_NULL',
    code: 'MSG_VAL_024',
    field: 'interfaceType',
    description: '공통 헤더 메시지는 인터페이스 유형이 필수 값.',
    descriptionEn: 'Header message must have a interfaceType in extended properties',
  },
  MSG_VAL_025: {
    name: 'INTERFACE_TYPE_NOT_FOUND',
    code: 'MSG_VAL_025',
    field: 'interfaceType',
    description: '입력한 인터페이스 유형을 찾을 수 없음',
    descriptionEn: 'Interface type not found',
  },
  MSG_VAL_026: {
    name: 'INTERFACE_TYPE_NEED_EXTERNAL_AGENCY_CODE',
    code: 'MSG_VAL_026',
    field: 'externalAgencyCode',
    description: '입력한 인터페이스 유형은 대외 기관 코드를 필수 값으로 요구함.',
    descriptionEn: 'The interface type need external agency code',
  },
  MSG_VAL_027: {
    name: 'EXTERNAL_AGENCY_CODE_NOT_FOUND',
    code: 'MSG_VAL_027',
    field: 'externalAgencyCode',
    description: '입력한 대외 기관 코드를 찾을 수 없음',
    descriptionEn: 'External agency code not found',
  },
  MSG_VAL_028: {
    name: 'HEADER_MESSAGE_ALREADY_EXISTS',
    code: 'MSG_VAL_028',
    field: 'message',
    description: '입력한 인터페이스 유형, 대외 기관 코드로 등록된 공통 헤더 메시지가 이미 존재함',
    descriptionEn: 'Header message already exists',
  },
  MSG_VAL_029: {
    name: 'PARENT_MESSAGE_NOT_IN_USE',
    code: 'MSG_VAL_029',
    field: 'parentMessages',
    description: '입력한 상위 메시지의 사용 상태가 비활성 화 되어있음',
    descriptionEn: 'Parent message is not in use',
  },
  MSG_VAL_030: {
    name: 'INCLUDE_MESSAGE_NOT_IN_USE',
    code: 'MSG_VAL_030',
    field: 'include', //messageFields.include
    description: '메시지 필드에 입력한 include에 해당하는 메시지의 사용상태가 비활성화 되어있음',
    descriptionEn: 'Include message is not in use',
  },
  MSG_VAL_031: {
    name: 'PARENT_MESSAGE_NOT_REGISTERED',
    code: 'MSG_VAL_031',
    field: 'parentMessages',
    description: '입력한 상위 메시지가 등록 되지 않았음.',
    descriptionEn: 'Parent message is not registered',
  },
  MSG_VAL_032: {
    name: 'MISSING_REQUIRED_FIELD_PROPERTY_INCLUDE',
    code: 'MSG_VAL_032',
    field: 'include', //messageFields.include
    description: '필드 타입이 include인 경우 include 항목이 필수 값',
    descriptionEn: 'Field include must not be null when type is include',
  },
  MSG_VAL_033: {
    name: 'PARENT_MESSAGE_NOT_HAVE_FORMAT',
    code: 'MSG_VAL_033',
    field: 'parentMessages.format',
    description: '입력한 상위 메시지은 MessageType으로 정의되지 않음.',
    descriptionEn: 'Parent message does not have such format',
  },
  MSG_VAL_034: {
    name: 'FORMATS_NOT_NULL_WITH_COMMON_MESSAGES',
    code: 'MSG_VAL_034',
    field: 'formats',
    description: '공통 메시지를 갖는 메시지는 MessageType이 필수 값',
    descriptionEn: 'Messages that have some common messages must have formats',
  },
  MSG_VAL_035: {
    name: 'BUSINESS_SYSTEM_CODE_NOT_NULL_WITH_COMMON_MESSAGES',
    code: 'MSG_VAL_035',
    field: 'businessSystemCode',
    description: '공통 메시지를 갖는 메시지는 BusinessSystemCode(업무시스템)이 필수 값',
    descriptionEn: 'Messages that have some common messages must have businessSystemCode',
  },

  MSG_VAL_036: {
    name: 'FORMATS_NOT_NULL_WITH_PARENT_MESSAGES',
    code: 'MSG_VAL_036',
    field: 'formats',
    description: '상위 메시지를 갖는 메시지는 MessageType이 필수 값 ',
    descriptionEn: 'Messages that have some parent messages must have formats',
  },
};

const ERROR_INTERFACE: TErrorInterface = {
  INF_VAL_001: {
    name: 'INTERFACE_CNANNEL_CODE_NOT_FOUND',
    code: 'INF_VAL_001',
    field: 'channelCode',
    descriptionEn: 'Channel code does not exist in common code ',
    description: '‘채널 코드’ 공통 코드에서 입력한 채널 코드를 확인 할 수 없음',
  },

  INF_VAL_002: {
    name: 'INTERFACE_INTERFACE_TYPE_NOT_FOUND',
    code: 'INF_VAL_002',
    field: 'interfaceType',
    description: 'Interface type does not exist in common code ',
    descriptionEn: '‘인터페이 스 유형’ 공통코드에서 입력 한 인터페이스 유형을 확인할 수 없음',
  },
  INF_VAL_003: {
    name: 'INTERFACE_HANDLING_TYPE_NOT_FOUND',
    code: 'INF_VAL_003',
    field: 'handlingType',
    description: 'Interface handling type does not exist in common code',
    descriptionEn: '‘인터페이스 처리 구분’ 공 통코드에서 입력한 처리구 분을 확인할 수 없음',
  },
  INF_VAL_004: {
    name: 'INTERFACE_RESPONSE_TYPE_NOT_FOUND',
    code: 'INF_VAL_004',
    field: 'responseType',
    description: 'Interface response type does not exist in common code ',
    descriptionEn: '‘인터페이스 처리 방식’ 공통코드에서 입력한 처리방식을 확인할 수 없음',
  },
  INF_VAL_005: {
    name: 'INTERFACE_CHANNEL_CODE_EMPTY',
    code: 'INF_VAL_005',
    field: 'channelCode',
    descriptionEn: 'channelCode can not be empty',
  },
  INF_VAL_006: {
    name: 'INTERFACE_SERIAL_NUMBER_EMPTY',
    code: 'INF_VAL_006',
    field: 'serialNumber',
    descriptionEn: 'serialNumber can not be empty',
  },
  INF_VAL_007: {
    name: 'INTERFACE_INTERFACE_TYPE_EMPTY',
    code: 'INF_VAL_007',
    field: 'interfaceType',
    descriptionEn: 'interfaceType can not be empty',
  },
  INF_VAL_008: {
    name: 'INTERFACE_HANDLING_TYPE_EMPTY',
    code: 'INF_VAL_008',
    field: 'handlingType',
    descriptionEn: 'handlingType can not be empty',
  },
  INF_VAL_009: {
    name: 'INTERFACE_RESPONSE_TYPE_EMPTY',
    code: 'INF_VAL_009',
    field: 'responseType',
    descriptionEn: 'Mandatory extension property value does not exist in interface property list',
  },
  INF_VAL_010: {
    name: 'INTERFACE_MANDATORY_EXTENSION_PROPERTY_EMPTY',
    code: 'INF_VAL_010',
    field: 'propertyList',
    descriptionEn: 'Mandatory extension property value does not exist in interface property list',
  },
  INF_VAL_011: {
    name: 'INTERFACE_SOURCE_SYSTEM_MANDATORY_EXTENSION_PROPERTY_EMPTY',
    code: 'INF_VAL_011',
    field: 'sourceSystem.propertyList',
    descriptionEn: 'Mandatory extension property value does not exist in source system property',
  },

  INF_VAL_012: {
    name: 'INTERFACE_TARGET_SYSTEM_MANDATORY_EXTENSION_PROPERTY_EMPTY',
    code: 'INF_VAL_012',
    field: 'targetSystem.propertyList',
    descriptionEn: 'Mandatory extension property value does not exist in target system property',
  },
  INF_VAL_013: {
    name: 'INTERFACE_SOURCE_REQUEST_MESSAGE_EMPTY',
    code: 'INF_VAL_013',
    field: 'sourceSystem.requestMessage',
    descriptionEn: 'Request mapping exists, but the source system request message is empty',
  },
  INF_VAL_014: {
    name: 'INTERFACE_SOURCE_RESPONSE_MESSAGE_EMPTY',
    code: 'INF_VAL_014',
    field: 'sourceSystem.responseMessage',
    descriptionEn: 'Response mapping exists, but the target system response message is empty',
  },

  INF_VAL_015: {
    name: 'INTERFACE_TARGET_REQUEST_MESSAGE_EMPTY',
    code: 'INF_VAL_015',
    field: 'targetSystem.requestMessage',
    descriptionEn: 'Request mapping exists, but the target system request message is empty',
  },
  INF_VAL_016: {
    name: 'INTERFACE_TARGET_RESPONSE_MESSAGE_EMPTY',
    code: 'INF_VAL_016',
    field: 'targetSystem.responseMessage',
    descriptionEn: 'Response mapping exists, but the target system response message is empty',
  },
  INF_VAL_017: {
    name: 'INTERFACE_REQUEST_MAPPING_EMPTY',
    code: 'INF_VAL_017',
    field: 'requestMapping',
    descriptionEn: 'Request messages of source/target system exist, but the request mapping is empty',
  },
  INF_VAL_018: {
    name: 'INTERFACE_RESPONSE_MAPPING_EMPTY',
    code: 'INF_VAL_018',
    field: 'responseMapping',
    descriptionEn: 'Response messages of source/target system exist, but the response mapping is empty',
  },
  INF_VAL_019: {
    name: 'INTERFACE_SOURCE_SYSTEM_CODE_EMPTY',
    code: 'INF_VAL_019',
    field: 'sourceSystem.code',
    descriptionEn: 'Source system code is empty',
  },
  INF_VAL_020: {
    name: 'INTERFACE_TARGET_SYSTEM_CODE_EMPTY',
    code: 'INF_VAL_020',
    field: 'targetSystem.code',
    descriptionEn: 'Target system code is empty',
  },
  INF_VAL_021: {
    name: 'INTERFACE_SOURCE_SYSTEM_NOT_FOUND',
    code: 'INF_VAL_021',
    field: 'sourceSystem.code',
    descriptionEn: 'Source system code is not found in business system code',
  },
  INF_VAL_022: {
    name: 'INTERFACE_TARGET_SYSTEM_NOT_FOUND',
    code: 'INF_VAL_022',
    field: 'targetSystem.code',
    descriptionEn: 'Target system code is not found in business system code',
  },
  INF_VAL_023: {
    name: 'INTERFACE_REQUEST_MAPPING_FROM_FIELD_SEQUENCE_OUT_OF_BOUND',
    code: 'INF_VAL_023',
    field: 'requestMapping.linkList.fromFieldSequence',
    descriptionEn: "'from' field sequence number is out of bound (number of message fields)",
  },
  INF_VAL_024: {
    name: 'INTERFACE_REQUEST_MAPPING_TO_FIELD_SEQUENCE_OUT_OF_BOUND',
    code: 'INF_VAL_024',
    field: 'requestMapping.linkList.toFieldSequence',
    descriptionEn: "'to' field sequence number is out of bound (number of message fields)",
  },
  INF_VAL_025: {
    name: 'INTERFACE_RESPONSE_MAPPING_FROM_FIELD_SEQUENCE_OUT_OF_BOUND',
    code: 'INF_VAL_025',
    field: 'responseMapping.linkList.fromFieldSequence',
    descriptionEn: "'from' field sequence number is out of bound (number of message fields)",
  },
  INF_VAL_026: {
    name: 'INTERFACE_RESPONSE_MAPPING_TO_FIELD_SEQUENCE_OUT_OF_BOUND',
    code: 'INF_VAL_026',
    field: 'responseMapping.linkList.toFieldSequence',
    descriptionEn: "'to' field sequence number is out of bound (number of message fields)",
  },
};

export const duplicatedMessageFieldsPropValue = ['MSG_VAL_007', 'MSG_VAL_008'];

export const messageErrorCode = [
  'MSG_VAL_007',
  'MSG_VAL_008',
  'MSG_VAL_009',
  'MSG_VAL_010',
  'MSG_VAL_011',
  'MSG_VAL_012',
  'MSG_VAL_014',
  'MSG_VAL_021',
  'MSG_VAL_022',
  'MSG_VAL_023',
  'MSG_VAL_028',
  'MSG_VAL_030',
  'MSG_VAL_032',
];
