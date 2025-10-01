/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** update user request dto */
export interface UpdateUserRequestDto {
  /** [사용자명]: name */
  name: string;
  /**
   * [이메일]: email address
   * @format email
   */
  email: string;
  /**
   * [사용자 유형]: user type
   * @default "NORMAL"
   */
  role: UpdateUserRequestRoleEnum;
  /** [휴대폰 번호]: phone number */
  phoneNumber?: string;
  /** @default "[연락처]: contact number" */
  contactNumber?: string;
  /** [회사명]: company name */
  companyName?: string;
  /** [부서명]: part name */
  partName?: string;
  /** [직책명]: position name */
  positionName?: string;
  /**
   * [사용여부]: currently in use or not
   * @default true
   */
  inUse: boolean;
  /**
   * [잠금여부]: currently locked or not
   * @default false
   */
  isLocked: boolean;
}

export interface ErrorResponseDto {
  /** error message */
  message?: string;
  /** error code */
  errorCode?: string;
  args?: object[];
}

/** user detail information */
export interface UserDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** [사용자 ID]: user id */
  id: string;
  /** [사용자명]: name */
  name: string;
  /**
   * [이메일]: email address
   * @format email
   */
  email: string;
  /** [사용자 유형]: user type */
  role: UserRoleEnum;
  /** [휴대폰 번호]: phone number */
  phoneNumber: string;
  /** @default "[연락처]: contact number" */
  contactNumber?: string;
  /** [회사명]: company name */
  companyName?: string;
  /** [부서명]: part name */
  partName?: string;
  /** [직책]: position name */
  positionName?: string;
  /** [사용여부]: currently in use or not */
  inUse: boolean;
  /** [잠금여부]: currently locked or not */
  isLocked: boolean;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
  /**
   * last password changed date
   * @format date-time
   */
  lastPasswordChangedDate?: string;
}

/** updater */
export interface UserSimpleDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  id?: string;
  name?: string;
}

/**
 * message extension property dto
 * @format json
 */
export interface MessageExtendedPropertyDto {
  /**
   * sequence: row number. Only required when type is 'INTERFACE' or 'SYSTEM'
   * @format int32
   */
  sequence?: number;
  /** key */
  key: string;
  /** value */
  value: string;
  /** label */
  label: string;
  /** format */
  format: string;
  /** value label */
  valueLabel?: string;
}

/** common message update request dto */
export interface UpdateMessageCommonMessageRequestDto {
  /**
   * common message resource id
   * @format int64
   */
  resourceId: number;
  /**
   * common message order
   * @format int32
   */
  sequence: number;
  /** common message format */
  format: string;
}

/** message field update request */
export interface UpdateMessageFieldRequestDto {
  /**
   * layer level. Lv
   * @format int32
   */
  level: number;
  /**
   * field sequence. No
   * @format int32
   */
  sequence: number;
  /** physical name. 물리명 */
  physicalName: string;
  /** logical name. 논리명 */
  logicalName: string;
  /** decimal size. 소수 */
  decimalSize?: string;
  /** array size. 반복횟수 */
  arraySize?: string;
  /** description */
  comments?: string;
  /**
   * whether or not to mask field. 마스킹
   * @default false
   */
  mask?: boolean;
  /** default value. 기본값 */
  defaultValue?: string;
  /**
   * whether or not to ecrypted field. 필드암호화
   * @default false
   */
  encryption?: boolean;
  /**
   * include message resource id
   * @format int64
   */
  include?: number;
  /**
   * extension property
   * @format json
   */
  properties?: MessageExtendedPropertyDto[];
  /**
   * user custom additional properties. json string. 확장속성
   * @format json
   */
  additionalProperties?: string;
  /** field data type. 타입 */
  fieldType: UpdateMessageFieldRequestFieldTypeEnum;
  /** length. 길이 */
  length?: string;
}

/** parent message update request dto */
export interface UpdateMessageParentMessageRequestDto {
  /**
   * parent message id
   * @format int64
   */
  resourceId: number;
  /** parent message format */
  format: string;
}

/** message update request dto */
export interface UpdateMessageRequestDto {
  /** message name. (공통헤더|공통) 메시지명 */
  name: string;
  /** description. 설명 */
  comments?: string;
  /** message format: among the common code items, one of the values in the list of 'message type' items must be selected. 메시지 타입 */
  formats?: string[];
  /**
   * extension property
   * @format json
   */
  properties?: MessageExtendedPropertyDto[];
  /** business system code. 업무 시스템 코드 */
  businessSystemCode?: string;
  /** for header message, type of interface. 유형 */
  interfaceType?: string;
  /** for header message which must have external agency code. 대외기관코드(대외기관명). */
  externalAgencyCode?: string;
  /**
   * currently in use or not. 사용 여부
   * @default true
   */
  inUse?: boolean;
  /** parent message resource id and format object list. 상위메시지 */
  parentMessages?: UpdateMessageParentMessageRequestDto[];
  /** commonMessageList. 공통메시지 */
  commonMessages?: UpdateMessageCommonMessageRequestDto[];
  /** message field list. 메시지 상세 정보 */
  messageFields?: UpdateMessageFieldRequestDto[];
}

/** common message id and order */
export interface CommonMessageRelationDetailDto {
  /**
   * common message resource id
   * @format int64
   */
  resourceId?: number;
  /** message id */
  messageId?: string;
  /** message name */
  name?: string;
  /**
   * common message order
   * @format int32
   */
  sequence?: number;
  /** common message format */
  format?: string;
  /** message field list */
  messageFields?: MessageFieldDto[];
}

/** include message's id and name */
export interface IncludeMessageDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  messageId?: string;
  name?: string;
}

/** message detail information */
export interface MessageDetailDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** message id */
  messageId: string;
  /** message name */
  name: string;
  /** description */
  comments?: string;
  /**
   * message type
   * @example "BODY"
   */
  type?: MessageDetailTypeEnum;
  /**
   * message format: among the common code items, one of the values in the list of 'message type' items must be selected
   * @example "JSON"
   */
  formats?: string[];
  /**
   * extension property
   * @format json
   */
  properties?: MessageExtendedPropertyDto[];
  /** is created by interface: true, if the message was created during interface creation process */
  isCreatedByInterface?: boolean;
  /** for header message, type of interface */
  interfaceType?: string;
  /** for header message which must have external agency code */
  externalAgencyCode?: string;
  /** business system code */
  businessSystemCode?: string;
  /**
   * version
   * @format int32
   */
  version?: number;
  /** state */
  state?: MessageDetailStateEnum;
  /** currently in use or not */
  inUse?: boolean;
  /** format names */
  formatNames?: string[];
  /** business system code name */
  businessSystemCodeName?: string;
  /** business system code full name */
  businessSystemCodeFullName?: string;
  /** business system code full code */
  businessSystemCodeFullCode?: string;
  /** interface type name */
  interfaceTypeName?: string;
  /** external agency code name */
  externalAgencyCodeName?: string;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
  /** message field list */
  messageFields?: MessageFieldDto[];
  /** common message id and order list */
  commonMessages?: CommonMessageRelationDetailDto[];
  /** parent message brief information */
  parentMessages?: ParentMessageRelationDetailDto[];
}

/** message field information */
export interface MessageFieldDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * layer level
   * @format int32
   */
  level: number;
  /**
   * field sequence
   * @format int32
   */
  sequence: number;
  /** physical name */
  physicalName: string;
  /** logical name */
  logicalName: string;
  /** field data type */
  fieldType: MessageFieldFieldTypeEnum;
  /** length */
  length?: string;
  /** decimal size */
  decimalSize?: string;
  /** array size */
  arraySize?: string;
  /** description */
  comments?: string;
  /** whether or not to mask field */
  mask?: boolean;
  /** default value */
  defaultValue?: string;
  /** whether or not to encrypted field */
  encryption?: boolean;
  /** include message's id and name */
  include?: IncludeMessageDto;
  /**
   * extension property
   * @format json
   */
  properties?: MessageExtendedPropertyDto[];
  /**
   * user custom additional properties. json string. 확장속성
   * @format json
   */
  additionalProperties?: string;
}

/** parent message id and order */
export interface ParentMessageRelationDetailDto {
  /**
   * parent message resourceId
   * @format int64
   */
  resourceId?: number;
  /** message id */
  messageId?: string;
  /** message name */
  name?: string;
  /** parent message format */
  format?: string;
  /** message field list */
  messageFields?: MessageFieldDto[];
}

/** message detail with validation result. response for update and registration */
export interface RegisteredMessageDetailDto {
  /** message detail information */
  message?: MessageDetailDto;
  validationResult?: ValidationResponseDto;
}

export interface ValidationResponseDto {
  errors?: ValidationResultDto[];
  warnings?: ValidationResultDto[];
}

export interface ValidationResultDto {
  args?: object[];
  fieldName?: string;
  code?: string;
  /** @format int32 */
  rowIndex?: number;
  message?: string;
  type?: ValidationResultTypeEnum;
}

/** message type property create dto */
export interface CreateMessageTypeFieldRequestDto {
  /** property type */
  type: CreateMessageTypeFieldRequestTypeEnum;
  /**
   * sequence
   * @format int32
   */
  sequence: number;
  /** message-type extension-property field code id */
  code: string;
  /** message-type extension-property field name */
  name: string;
  /**
   * true, if the field is referencing common code
   * @default false
   */
  referencingCommonCode: boolean;
  /** message-type extension-property field description */
  comments?: string;
  /** message-type extension-property field input type */
  inputType: CreateMessageTypeFieldRequestInputTypeEnum;
  /** message-type extension-property field default value */
  defaultValue?: string;
  /**
   * whether message-type  extension-property field is mandatory or not
   * @default false
   */
  mandatory?: boolean;
  /** message-type extension-property field option list */
  optionList?: FieldOptionDto[];
}

/** message-type extension-property field option list */
export interface FieldOptionDto {
  /** display name of extension property option */
  label: string;
  /** value of extension property option */
  value: string;
}

/** message type update request dto */
export interface UpdateMessageTypeRequestDto {
  /**
   * currently in use or not
   * @default true
   */
  inUse?: boolean;
  /** description */
  comments?: string;
  /**
   * priority
   * @format int32
   */
  priority?: number;
  /** message type field list */
  fields?: CreateMessageTypeFieldRequestDto[];
}

/** message type details information */
export interface MessageTypeDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** [메시지 타입:code]: message type code */
  messageType?: string;
  /** [메시지 타입:name]: message type code name */
  messageTypeName?: string;
  /**
   * [사용여부]: currently in use or not
   * @default true
   */
  inUse?: boolean;
  /** [설명]: description */
  comments?: string;
  /**
   * [정렬순서]: priority
   * @format int32
   */
  priority?: number;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
  /** message type field list */
  fields?: MessageTypeFieldDto[];
}

/** message type property information */
export interface MessageTypeFieldDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [No]: field sequence number
   * @format int32
   */
  sequence?: number;
  /** property type */
  type?: MessageTypeFieldTypeEnum;
  /** message-type extension-property field code id */
  code?: string;
  /** message-type extension-property field name */
  name?: string;
  /** message-type extension-property field description */
  comments?: string;
  /** message-type extension-property field input type */
  inputType?: MessageTypeFieldInputTypeEnum;
  /** message-type extension-property field default value */
  defaultValue?: string;
  /** whether message-type  extension-property field is mandatory or not */
  mandatory?: boolean;
  /** message-type extension-property field option list */
  optionList?: FieldOptionDto[];
  referencingCommonCode?: boolean;
}

/** mapping link information */
export interface LinkDto {
  /** From field physical name. For example 'a'. If field with physicalName 'b' is a field of a group or Include message 'a', then 'a.b' */
  fromFieldPhysicalName?: string;
  /** To field physical name. */
  toFieldPhysicalName?: string;
}

/** extension property */
export interface PropertyDto {
  /**
   * sequence: row number. Only required when type is 'INTERFACE' or 'SYSTEM'
   * @format int32
   */
  sequence?: number;
  /** label: 인터페이스 혹은 소스/타겟 시스템에서 확장 정보를 직접 추가했고 key 값을 직접입력하여 label이 존재하지 않는 경우 key와 같은 값을 세팅 */
  label: string;
  /** key */
  key: string;
  /** value */
  value: string;
  /** value label */
  valueLabel?: string;
  /** property type. [EXTENSION_PROPERTY]: When a property comes from extension property. [INTERFACE]: When a property is added at interface save/edit page. [SYSTEM]: When a property is added at interface save/edit page in source/target system component. */
  type: PropertyTypeEnum;
}

/** interface request/response mapping information */
export interface SaveMappingRequestDto {
  /** mapping rule type */
  mappingRuleType?: SaveMappingRequestMappingRuleTypeEnum;
  /** link information list */
  linkList?: LinkDto[];
}

/** common message save request dto */
export interface SaveMessageCommonMessageRequestDto {
  /**
   * common message resourceId
   * @format int64
   */
  resourceId: number;
  /**
   * common message order
   * @format int32
   */
  sequence: number;
  /** common message format */
  format: string;
}

/** message field save request */
export interface SaveMessageFieldRequestDto {
  /**
   * layer level. Lv
   * @format int32
   */
  level: number;
  /**
   * field sequence. No
   * @format int32
   */
  sequence: number;
  /** physical name. 물리명 */
  physicalName: string;
  /** logical name. 논리명 */
  logicalName: string;
  /** decimal size. 소수 */
  decimalSize?: string;
  /** array size. 반복횟수 */
  arraySize?: string;
  /** description */
  comments?: string;
  /**
   * whether or not to mask field. 마스킹
   * @default false
   */
  mask?: boolean;
  /** default value. 기본값 */
  defaultValue?: string;
  /**
   * whether or not to ecrypted field. 필드암호화
   * @default false
   */
  encryption?: boolean;
  /**
   * include message resource id
   * @format int64
   */
  include?: number;
  /**
   * extension property
   * @format json
   */
  properties?: MessageExtendedPropertyDto[];
  /**
   * user custom additional properties. json string. 확장속성
   * @format json
   */
  additionalProperties?: string;
  /** field data type. 타입 */
  fieldType: SaveMessageFieldRequestFieldTypeEnum;
  /** length. 길이 */
  length?: string;
}

/** parent message save request dto */
export interface SaveMessageParentMessageRequestDto {
  /**
   * common message id
   * @format int64
   */
  resourceId: number;
  /** common message format */
  format: string;
}

/** message save request dto */
export interface SaveMessageRequestDto {
  /**
   * resource id, for update SAVED state Message
   * @format int64
   */
  resourceId?: number;
  /** message id. (공통헤더|공통) 메시지 ID */
  messageId: string;
  /** message name. (공통헤더|공통) 메시지명 */
  name?: string;
  /** description. 설명 */
  comments?: string;
  /** message type (common, header, body) */
  type: SaveMessageRequestTypeEnum;
  /** message format: among the common code items, one of the values in the list of 'message type' items must be selected. 메시지 타입 */
  formats?: string[];
  /**
   * extension property
   * @format json
   */
  properties?: MessageExtendedPropertyDto[];
  /**
   * is created by interface: true, if the message was created during interface creation process
   * @default false
   */
  isCreatedByInterface?: boolean;
  /** for header message, type of interface. 유형 */
  interfaceType?: string;
  /** for header message which must have external agency code. 대외기관코드(대외기관명). */
  externalAgencyCode?: string;
  /** business system code. 업무 시스템 코드 */
  businessSystemCode?: string;
  /**
   * currently in use or not. 사용 여부
   * @default true
   */
  inUse?: boolean;
  /** parent message resource id and format object list. 상위메시지 */
  parentMessages?: SaveMessageParentMessageRequestDto[];
  /** commonMessageList. 공통메시지 */
  commonMessages?: SaveMessageCommonMessageRequestDto[];
  /** message field list. 메시지 상세 정보 */
  messageFields?: SaveMessageFieldRequestDto[];
}

/** interface source/target system information */
export interface SaveSystemRequestDto {
  /** business system code */
  systemCode?: string;
  /** extension property list */
  propertyList?: PropertyDto[];
  /** message save request dto */
  requestMessage?: SaveMessageRequestDto;
  /** message save request dto */
  responseMessage?: SaveMessageRequestDto;
}

/** interface definition update request(only for 'REGISTERED' interface') */
export interface UpdateInterfaceDefinitionRequestDto {
  /** interface id: auto generated interface id */
  interfaceId: string;
  /** channel code: the value comes from common code name "CHANNEL_CODE" */
  channelCode: string;
  /** serial number */
  serialNumber: string;
  /** description */
  comments?: string;
  /** interface type: the value comes from common code name "INTERFACE_TYPE" */
  interfaceType: string;
  /** interface handling type: the value comes from common code name "INTERFACE_HANDLING_TYPE" */
  handlingType: string;
  /** interface response type: the value comes from common code name "INTERFACE_RESPONSE_TYPE" */
  responseType: string;
  /** extension property list */
  propertyList?: PropertyDto[];
  /** interface source/target system information */
  sourceSystem?: SaveSystemRequestDto;
  /** interface source/target system information */
  targetSystem?: SaveSystemRequestDto;
  /** interface request/response mapping information */
  requestMapping?: SaveMappingRequestDto;
  /** interface request/response mapping information */
  responseMapping?: SaveMappingRequestDto;
}

/** business system information */
export interface BusinessSystemDetailDto {
  /**
   * business system code
   * @example "FRA"
   */
  code?: string;
  /**
   * business system code (full code)
   * @example "FRASNATHA"
   */
  fullCode?: string;
  /**
   * business system code name
   * @example "자금세탁방지모듈"
   */
  name?: string;
  /**
   * business system code name (full name - concat with '>')
   * @example "자금세탁방지시스템>신자금세탁방지>자금세탁방지모듈"
   */
  fullName?: string;
  /** extension property list */
  propertyList?: PropertyDto[];
  /** message detail information */
  requestMessage?: MessageDetailDto;
  /** message detail information */
  responseMessage?: MessageDetailDto;
}

/** common message id and order */
export interface CommonMessageDto {
  /**
   * common message resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * common message order
   * @format int32
   */
  sequence?: number;
  /** common message format */
  format?: string;
}

/** interface detail information */
export interface InterfaceDefinitionDetailDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /** [인터페이스 ID]: interface id */
  interfaceId: string;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /**
   * [버전]: version
   * @format int32
   */
  version?: number;
  /** state */
  state?: InterfaceDefinitionDetailStateEnum;
  /** [화면일련번호]: page serial number */
  serialNumber?: string;
  /** [설명]: description */
  comments?: string;
  /** [채널코드(code)]: channel code(common code property) */
  channelCode?: string;
  /** [채널코드(name)]: channel code(common code property) */
  channelCodeName?: string;
  /** [유형(code)]: interface type(common code property) */
  interfaceType?: string;
  /** [유형(name)]: interface type(common code property) */
  interfaceTypeName?: string;
  /** [처리구분(code)]: interface handling type(common code property) */
  handlingType?: string;
  /** [처리구분(name)]: interface handling type(common code property) */
  handlingTypeName?: string;
  /** [처리방식(code)]: interface response type(common code property) */
  responseType?: string;
  /** [처리방식(name)]: interface response type(common code property) */
  responseTypeName?: string;
  /** extension property list */
  propertyList?: PropertyDto[];
  /** message detail information */
  header?: MessageDto;
  /** business system information */
  sourceSystem?: BusinessSystemDetailDto;
  /** business system information */
  targetSystem?: BusinessSystemDetailDto;
  /** mapping information */
  requestMapping?: MappingDto;
  /** mapping information */
  responseMapping?: MappingDto;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
}

/** mapping information */
export interface MappingDto {
  /** mapping type */
  mappingType?: MappingMappingTypeEnum;
  /** mapping rule type */
  mappingRuleType?: MappingMappingRuleTypeEnum;
  /** link information list */
  linkList?: LinkDto[];
}

/** message detail information */
export interface MessageDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** message id */
  messageId: string;
  /** message name */
  name: string;
  /** description */
  comments?: string;
  /**
   * message type
   * @example "BODY"
   */
  type?: MessageTypeEnum;
  /**
   * message format: among the common code items, one of the values in the list of 'message type' items must be selected
   * @example "JSON"
   */
  formats?: string[];
  /**
   * extension property
   * @format json
   */
  properties?: MessageExtendedPropertyDto[];
  /** is created by interface: true, if the message was created during interface creation process */
  isCreatedByInterface?: boolean;
  /** for header message, type of interface */
  interfaceType?: string;
  /** for header message which must have external agency code */
  externalAgencyCode?: string;
  /** business system code */
  businessSystemCode?: string;
  /**
   * version
   * @format int32
   */
  version?: number;
  /** state */
  state?: MessageStateEnum;
  /** currently in use or not */
  inUse?: boolean;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
  /** parent message brief information */
  parentMessages?: ParentMessageDto[];
  /** message field list */
  messageFields?: MessageFieldDto[];
  /** common message id and order list */
  commonMessages?: CommonMessageDto[];
}

/** parent message id and order */
export interface ParentMessageDto {
  /**
   * parent message resourceId
   * @format int64
   */
  resourceId?: number;
  /** parent message format */
  format?: string;
  valid?: boolean;
}

/** interface register response dto: interface detail information + validation result */
export interface RegisteredInterfaceDefinitionDetailDto {
  /** interface detail information */
  interfaceDefinition?: InterfaceDefinitionDetailDto;
  validationResult?: ValidationResponseDto;
}

/** extension property field create dto */
export interface CreateExtensionPropertyFieldRequestDto {
  /**
   * sequence
   * @format int32
   */
  sequence: number;
  /** extension-property field code id */
  code: string;
  /** extension-property field name */
  name: string;
  /**
   * true, if the field is referencing common code
   * @default false
   */
  referencingCommonCode: boolean;
  /** extension-property field input type */
  inputType: CreateExtensionPropertyFieldRequestInputTypeEnum;
  /** extension-property field default value */
  defaultValue?: string;
  /**
   * whether extension-property field is mandatory or not
   * @default false
   */
  mandatory?: boolean;
  /** description */
  comments?: string;
  /** extension-property field option list */
  optionList?: FieldOptionDto[];
}

/** extension property update request dto */
export interface UpdateExtensionPropertyRequestDto {
  /**
   * resource type
   * @example "interface"
   */
  resourceType: UpdateExtensionPropertyRequestResourceTypeEnum;
  /**
   * interface type
   * @example "MCI"
   */
  interfaceType: string;
  /**
   * handling type
   * @example "online"
   */
  handlingType: string;
  /**
   * response type
   * @example "sync"
   */
  responseType: string;
  /**
   * priority
   * @format int32
   */
  priority?: number;
  /** description */
  comments?: string;
  /** fields */
  fields?: CreateExtensionPropertyFieldRequestDto[];
}

/** extension property detail information */
export interface ExtensionPropertyDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /**
   * [리소스]: resource type
   * @example "interface"
   */
  resourceType?: ExtensionPropertyResourceTypeEnum;
  /**
   * [유형(code)]: interface type
   * @example "MCI"
   */
  interfaceType?: string;
  /**
   * [유형(name)]: interface type
   * @example "MCI"
   */
  interfaceTypeName?: string;
  /**
   * [처리구분(code)]: handling type
   * @example "online"
   */
  handlingType?: string;
  /**
   * [처리구분(name)]: handling type
   * @example "online"
   */
  handlingTypeName?: string;
  /**
   * [처리방식(code)]: response type
   * @example "sync"
   */
  responseType?: string;
  /**
   * [처리방식(name)]: response type
   * @example "sync"
   */
  responseTypeName?: string;
  /**
   * [정렬순서]: priority
   * @format int32
   */
  priority?: number;
  /** [설명]: description */
  comments?: string;
  /** whether extension-property is base property or not */
  base?: boolean;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
  /** [확작 속성]: extension-property fields */
  fields?: ExtensionPropertyFieldDto[];
}

/** extension property field */
export interface ExtensionPropertyFieldDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [No]: field sequence number
   * @format int32
   */
  sequence?: number;
  /** [확장정보 코드명]: extension-property field code id */
  code?: string;
  /** [확장정보 표시명]: extension-property field name */
  name?: string;
  /** [입력 방식]: extension-property field input type */
  inputType?: ExtensionPropertyFieldInputTypeEnum;
  /** [기본값 입력]: extension-property field default value */
  defaultValue?: string;
  /** [필수여부]: whether extension-property field is mandatory or not */
  mandatory?: boolean;
  /** [설명]: description */
  comments?: string;
  /** whether extension-property field is base field or not */
  base?: boolean;
  /** message-type extension-property field option list */
  optionList?: FieldOptionDto[];
  referencingCommonCode?: boolean;
}

/** update deploy system request dto */
export interface UpdateDeploySystemRequestDto {
  /** deploy server common code property code: among the common code items, one of the values in the list of 'deploy system' items must be selected */
  deployServerCode: string;
  /**
   * currently in use or not
   * @default true
   */
  inUse: boolean;
  /** deploy system type */
  type: UpdateDeploySystemRequestTypeEnum;
  /** link system common code property code: not null when deploy system type is "BUSINESS_SYSTEM" */
  linkSystemCode?: string;
  /**
   * business system code resource id list
   * @maxItems 2147483647
   * @minItems 1
   */
  businessSystemCodes?: string[];
  /**
   * deploy url
   * @maxItems 2147483647
   * @minItems 1
   */
  urls: string[];
}

/** deploy system detail information */
export interface DeploySystemDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** deploy server code */
  deployServerCode: string;
  /** deploy server code name */
  deployServerCodeName: string;
  /** deploy system type */
  type?: DeploySystemTypeEnum;
  /**
   * link system code: not null when deploy system type is "LINK_SYSTEM"
   * @example "MCI"
   */
  linkSystemCode?: string;
  /**
   * link system code name: not null when deploy system type is "LINK_SYSTEM"
   * @example "MCI"
   */
  linkSystemCodeName?: string;
  /** business system codes: not null when deploy system type is "BUSINESS_SYSTEM" */
  businessSystemCodes?: string[];
  /** business system code names: not null when deploy system type is "BUSINESS_SYSTEM" */
  businessSystemCodeNames?: string[];
  /** deploy urls */
  urls?: string[];
  /** currently in use or not */
  inUse?: boolean;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
}

/** common code property create dto */
export interface CreateCommonCodePropertyRequestDto {
  /**
   * sequence
   * @format int32
   */
  sequence: number;
  /** common-code property code id */
  code: string;
  /** common-code property code name */
  name: string;
  /** common-code property description */
  comments?: string;
  /** common-code property attribute */
  attribute?: string;
}

/** common code update request dto */
export interface UpdateCommonCodeRequestDto {
  /** common code name */
  name: string;
  /** common code description */
  comments?: string;
  /**
   * currently in use or not
   * @default true
   */
  inUse?: boolean;
  /** properties */
  properties?: CreateCommonCodePropertyRequestDto[];
}

/** common code detail information */
export interface CommonCodeDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** [공통코드 ID]: common code id */
  code: string;
  /** [공통코드명]: common code name */
  name: string;
  /** [설명]: description */
  comments?: string;
  /** [사용여부]: currently in use or not */
  inUse?: boolean;
  /** true if the code is base code. If base, name and inUse are uneditable. */
  base?: boolean;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
  /** [코드 상세 정보]: properties */
  properties?: CommonCodePropertyDto[];
}

/** common code property */
export interface CommonCodePropertyDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [NO]: sequence
   * @format int32
   */
  sequence?: number;
  /** [ID]: common-code property code id */
  code?: string;
  /** [필드명]: common-code property name */
  name?: string;
  /** [설명]: common-code proeprty description */
  comments?: string;
  /** true if the code is base property. If base, the property can not be removed. */
  base?: boolean;
  /** [속성]: common-code property attribute */
  attribute?: string;
}

/** register user request dto */
export interface RegisterUserRequestDto {
  /**
   * [사용자 ID]: user id. 특수문자 제외 4자리 이상.
   * @pattern [a-zA-Z0-9]{4,}$
   */
  id: string;
  /**
   * [비밀번호]: password. 영문,숫자,특수문자 포함 8자리 이상
   * @pattern ^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$
   */
  password: string;
  /** [사용자명]: name */
  name: string;
  /**
   * [이메일]: email address
   * @format email
   */
  email: string;
  /**
   * [사용자 유형]: user type
   * @default "ROLE_NORMAL"
   */
  role: RegisterUserRequestRoleEnum;
  /** [휴대폰 번호]: phone number */
  phoneNumber: string;
  /** @default "[연락처]: contact number" */
  contactNumber?: string;
  /** [회사명]: company name */
  companyName?: string;
  /** [부서명]: part name */
  partName?: string;
  /** [직책명]: position name */
  positionName?: string;
  /**
   * [사용여부]: currently in use or not
   * @default true
   */
  inUse: boolean;
  /**
   * [잠금여부]: currently locked or not
   * @default false
   */
  isLocked: boolean;
}

/** meta field detail information */
export interface MetaFieldInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /** physical name */
  physicalName: string;
  /** logical name */
  logicalName: string;
  /** description */
  comments?: string;
  /** meta data type */
  fieldType: MetaFieldInfoFieldTypeEnum;
  /** field length */
  length?: string;
  /** decimal size */
  decimalSize?: string;
  /** default value */
  defaultValue?: string;
  /**
   * masking or not
   * @default false
   */
  mask?: boolean;
  /**
   * approval date
   * @format date-time
   */
  approvalDate?: string;
}

/** message field data to check meta field data */
export interface MessageFieldMetaCheckRequestDto {
  /**
   * field sequence
   * @format int32
   */
  sequence: number;
  /** physical name */
  physicalName: string;
  /** logical name */
  logicalName?: string;
  /** field data type */
  fieldType?: MessageFieldMetaCheckRequestFieldTypeEnum;
  /** length */
  length?: string;
  /** decimal size */
  decimalSize?: string;
  /** whether or not to mask field */
  mask?: boolean;
  /** default value */
  defaultValue?: string;
}

/** message field meta check result */
export interface MessageFieldMetaCheckResultDto {
  /**
   * message field sequence number
   * @format int32
   */
  sequence?: number;
  /** errors */
  errors?: MessageFieldMetaCheckResultErrorsEnum[];
  /** warnings */
  warnings?: MessageFieldMetaCheckResultWarningsEnum[];
}

/** affected resource */
export interface AffectedResourceDto {
  /**
   * affected resource id
   * @format int64
   */
  resourceId?: number;
  /** affected resource's String id (messageId, interfaceId) */
  id?: string;
  /** affected resource name */
  name?: string;
  /** affected resource type */
  resourceType?: AffectedResourceResourceTypeEnum;
  /** affected type */
  detailType?: AffectedResourceDetailTypeEnum;
}

/** message type create request dto */
export interface CreateMessageTypeRequestDto {
  /** message type code */
  messageType: string;
  /**
   * priority
   * @format int32
   */
  priority?: number;
  /** description */
  comments?: string;
  /**
   * currently in use or not
   * @default true
   */
  inUse?: boolean;
  /** message type field list */
  fields?: CreateMessageTypeFieldRequestDto[];
}

/** interface definition save request */
export interface SaveInterfaceDefinitionRequestDto {
  /**
   * interface resource id: required when update saved information.
   * @format int64
   */
  resourceId?: number;
  /** interface id: auto generated interface id */
  interfaceId: string;
  /** channel code: the value comes from common code name "CHANNEL_CODE" */
  channelCode: string;
  /** serial number */
  serialNumber: string;
  /** description */
  comments?: string;
  /** interface type: the value comes from common code name 'INTERFACE_TYPE' */
  interfaceType: string;
  /** interface handling type: the value comes from common code name 'INTERFACE_HANDLING_TYPE' */
  handlingType: string;
  /** interface response type: the value comes from common code name 'INTERFACE_RESPONSE_TYPE' */
  responseType: string;
  /** extension property list */
  propertyList?: PropertyDto[];
  /** interface source/target system information */
  sourceSystem?: SaveSystemRequestDto;
  /** interface source/target system information */
  targetSystem?: SaveSystemRequestDto;
  /** interface request/response mapping information */
  requestMapping?: SaveMappingRequestDto;
  /** interface request/response mapping information */
  responseMapping?: SaveMappingRequestDto;
}

/** interface id rule field list */
export interface InterfaceIdFieldDto {
  /**
   * [Lv]: field sequence (필드 번호)
   * @format int32
   */
  sequence: number;
  /** [분류]: field type (필드 타입) */
  type: InterfaceIdFieldTypeEnum;
  /** [코드(code)]: field code (필드 코드, '인터페이스ID규칙' 공통 코드의 속성을 조회해서 select box 구성, 만약 필드 타입이 '고정값'인 경우 input text로 직접 입력받음) */
  code?: string;
  /** [코드(name)]: field code (필드 코드, '인터페이스ID규칙' 공통 코드의 속성을 조회해서 select box 구성, 만약 필드 타입이 '고정값'인 경우 input text로 직접 입력받음) */
  codeName?: string;
  /**
   * [자리수]: digit number (필드 타입이 'FIXED_LENGTH'인 경우에만 활성화)
   * @format int32
   */
  digit?: number;
  /** [문자열 인덱스]: string index */
  stringIndexType?: InterfaceIdFieldStringIndexTypeEnum;
  /** [빈 자리 값]: empty string (빈자리 채우기: 1자리 문자로 구성) */
  emptyValue?: string;
}

/** interface id rule save request */
export interface SaveInterfaceIdRuleRequestDto {
  /** [유형]: interface type */
  interfaceType: string;
  /** [필드 구분자]: field delimiter (1자리 문자열로 구성) */
  delimiter: string;
  /** interface id rule field list */
  fieldList?: InterfaceIdFieldDto[];
}

/** interface id rule information */
export interface InterfaceIdRuleDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** [유형(code)]: interface type */
  interfaceType?: string;
  /** [유형(name)]: interface type */
  interfaceTypeName?: string;
  /** [필드 구분자]: field delimiter */
  delimiter?: string;
  /** interface id rule field list */
  fieldList?: InterfaceIdFieldDto[];
}

/** file information */
export interface FileDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** file name */
  name?: string;
  /** file path in storage */
  path?: string;
  /** updater */
  owner?: UserSimpleDto;
}

/** extension property create request dto */
export interface CreateExtensionPropertyRequestDto {
  /**
   * resource type
   * @example "INTERFACE"
   */
  resourceType: CreateExtensionPropertyRequestResourceTypeEnum;
  /**
   * interface type
   * @example "MCI"
   */
  interfaceType: string;
  /**
   * handling type
   * @example "online"
   */
  handlingType: string;
  /**
   * response type
   * @example "sync"
   */
  responseType: string;
  /**
   * priority
   * @format int32
   */
  priority?: number;
  /** description */
  comments?: string;
  /** field list */
  fields?: CreateExtensionPropertyFieldRequestDto[];
}

/** create deploy system request dto */
export interface CreateDeploySystemRequestDto {
  /** deploy server common code property code: among the common code items, one of the values in the list of 'deploy system' items must be selected */
  deployServerCode: string;
  /**
   * currently in use or not
   * @default true
   */
  inUse: boolean;
  /** deploy system type */
  type: CreateDeploySystemRequestTypeEnum;
  /** link system common code property code: not null when deploy system type is "BUSINESS_SYSTEM" */
  linkSystemCode?: string;
  /** business system code list */
  businessSystemCodes?: string[];
  /**
   * deploy url
   * @maxItems 2147483647
   * @minItems 1
   */
  urls: string[];
  validLinkSystemType?: boolean;
  validBusinessSystemType?: boolean;
}

/** deploy approval document assignment request body. must send with Content-Disposition: form-data; name="request" Content-Type: application/json */
export interface CreateDeployApprovalDocumentRequestDto {
  /**
   * interface resource id which will be deployed
   * @format int64
   */
  interfaceResourceId: number;
  /**
   * approval user resource ids
   * @maxItems 5
   * @minItems 1
   */
  approverResourceIds: number[];
  /** approval title */
  title: string;
  /** approval content */
  content?: string;
}

export interface DeployApprovalDocumentDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** @format int64 */
  'interface resource id'?: number;
  title?: string;
  content?: string;
  state?: DeployApprovalDocumentStateEnum;
  /** file resource id and name */
  attachment?: FileNameDto;
  /** updater */
  creator?: UserSimpleDto;
  approvals?: DeployApprovalDto[];
}

export interface DeployApprovalDto {
  /** @format int32 */
  sequence?: number;
  /** updater */
  approver?: UserSimpleDto;
  state?: DeployApprovalStateEnum;
  content?: string;
}

/** file resource id and name */
export interface FileNameDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /** [파일 명] file name */
  name?: string;
}

/** deploy approval document assignment request body. must send with Content-Disposition: form-data; name="request" Content-Type: application/json */
export interface ReassignDeployApprovalDocumentRequestDto {
  /** approval title */
  title: string;
  /** approval content */
  content?: string;
  /**
   * [첨부파일-2] attachment, if you don't change the attachment fill this varaible with file resourceId
   * @format int64
   */
  attachmentResourceId?: number;
}

/** common code create request dto */
export interface CreateCommonCodeRequestDto {
  /** common code id */
  code: string;
  /** common code name */
  name: string;
  /** common code description */
  comments?: string;
  /**
   * currently in use or not
   * @default true
   */
  inUse?: boolean;
  /** properties */
  properties?: CreateCommonCodePropertyRequestDto[];
}

/** business system code category */
export interface BusinessSystemCategoryDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /** category code id */
  code: string;
  /** category name */
  name: string;
  /**
   * layer level
   * @format int32
   */
  level: number;
  /** description */
  comments?: string;
}

/** business system code structure create request dto */
export interface ComposeBusinessSystemStructureRequestDto {
  /**
   * structure level
   * @format int32
   */
  level: number;
  /** business system code categories */
  categories?: BusinessSystemCategoryDto[];
}

/** business system code structure */
export interface BusinessSystemStructureDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /**
   * structure level
   * @format int32
   */
  level?: number;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
  /** business system code categories */
  categoryList?: BusinessSystemCategoryDto[];
}

/** Token Dto */
export interface TokenDto {
  /** token type: bearer */
  tokenType: string;
  /** access token */
  accessToken: string;
  /**
   * access token expiration time (second)
   * @format int64
   */
  accessTokenExpiresIn: number;
  /** refresh token */
  refreshToken: string;
  /**
   * refresh token expiration time (second)
   * @format int64
   */
  refreshTokenExpiresIn: number;
  /** user detail information */
  user?: UserDto;
}

/** sign in request dto */
export interface SignInRequestDto {
  /**
   * user id
   * @pattern ^[a-zA-Z0-9]{4,20}$
   */
  id: string;
  /**
   * password
   * @pattern ^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$
   */
  password: string;
}

/** change user password request dto */
export interface ChangePasswordRequestDto {
  /** current password */
  currentPassword: string;
  /**
   * new password
   * @pattern ^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$
   */
  newPassword: string;
}

/** Approver's comment for reason why approved or rejected */
export interface ApprovalContentRequestDto {
  /** approver's comment */
  content?: string;
}

/** user information page query parameter */
export interface UserPageQueryDto {
  /**
   * page number: start from 1
   * @format int32
   * @default 1
   */
  pageNumber: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: UserPageQuerySortTypeEnum;
  /** sort key */
  sortKey?: string;
  /** search option 1: if blank or null, then search all types of role */
  role?: UserPageQueryRoleEnum;
  /** search option 2: id */
  id?: string;
  /** search option 3: name */
  name?: string;
  /** search option 4: part name */
  partName?: string;
  /** Search option 5: lock */
  isLocked?: boolean;
}

export interface PageableObjectDto {
  sort?: SortObjectDto;
  /** @format int32 */
  pageNumber?: number;
  /** @format int32 */
  pageSize?: number;
  paged?: boolean;
  unpaged?: boolean;
  /** @format int64 */
  offset?: number;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageUserInfoDto {
  content?: UserInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

export interface SortObjectDto {
  sorted?: boolean;
  unsorted?: boolean;
  empty?: boolean;
}

/** user brief information */
export interface UserInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** [사용자 ID]: user id */
  id: string;
  /** [사용자명]: user name */
  name: string;
  /** [권한]: user type */
  role: UserInfoRoleEnum;
  /** [연락처]: phone number */
  phoneNumber: string;
  /** [부서명]: part name */
  partName?: string;
  /** currently in use or not */
  inUse: boolean;
  /** [잠금]: currently locked or not */
  isLocked: boolean;
}

/** infinite scroll response */
export interface ResourceSliceUserNotificationDto {
  content?: UserNotificationDto[];
  pageable?: PageableObjectDto;
  sort?: SortObjectDto;
  first?: boolean;
  last?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** user notification data */
export interface UserNotificationDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /** [알림 title]: notification title */
  title?: string;
  /** notification content */
  content?: string;
  /** notification target resource type */
  resourceType?: UserNotificationResourceTypeEnum;
  /**
   * notification target resource id
   * @format int64
   */
  targetResourceId?: number;
  /**
   * notification issued date
   * @format date-time
   */
  issueDate?: string;
  viewed?: boolean;
}

export interface CustomUserDetailsDto {
  password?: string;
  username?: string;
  authorities?: GrantedAuthorityDto[];
  accountNonExpired?: boolean;
  accountNonLocked?: boolean;
  credentialsNonExpired?: boolean;
  enabled?: boolean;
  /** @format int64 */
  resourceId?: number;
  id?: string;
  name?: string;
  role?: CustomUserDetailsRoleEnum;
}

export interface GrantedAuthorityDto {
  authority?: string;
}

/** Work status for a user about resources */
export interface UserWorkStatusDto {
  /** Work status for a user about interface resource */
  workStatusForInterface?: UserWorkStatusForInterfaceDto;
  /** Work status for a user about message resource */
  workStatusForMessage?: UserWorkStatusForMessageDto;
}

/** Work status for a user about interface resource */
export interface UserWorkStatusForInterfaceDto {
  /**
   * [인터페이스 - 총]: total number of interfaces which are created by a user.
   * @format int64
   */
  totalNumberOfInterface?: number;
  /**
   * [인터페이스 - 배포오류]: total number of interfaces with 'DEPLOY_ERROR' state which are created by a user.
   * @format int64
   */
  totalNumberOfInterfaceWithDeployErrorState?: number;
  /**
   * [인터페이스 - 결재 진행중]: total number of interfaces with 'APPROVAL_IN_PROGRESS' state whose approver is user.
   * @format int64
   */
  totalNumberOfInterfaceWithApprovalInProgress?: number;
  /**
   * [인터페이스 - 결재완료]: total number of interfaces with 'DEPLOY_ERROR, DEPLOYED' state which approver is user.
   * @format int64
   */
  totalNumberOfInterfaceWithApprovalComplete?: number;
}

/** Work status for a user about message resource */
export interface UserWorkStatusForMessageDto {
  /**
   * [총]: total number of message which are created by a user.
   * @format int64
   */
  totalNumberOfMessage?: number;
}

/** user login history query parameter */
export interface UserLoginHistoryPageQueryDto {
  /**
   * page number: start from 1
   * @format int32
   * @default 1
   */
  pageNumber: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: UserLoginHistoryPageQuerySortTypeEnum;
  /** sort key */
  sortKey?: string;
  /** search option 1: user id */
  id?: string;
  /** search option 2: user name */
  name?: string;
  /** search option 3: part name */
  partName?: string;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageUserLoginHistoryDto {
  content?: UserLoginHistoryDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** user login history */
export interface UserLoginHistoryDto {
  /** user id */
  userId?: string;
  /** user name */
  userName?: string;
  /** user part name */
  userPartName?: string;
  /** access ip */
  accessIp?: string;
  /**
   * login date
   * @format date-time
   */
  loginDate?: string;
}

/** template page query parameter */
export interface TemplatePageQueryDto {
  /**
   * page number: start from 1
   * @format int32
   * @default 1
   */
  pageNumber: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: TemplatePageQuerySortTypeEnum;
  /** sort key */
  sortKey?: string;
  /** [양식명], name */
  name?: string;
  /** [양식설명], description */
  description?: string;
  /** [실제 파일명], file name */
  fileName?: string;
  /** [작성자, 담당자], creator name */
  creator?: string;
  /** [수정자, 담당자], updater name */
  updater?: string;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageTemplateDto {
  content?: TemplateDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** template detail information */
export interface TemplateDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** [양식명] name */
  name?: string;
  /** [양식설명] description */
  description?: string;
  /** file resource id and name */
  file?: FileNameDto;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  updater?: UserSimpleDto;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageMetaFieldInfoDto {
  content?: MetaFieldInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** meta field detail information */
export interface MetaFieldDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /** physical name */
  physicalName: string;
  /** domain physical name */
  domainPhysicalName?: string;
  /** logical name */
  logicalName: string;
  /** domain logical name */
  domainLogicalName?: string;
  /** domain group */
  domainGroup?: string;
  /** description */
  comments?: string;
  /** meta data type */
  fieldType: MetaFieldFieldTypeEnum;
  /** field length */
  length?: string;
  /** decimal size */
  decimalSize?: string;
  /** default value */
  defaultValue?: string;
  /**
   * masking or not
   * @default false
   */
  mask?: boolean;
  /**
   * approval date
   * @format date-time
   */
  approvalDate?: string;
  /** @default "approval user" */
  approvalUser?: string;
  /**
   * request date
   * @format date-time
   */
  requestDate?: string;
  /** request user */
  requestUser?: string;
  /**
   * first request date
   * @format date-time
   */
  firstRequestDate?: string;
  /** first request user */
  firstRequestUser?: string;
}

/** message brief information */
export interface MessageInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** message id */
  messageId: string;
  /** message name */
  name: string;
  /** description */
  comments?: string;
  /**
   * message type
   * @example "BODY"
   */
  type?: MessageInfoTypeEnum;
  /**
   * message format: among the common code items, one of the values in the list of 'message type' items must be selected
   * @example "JSON"
   */
  formats?: string[];
  /**
   * extension property
   * @format json
   */
  properties?: MessageExtendedPropertyDto[];
  /** is created by interface: true, if the message was created during interface creation process */
  isCreatedByInterface?: boolean;
  /** for header message, type of interface */
  interfaceType?: string;
  /** for header message which must have external agency code */
  externalAgencyCode?: string;
  /** business system code */
  businessSystemCode?: string;
  /**
   * version
   * @format int32
   */
  version?: number;
  /** state */
  state?: MessageInfoStateEnum;
  /** currently in use or not */
  inUse?: boolean;
  /** format names */
  formatNames?: string[];
  /** updater */
  creator?: UserSimpleDto;
  /** business system code name */
  businessSystemCodeName?: string;
  /** interface type name */
  interfaceTypeName?: string;
  /** external agency code name */
  externalAgencyCodeName?: string;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageMessageInfoDto {
  content?: MessageInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** message type page query parameter */
export interface MessageTypePageQueryDto {
  /**
   * page number: start from 1
   * @format int32
   * @default 1
   */
  pageNumber: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: MessageTypePageQuerySortTypeEnum;
  /** sort key */
  sortKey?: string;
  /** search option 1: message type code */
  code?: string;
  /** search option 2: use */
  inUse?: boolean;
}

/** message type brief information */
export interface MessageTypeInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** [메시지 타입:code]: message type code */
  messageType?: string;
  /** [메시지 타입:name]: message type code name */
  messageTypeName?: string;
  /**
   * [사용여부]: currently in use or not
   * @default true
   */
  inUse?: boolean;
  /**
   * [정렬순서]: priority
   * @format int32
   */
  priority?: number;
  /** [설명]: description */
  comments?: string;
  /** updater */
  creator?: UserSimpleDto;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageMessageTypeInfoDto {
  content?: MessageTypeInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** registered message type dto information */
export interface RegisteredMessageTypeDto {
  /** message type code */
  messageType?: string;
  /** message type code name */
  messageTypeName?: string;
}

/** message history info */
export interface MessageHistoryInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * message version
   * @format int32
   */
  version?: number;
  /** updater */
  updater?: UserSimpleDto;
  /**
   * updated date of message version
   * @format date-time
   */
  updatedAt?: string;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageMessageHistoryInfoDto {
  content?: MessageHistoryInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** message history detail */
export interface MessageHistoryDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * resource id of message
   * @format int64
   */
  messageResourceId?: number;
  /**
   * message version
   * @format int32
   */
  version?: number;
  /** message content in JSON */
  content?: string;
  /** updater */
  updater?: UserSimpleDto;
  /**
   * updated date of message version
   * @format date-time
   */
  updatedAt?: string;
}

/** interface brief information */
export interface InterfaceDefinitionInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** [인터페이스 ID]: interface id */
  interfaceId?: string;
  /** [설명]: interface description */
  comments?: string;
  /** [유형(code)]: interface type */
  interfaceType?: string;
  /** [유형(name)]: interface type */
  interfaceTypeName?: string;
  /** [처리구분(code]: interface handling type */
  handlingType?: string;
  /** [처리구분(name)]: interface handling type */
  handlingTypeName?: string;
  /** [처리방식(code)]: interface response type */
  responseType?: string;
  /** [처리방식(name)]: interface response type */
  responseTypeName?: string;
  /** [소스시스템코드(code)]: source system code name */
  sourceSystem?: string;
  /** [소스시스템코드(name)]: source system code name */
  sourceSystemName?: string;
  /** [타겟시스템코드(code)]: target system code name */
  targetSystem?: string;
  /** [타겟시스템코드(name)]: target system code name */
  targetSystemName?: string;
  /** [진행상태]: interface state */
  state?: InterfaceDefinitionInfoStateEnum;
  /** updater */
  creator?: UserSimpleDto;
  /** updater */
  approvalManager?: UserSimpleDto;
  /**
   * [승인일자]: approval date
   * @format date-time
   */
  approvalDate?: string;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageInterfaceDefinitionInfoDto {
  content?: InterfaceDefinitionInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** page query base information */
export interface PageQueryDto {
  /**
   * page number: start from 1
   * @format int32
   * @default 1
   */
  pageNumber: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: PageQuerySortTypeEnum;
  /** sort key */
  sortKey?: string;
}

export interface DeploySuccessedHistoryInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /**
   * [버전]: version
   * @format int32
   */
  version?: number;
  /** [상신 메시지 제목]: document message title */
  documentMessageTitle?: string;
  /** [최종수정자]: interface last updater */
  interfaceLastUpdater?: string;
  /** [상신자]: document creator */
  documentCreator?: string;
  /** [결재자]: document last approver */
  documentLastApprover?: string;
  /**
   * [배포일시]: deployed date
   * @format date-time
   */
  deployedDate?: string;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageDeploySuccessedHistoryInfoDto {
  content?: DeploySuccessedHistoryInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** deploy history */
export interface DeployHistoryDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** deploy approval document brief info */
  deployApprovalDocument?: TitleDto;
  isSucceed?: boolean;
  /** error reponses list */
  errors?: DeployHistoryErrorDto[];
}

/** error reponses list */
export interface DeployHistoryErrorDto {
  /** [DeployServerName] deploy server code name */
  deployServerCodeName?: string;
  /** deploy server code name */
  deployServerCode?: string;
  /** [URL] deploy server (adapter) url */
  url?: string;
  /** [Message] deploy error message */
  message?: string;
}

/** deploy approval document brief info */
export interface TitleDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  title?: string;
}

/** interface history page query parameter */
export interface InterfaceDefinitionHistoryPageQueryDto {
  /**
   * page number: start from 1
   * @format int32
   * @default 1
   */
  pageNumber: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: InterfaceDefinitionHistoryPageQuerySortTypeEnum;
  /** sort key */
  sortKey?: string;
  /**
   * interface resource id
   * @format int64
   */
  interfaceResourceId: number;
}

/** interface history info */
export interface InterfaceDefinitionHistoryInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * version
   * @format int32
   */
  version?: number;
  /** updater */
  updater?: UserSimpleDto;
  /**
   * updated date of interface version
   * @format date-time
   */
  updatedAt?: string;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageInterfaceDefinitionHistoryInfoDto {
  content?: InterfaceDefinitionHistoryInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** interface history detail */
export interface InterfaceDefinitionHistoryDto {
  /** @format int64 */
  resourceId?: number;
  /**
   * resource id of interface
   * @format int64
   */
  interfaceResourceId?: number;
  /**
   * version
   * @format int32
   */
  version?: number;
  /** interface content in JSON */
  content?: string;
  /** updater */
  updater?: UserSimpleDto;
  /**
   * updated date of interface version
   * @format date-time
   */
  updatedAt?: string;
}

/** extension property page query parameter */
export interface ExtensionPropertyPageQueryDto {
  /**
   * page number: start from 1
   * @format int32
   * @default 1
   */
  pageNumber: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: ExtensionPropertyPageQuerySortTypeEnum;
  /** sort key */
  sortKey?: string;
  /** search option 1: resource type */
  resourceType?: ExtensionPropertyPageQueryResourceTypeEnum;
  /** search option 2: interface type */
  interfaceType?: string;
  /** search option 3: handling type */
  handlingType?: string;
  /** search option 4: response type */
  responseType?: string;
}

/** extension property brief information */
export interface ExtensionPropertyInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /**
   * [리소스타입]: resource type
   * @example "INTERFACE"
   */
  resourceType?: ExtensionPropertyInfoResourceTypeEnum;
  /**
   * [유형(code)]: interface type
   * @example "MCI"
   */
  interfaceType?: string;
  /**
   * [유형(name)]: interface type
   * @example "MCI"
   */
  interfaceTypeName?: string;
  /**
   * [처리구분(code)]: handling type
   * @example "on-line"
   */
  handlingType?: string;
  /**
   * [처리구분(name)]: handling type
   * @example "on-line"
   */
  handlingTypeName?: string;
  /**
   * [처리방식(code)]: response type
   * @example "sync"
   */
  responseType?: string;
  /**
   * [처리방식(name)]: response type
   * @example "sync"
   */
  responseTypeName?: string;
  /**
   * [정렬순서]: priority
   * @format int32
   */
  priority?: number;
  /** [설명]: description */
  comments?: string;
  /** updater */
  creator?: UserSimpleDto;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageExtensionPropertyInfoDto {
  content?: ExtensionPropertyInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** deploy server page parameter */
export interface DeployServerPageQueryDto {
  /**
   * page number: start from 1
   * @format int32
   * @default 1
   */
  pageNumber: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: DeployServerPageQuerySortTypeEnum;
  /** sort key */
  sortKey?: string;
  /** search option 1: [유형] types null for 전체 */
  types?: DeployServerPageQueryTypesEnum[];
  /** search option 2: [배포서버코드] code  */
  deployServerCode?: string;
  /** search option 3: [배포서버명] name */
  deployServerCodeName?: string;
  /** search option 4: [작성자] creator name */
  creator?: string;
  /** search option 5: [사용여부] inUse */
  inUse?: boolean;
}

/** deploy system brief information */
export interface DeploySystemInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** deploy server code */
  deployServerCode: string;
  /** deploy server code name */
  deployServerCodeName: string;
  /** deploy system type */
  type?: DeploySystemInfoTypeEnum;
  /**
   * link system code: not null when deploy system type is "LINK_SYSTEM"
   * @example "MCI"
   */
  linkSystemCode?: string;
  /**
   * link system code name: not null when deploy system type is "LINK_SYSTEM"
   * @example "MCI"
   */
  linkSystemCodeName?: string;
  /** business system codes: not null when deploy system type is "BUSINESS_SYSTEM" */
  businessSystemCodes?: string[];
  /** business system code names: not null when deploy system type is "BUSINESS_SYSTEM" */
  businessSystemCodeNames?: string[];
  /** currently in use or not */
  inUse?: boolean;
  /** updater */
  creator?: UserSimpleDto;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageDeploySystemInfoDto {
  content?: DeploySystemInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** interface statistics information */
export interface InterfaceStatisticsDto {
  interfaceType?: string;
  /**
   * [전체]: total number of interfaces
   * @format int64
   */
  total?: number;
  /**
   * [배포완료]: number of interfaces which were deployed successfully
   * @format int64
   */
  deployed?: number;
  /**
   * [진행중]: number of interfaces which are in deploy progress
   * @format int64
   */
  inProgress?: number;
  /**
   * [배포오류]: number of interfaces which have deploy errors
   * @format int64
   */
  deployError?: number;
  /**
   * [결재완료]: number of interfaces which were approved by approval manager and has state DEPLOYED, DEPLOY_ERROR
   * @format int64
   */
  approvalComplete?: number;
  /**
   * [결재 진행중]: number of interfaces that are wating for approved by the approval manager. and has state APPROVAL_IN_PROGRESS
   * @format int64
   */
  approvalInProgress?: number;
}

export interface CommonMessageHierarchyDto {
  code?: string;
  /** message detail dto for common message hierarchy */
  commonMessage?: CommonMessageHierarchyMessageDetailDto;
  upper?: CommonMessageHierarchyDto;
}

/** message detail dto for common message hierarchy */
export interface CommonMessageHierarchyMessageDetailDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** message id */
  messageId: string;
  /** message name */
  name: string;
  /** message field list */
  messageFields?: MessageFieldDto[];
}

/** common code page query parameter */
export interface CommonCodePageQueryDto {
  /**
   * page number: start from 1
   * @format int32
   * @default 1
   */
  pageNumber: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: CommonCodePageQuerySortTypeEnum;
  /** sort key */
  sortKey?: string;
  /** search option 1: code */
  code?: string;
  /** search option 2: name */
  name?: string;
  /** search option 4: creator */
  creator?: string;
  /** search option 5: in use */
  inUse?: boolean;
}

/** common code brief information */
export interface CommonCodeInfoDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * [생성일자]: creation date
   * @format date-time
   */
  creationDate?: string;
  /**
   * [최종수정일자]: last modification date
   * @format date-time
   */
  modificationDate?: string;
  /** [공통코드 ID]: common code id */
  code: string;
  /** [공통코드명]: common code name */
  name: string;
  /** [설명]: description */
  comments?: string;
  /** [사용여부]: currently in use or not */
  inUse?: boolean;
  /** updater */
  creator?: UserSimpleDto;
}

/** pagination resource (based on Jpa PageImpl) */
export interface ResourcePageCommonCodeInfoDto {
  content?: CommonCodeInfoDto[];
  pageable?: PageableObjectDto;
  last?: boolean;
  /** @format int64 */
  totalElements?: number;
  /** @format int32 */
  totalPages?: number;
  sort?: SortObjectDto;
  first?: boolean;
  /** @format int32 */
  numberOfElements?: number;
  /** @format int32 */
  size?: number;
  /** @format int32 */
  number?: number;
  empty?: boolean;
}

/** business system code details information */
export interface BusinessSystemCodeDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /**
   * business system code
   * @example "FPA"
   */
  code?: string;
  /**
   * business system code (full code)
   * @example "FRASNATHA"
   */
  fullCode?: string;
  /**
   * business system code name
   * @example "자금세탁방지모듈"
   */
  name?: string;
  /**
   * business system code name (full name - concat with '>')
   * @example "자금세탁방지시스템>신자금세탁방지>자금세탁방지모듈"
   */
  fullName?: string;
  /** description */
  comments?: string;
  /**
   * level
   * @format int32
   */
  level?: number;
  /** brief business system code information for upper level business system code (recursion) */
  upper?: UpperBusinessSystemCodeDto;
  /** lower level business system codes (list) */
  lowerList?: LowerBusinessSystemCodeDto[];
}

/** brief business system code information for lower level business system code */
export interface LowerBusinessSystemCodeDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /** code id */
  code?: string;
  /** code name */
  name?: string;
  /**
   * level
   * @format int32
   */
  level?: number;
}

/** brief business system code information for upper level business system code (recursion) */
export interface UpperBusinessSystemCodeDto {
  /**
   * [RESOURCE ID]: resource id
   * @format int64
   */
  resourceId?: number;
  /** code id */
  code?: string;
  /** code name */
  name?: string;
  /**
   * level
   * @format int32
   */
  level?: number;
  /** brief business system code information for upper level business system code (recursion) */
  upper?: UpperBusinessSystemCodeDto;
}

/**
 * [사용자 유형]: user type
 * @default "NORMAL"
 */
export enum UpdateUserRequestRoleEnum {
  ROLE_SYSTEM = 'ROLE_SYSTEM',
  ROLE_ADMIN = 'ROLE_ADMIN',
  ROLE_APPROVAL_MANAGER = 'ROLE_APPROVAL_MANAGER',
  ROLE_NORMAL = 'ROLE_NORMAL',
}

/** [사용자 유형]: user type */
export enum UserRoleEnum {
  ROLE_SYSTEM = 'ROLE_SYSTEM',
  ROLE_ADMIN = 'ROLE_ADMIN',
  ROLE_APPROVAL_MANAGER = 'ROLE_APPROVAL_MANAGER',
  ROLE_NORMAL = 'ROLE_NORMAL',
}

/** field data type. 타입 */
export enum UpdateMessageFieldRequestFieldTypeEnum {
  BYTE = 'BYTE',
  SHORT = 'SHORT',
  INTEGER = 'INTEGER',
  LONG = 'LONG',
  FLOAT = 'FLOAT',
  DOUBLE = 'DOUBLE',
  CHAR = 'CHAR',
  BOOLEAN = 'BOOLEAN',
  BYTE_WRAPPER = 'BYTE_WRAPPER',
  SHORT_WRAPPER = 'SHORT_WRAPPER',
  INTEGER_WRAPPER = 'INTEGER_WRAPPER',
  LONG_WRAPPER = 'LONG_WRAPPER',
  FLOAT_WRAPPER = 'FLOAT_WRAPPER',
  DOUBLE_WRAPPER = 'DOUBLE_WRAPPER',
  CHAR_WRAPPER = 'CHAR_WRAPPER',
  BOOLEAN_WRAPPER = 'BOOLEAN_WRAPPER',
  STRING = 'STRING',
  INCLUDE = 'INCLUDE',
  GROUP = 'GROUP',
}

/**
 * message type
 * @example "BODY"
 */
export enum MessageDetailTypeEnum {
  HEADER = 'HEADER',
  COMMON = 'COMMON',
  BODY = 'BODY',
}

/** state */
export enum MessageDetailStateEnum {
  SAVED = 'SAVED',
  REGISTERED = 'REGISTERED',
  DELETED = 'DELETED',
}

/** field data type */
export enum MessageFieldFieldTypeEnum {
  BYTE = 'BYTE',
  SHORT = 'SHORT',
  INTEGER = 'INTEGER',
  LONG = 'LONG',
  FLOAT = 'FLOAT',
  DOUBLE = 'DOUBLE',
  CHAR = 'CHAR',
  BOOLEAN = 'BOOLEAN',
  BYTE_WRAPPER = 'BYTE_WRAPPER',
  SHORT_WRAPPER = 'SHORT_WRAPPER',
  INTEGER_WRAPPER = 'INTEGER_WRAPPER',
  LONG_WRAPPER = 'LONG_WRAPPER',
  FLOAT_WRAPPER = 'FLOAT_WRAPPER',
  DOUBLE_WRAPPER = 'DOUBLE_WRAPPER',
  CHAR_WRAPPER = 'CHAR_WRAPPER',
  BOOLEAN_WRAPPER = 'BOOLEAN_WRAPPER',
  STRING = 'STRING',
  INCLUDE = 'INCLUDE',
  GROUP = 'GROUP',
}

export enum ValidationResultTypeEnum {
  ERROR = 'ERROR',
  WARNING = 'WARNING',
}

/** property type */
export enum CreateMessageTypeFieldRequestTypeEnum {
  MESSAGE_PROPERTY = 'MESSAGE_PROPERTY',
  FIELD_PROPERTY = 'FIELD_PROPERTY',
}

/** message-type extension-property field input type */
export enum CreateMessageTypeFieldRequestInputTypeEnum {
  SELECT_BOX = 'SELECT_BOX',
  TEXT = 'TEXT',
  COMBO_BOX = 'COMBO_BOX',
  SEARCH_BOX = 'SEARCH_BOX',
  RADIO_BUTTON = 'RADIO_BUTTON',
  CHECK_BOX = 'CHECK_BOX',
  READ_ONLY = 'READ_ONLY',
}

/** property type */
export enum MessageTypeFieldTypeEnum {
  MESSAGE_PROPERTY = 'MESSAGE_PROPERTY',
  FIELD_PROPERTY = 'FIELD_PROPERTY',
}

/** message-type extension-property field input type */
export enum MessageTypeFieldInputTypeEnum {
  SELECT_BOX = 'SELECT_BOX',
  TEXT = 'TEXT',
  COMBO_BOX = 'COMBO_BOX',
  SEARCH_BOX = 'SEARCH_BOX',
  RADIO_BUTTON = 'RADIO_BUTTON',
  CHECK_BOX = 'CHECK_BOX',
  READ_ONLY = 'READ_ONLY',
}

/** property type. [EXTENSION_PROPERTY]: When a property comes from extension property. [INTERFACE]: When a property is added at interface save/edit page. [SYSTEM]: When a property is added at interface save/edit page in source/target system component. */
export enum PropertyTypeEnum {
  INTERFACE = 'INTERFACE',
  SYSTEM = 'SYSTEM',
  EXTENSION_PROPERTY = 'EXTENSION_PROPERTY',
}

/** mapping rule type */
export enum SaveMappingRequestMappingRuleTypeEnum {
  AUTO_SEQ = 'AUTO_SEQ',
  AUTO_NAME = 'AUTO_NAME',
  MANUAL = 'MANUAL',
}

/** field data type. 타입 */
export enum SaveMessageFieldRequestFieldTypeEnum {
  BYTE = 'BYTE',
  SHORT = 'SHORT',
  INTEGER = 'INTEGER',
  LONG = 'LONG',
  FLOAT = 'FLOAT',
  DOUBLE = 'DOUBLE',
  CHAR = 'CHAR',
  BOOLEAN = 'BOOLEAN',
  BYTE_WRAPPER = 'BYTE_WRAPPER',
  SHORT_WRAPPER = 'SHORT_WRAPPER',
  INTEGER_WRAPPER = 'INTEGER_WRAPPER',
  LONG_WRAPPER = 'LONG_WRAPPER',
  FLOAT_WRAPPER = 'FLOAT_WRAPPER',
  DOUBLE_WRAPPER = 'DOUBLE_WRAPPER',
  CHAR_WRAPPER = 'CHAR_WRAPPER',
  BOOLEAN_WRAPPER = 'BOOLEAN_WRAPPER',
  STRING = 'STRING',
  INCLUDE = 'INCLUDE',
  GROUP = 'GROUP',
}

/** message type (common, header, body) */
export enum SaveMessageRequestTypeEnum {
  HEADER = 'HEADER',
  COMMON = 'COMMON',
  BODY = 'BODY',
}

/** state */
export enum InterfaceDefinitionDetailStateEnum {
  SAVED = 'SAVED',
  REGISTERED = 'REGISTERED',
  DELETED = 'DELETED',
  APPROVAL_IN_PROGRESS = 'APPROVAL_IN_PROGRESS',
  APPROVAL_REJECTED = 'APPROVAL_REJECTED',
  DEPLOYED = 'DEPLOYED',
  DEPLOY_ERROR = 'DEPLOY_ERROR',
}

/** mapping type */
export enum MappingMappingTypeEnum {
  REQUEST = 'REQUEST',
  RESPONSE = 'RESPONSE',
  ERROR = 'ERROR',
}

/** mapping rule type */
export enum MappingMappingRuleTypeEnum {
  AUTO_SEQ = 'AUTO_SEQ',
  AUTO_NAME = 'AUTO_NAME',
  MANUAL = 'MANUAL',
}

/**
 * message type
 * @example "BODY"
 */
export enum MessageTypeEnum {
  HEADER = 'HEADER',
  COMMON = 'COMMON',
  BODY = 'BODY',
}

/** state */
export enum MessageStateEnum {
  SAVED = 'SAVED',
  REGISTERED = 'REGISTERED',
  DELETED = 'DELETED',
}

/** extension-property field input type */
export enum CreateExtensionPropertyFieldRequestInputTypeEnum {
  SELECT_BOX = 'SELECT_BOX',
  TEXT = 'TEXT',
  COMBO_BOX = 'COMBO_BOX',
  SEARCH_BOX = 'SEARCH_BOX',
  RADIO_BUTTON = 'RADIO_BUTTON',
  CHECK_BOX = 'CHECK_BOX',
  READ_ONLY = 'READ_ONLY',
}

/**
 * resource type
 * @example "interface"
 */
export enum UpdateExtensionPropertyRequestResourceTypeEnum {
  INTERFACE = 'INTERFACE',
  SOURCE_SYSTEM = 'SOURCE_SYSTEM',
  TARGET_SYSTEM = 'TARGET_SYSTEM',
}

/**
 * [리소스]: resource type
 * @example "interface"
 */
export enum ExtensionPropertyResourceTypeEnum {
  INTERFACE = 'INTERFACE',
  SOURCE_SYSTEM = 'SOURCE_SYSTEM',
  TARGET_SYSTEM = 'TARGET_SYSTEM',
}

/** [입력 방식]: extension-property field input type */
export enum ExtensionPropertyFieldInputTypeEnum {
  SELECT_BOX = 'SELECT_BOX',
  TEXT = 'TEXT',
  COMBO_BOX = 'COMBO_BOX',
  SEARCH_BOX = 'SEARCH_BOX',
  RADIO_BUTTON = 'RADIO_BUTTON',
  CHECK_BOX = 'CHECK_BOX',
  READ_ONLY = 'READ_ONLY',
}

/** deploy system type */
export enum UpdateDeploySystemRequestTypeEnum {
  LINK_SYSTEM = 'LINK_SYSTEM',
  BUSINESS_SYSTEM = 'BUSINESS_SYSTEM',
}

/** deploy system type */
export enum DeploySystemTypeEnum {
  LINK_SYSTEM = 'LINK_SYSTEM',
  BUSINESS_SYSTEM = 'BUSINESS_SYSTEM',
}

/**
 * [사용자 유형]: user type
 * @default "ROLE_NORMAL"
 */
export enum RegisterUserRequestRoleEnum {
  ROLE_SYSTEM = 'ROLE_SYSTEM',
  ROLE_ADMIN = 'ROLE_ADMIN',
  ROLE_APPROVAL_MANAGER = 'ROLE_APPROVAL_MANAGER',
  ROLE_NORMAL = 'ROLE_NORMAL',
}

/** meta data type */
export enum MetaFieldInfoFieldTypeEnum {
  BYTE = 'BYTE',
  SHORT = 'SHORT',
  INTEGER = 'INTEGER',
  LONG = 'LONG',
  FLOAT = 'FLOAT',
  DOUBLE = 'DOUBLE',
  CHAR = 'CHAR',
  BOOLEAN = 'BOOLEAN',
  BYTE_WRAPPER = 'BYTE_WRAPPER',
  SHORT_WRAPPER = 'SHORT_WRAPPER',
  INTEGER_WRAPPER = 'INTEGER_WRAPPER',
  LONG_WRAPPER = 'LONG_WRAPPER',
  FLOAT_WRAPPER = 'FLOAT_WRAPPER',
  DOUBLE_WRAPPER = 'DOUBLE_WRAPPER',
  CHAR_WRAPPER = 'CHAR_WRAPPER',
  BOOLEAN_WRAPPER = 'BOOLEAN_WRAPPER',
  STRING = 'STRING',
  INCLUDE = 'INCLUDE',
  GROUP = 'GROUP',
}

/** field data type */
export enum MessageFieldMetaCheckRequestFieldTypeEnum {
  BYTE = 'BYTE',
  SHORT = 'SHORT',
  INTEGER = 'INTEGER',
  LONG = 'LONG',
  FLOAT = 'FLOAT',
  DOUBLE = 'DOUBLE',
  CHAR = 'CHAR',
  BOOLEAN = 'BOOLEAN',
  BYTE_WRAPPER = 'BYTE_WRAPPER',
  SHORT_WRAPPER = 'SHORT_WRAPPER',
  INTEGER_WRAPPER = 'INTEGER_WRAPPER',
  LONG_WRAPPER = 'LONG_WRAPPER',
  FLOAT_WRAPPER = 'FLOAT_WRAPPER',
  DOUBLE_WRAPPER = 'DOUBLE_WRAPPER',
  CHAR_WRAPPER = 'CHAR_WRAPPER',
  BOOLEAN_WRAPPER = 'BOOLEAN_WRAPPER',
  STRING = 'STRING',
  INCLUDE = 'INCLUDE',
  GROUP = 'GROUP',
}

/** errors */
export enum MessageFieldMetaCheckResultErrorsEnum {
  META_NOT_FOUND = 'META_NOT_FOUND',
  META_LOGICAL_NAME_NOT_EQUAL = 'META_LOGICAL_NAME_NOT_EQUAL',
  META_FIELD_TYPE_NOT_EQUAL = 'META_FIELD_TYPE_NOT_EQUAL',
  META_LENGTH_NOT_EQUAL = 'META_LENGTH_NOT_EQUAL',
  META_DEFAULT_VALUE_NOT_EQUAL = 'META_DEFAULT_VALUE_NOT_EQUAL',
  META_MASK_NOT_EQUAL = 'META_MASK_NOT_EQUAL',
  META_DECIMAL_SIZE_NOT_EQUAL = 'META_DECIMAL_SIZE_NOT_EQUAL',
  NULL_PHYSICAL_NAME = 'NULL_PHYSICAL_NAME',
  BLANK_PHYSICAL_NAME = 'BLANK_PHYSICAL_NAME',
  DUPLICATED_PHYSICAL_NAME = 'DUPLICATED_PHYSICAL_NAME',
}

/** warnings */
export enum MessageFieldMetaCheckResultWarningsEnum {
  META_NOT_FOUND = 'META_NOT_FOUND',
  META_LOGICAL_NAME_NOT_EQUAL = 'META_LOGICAL_NAME_NOT_EQUAL',
  META_FIELD_TYPE_NOT_EQUAL = 'META_FIELD_TYPE_NOT_EQUAL',
  META_LENGTH_NOT_EQUAL = 'META_LENGTH_NOT_EQUAL',
  META_DEFAULT_VALUE_NOT_EQUAL = 'META_DEFAULT_VALUE_NOT_EQUAL',
  META_MASK_NOT_EQUAL = 'META_MASK_NOT_EQUAL',
  META_DECIMAL_SIZE_NOT_EQUAL = 'META_DECIMAL_SIZE_NOT_EQUAL',
  NULL_PHYSICAL_NAME = 'NULL_PHYSICAL_NAME',
  BLANK_PHYSICAL_NAME = 'BLANK_PHYSICAL_NAME',
  DUPLICATED_PHYSICAL_NAME = 'DUPLICATED_PHYSICAL_NAME',
}

/** affected resource type */
export enum AffectedResourceResourceTypeEnum {
  MESSAGE = 'MESSAGE',
  INTERFACE = 'INTERFACE',
}

/** affected type */
export enum AffectedResourceDetailTypeEnum {
  COMMON_MESSAGE = 'COMMON_MESSAGE',
  PARENT_MESSAGE = 'PARENT_MESSAGE',
  MESSAGE_FIELD_INCLUDE = 'MESSAGE_FIELD_INCLUDE',
  SOURCE_REQUEST_MESSAGE = 'SOURCE_REQUEST_MESSAGE',
  SOURCE_RESPONSE_MESSAGE = 'SOURCE_RESPONSE_MESSAGE',
  TARGET_REQUEST_MESSAGE = 'TARGET_REQUEST_MESSAGE',
  TARGET_RESPONSE_MESSAGE = 'TARGET_RESPONSE_MESSAGE',
}

/** [분류]: field type (필드 타입) */
export enum InterfaceIdFieldTypeEnum {
  FIXED_LENGTH = 'FIXED_LENGTH',
  VARIABLE = 'VARIABLE',
  FIXED_VALUE = 'FIXED_VALUE',
}

/** [문자열 인덱스]: string index */
export enum InterfaceIdFieldStringIndexTypeEnum {
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

/**
 * resource type
 * @example "INTERFACE"
 */
export enum CreateExtensionPropertyRequestResourceTypeEnum {
  INTERFACE = 'INTERFACE',
  SOURCE_SYSTEM = 'SOURCE_SYSTEM',
  TARGET_SYSTEM = 'TARGET_SYSTEM',
}

/** deploy system type */
export enum CreateDeploySystemRequestTypeEnum {
  LINK_SYSTEM = 'LINK_SYSTEM',
  BUSINESS_SYSTEM = 'BUSINESS_SYSTEM',
}

export enum DeployApprovalDocumentStateEnum {
  APPROVAL_PROGRESS = 'APPROVAL_PROGRESS',
  REJECTED = 'REJECTED',
  DEPLOY_ERROR = 'DEPLOY_ERROR',
  DEPLOY_SUCCESS = 'DEPLOY_SUCCESS',
  APPROVED_DEPLOYING = 'APPROVED_DEPLOYING',
  CANCELED = 'CANCELED',
}

export enum DeployApprovalStateEnum {
  PROGRESS = 'PROGRESS',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  WAITING = 'WAITING',
  CANCELED = 'CANCELED',
}

/** sort type */
export enum UserPageQuerySortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
  DESC1 = 'DESC',
  ASC2 = 'ASC',
}

/** search option 1: if blank or null, then search all types of role */
export enum UserPageQueryRoleEnum {
  ROLE_SYSTEM = 'ROLE_SYSTEM',
  ROLE_ADMIN = 'ROLE_ADMIN',
  ROLE_APPROVAL_MANAGER = 'ROLE_APPROVAL_MANAGER',
  ROLE_NORMAL = 'ROLE_NORMAL',
}

/** [권한]: user type */
export enum UserInfoRoleEnum {
  ROLE_SYSTEM = 'ROLE_SYSTEM',
  ROLE_ADMIN = 'ROLE_ADMIN',
  ROLE_APPROVAL_MANAGER = 'ROLE_APPROVAL_MANAGER',
  ROLE_NORMAL = 'ROLE_NORMAL',
}

/** notification target resource type */
export enum UserNotificationResourceTypeEnum {
  INTERFACE = 'INTERFACE',
  MESSAGE = 'MESSAGE',
}

export enum CustomUserDetailsRoleEnum {
  ROLE_SYSTEM = 'ROLE_SYSTEM',
  ROLE_ADMIN = 'ROLE_ADMIN',
  ROLE_APPROVAL_MANAGER = 'ROLE_APPROVAL_MANAGER',
  ROLE_NORMAL = 'ROLE_NORMAL',
}

/** sort type */
export enum UserLoginHistoryPageQuerySortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
  DESC1 = 'DESC',
  ASC2 = 'ASC',
}

/** sort type */
export enum TemplatePageQuerySortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
  DESC1 = 'DESC',
  ASC2 = 'ASC',
}

/** meta data type */
export enum MetaFieldFieldTypeEnum {
  BYTE = 'BYTE',
  SHORT = 'SHORT',
  INTEGER = 'INTEGER',
  LONG = 'LONG',
  FLOAT = 'FLOAT',
  DOUBLE = 'DOUBLE',
  CHAR = 'CHAR',
  BOOLEAN = 'BOOLEAN',
  BYTE_WRAPPER = 'BYTE_WRAPPER',
  SHORT_WRAPPER = 'SHORT_WRAPPER',
  INTEGER_WRAPPER = 'INTEGER_WRAPPER',
  LONG_WRAPPER = 'LONG_WRAPPER',
  FLOAT_WRAPPER = 'FLOAT_WRAPPER',
  DOUBLE_WRAPPER = 'DOUBLE_WRAPPER',
  CHAR_WRAPPER = 'CHAR_WRAPPER',
  BOOLEAN_WRAPPER = 'BOOLEAN_WRAPPER',
  STRING = 'STRING',
  INCLUDE = 'INCLUDE',
  GROUP = 'GROUP',
}

/**
 * message type
 * @example "BODY"
 */
export enum MessageInfoTypeEnum {
  HEADER = 'HEADER',
  COMMON = 'COMMON',
  BODY = 'BODY',
}

/** state */
export enum MessageInfoStateEnum {
  SAVED = 'SAVED',
  REGISTERED = 'REGISTERED',
  DELETED = 'DELETED',
}

/** sort type */
export enum MessageTypePageQuerySortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
  DESC1 = 'DESC',
  ASC2 = 'ASC',
}

/** [진행상태]: interface state */
export enum InterfaceDefinitionInfoStateEnum {
  SAVED = 'SAVED',
  REGISTERED = 'REGISTERED',
  DELETED = 'DELETED',
  APPROVAL_IN_PROGRESS = 'APPROVAL_IN_PROGRESS',
  APPROVAL_REJECTED = 'APPROVAL_REJECTED',
  DEPLOYED = 'DEPLOYED',
  DEPLOY_ERROR = 'DEPLOY_ERROR',
}

/** sort type */
export enum PageQuerySortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
  DESC1 = 'DESC',
  ASC2 = 'ASC',
}

/** sort type */
export enum InterfaceDefinitionHistoryPageQuerySortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
  DESC1 = 'DESC',
  ASC2 = 'ASC',
}

/** sort type */
export enum ExtensionPropertyPageQuerySortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
  DESC1 = 'DESC',
  ASC2 = 'ASC',
}

/** search option 1: resource type */
export enum ExtensionPropertyPageQueryResourceTypeEnum {
  INTERFACE = 'INTERFACE',
  SOURCE_SYSTEM = 'SOURCE_SYSTEM',
  TARGET_SYSTEM = 'TARGET_SYSTEM',
}

/**
 * [리소스타입]: resource type
 * @example "INTERFACE"
 */
export enum ExtensionPropertyInfoResourceTypeEnum {
  INTERFACE = 'INTERFACE',
  SOURCE_SYSTEM = 'SOURCE_SYSTEM',
  TARGET_SYSTEM = 'TARGET_SYSTEM',
}

/** sort type */
export enum DeployServerPageQuerySortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
  DESC1 = 'DESC',
  ASC2 = 'ASC',
}

/** search option 1: [유형] types null for 전체 */
export enum DeployServerPageQueryTypesEnum {
  LINK_SYSTEM = 'LINK_SYSTEM',
  BUSINESS_SYSTEM = 'BUSINESS_SYSTEM',
}

/** deploy system type */
export enum DeploySystemInfoTypeEnum {
  LINK_SYSTEM = 'LINK_SYSTEM',
  BUSINESS_SYSTEM = 'BUSINESS_SYSTEM',
}

/** sort type */
export enum CommonCodePageQuerySortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
  DESC1 = 'DESC',
  ASC2 = 'ASC',
}

export type GetUserDataDto = UserDto;

export type GetUserErrorDto = ErrorResponseDto;

export type UpdateUserDataDto = UserDto;

export type UpdateUserErrorDto = ErrorResponseDto;

export type DeleteUserDataDto = object;

export type DeleteUserErrorDto = ErrorResponseDto;

export type GetMessageDetailDataDto = MessageDetailDto;

export type GetMessageDetailErrorDto = ErrorResponseDto;

export type UpdateMessageDataDto = RegisteredMessageDetailDto;

export type UpdateMessageErrorDto = ErrorResponseDto;

export type DeleteMessageDataDto = object;

export type DeleteMessageErrorDto = ErrorResponseDto;

export type GetMessageTypeByResourceIdDataDto = MessageTypeDto;

export type GetMessageTypeByResourceIdErrorDto = ErrorResponseDto;

export type UpdateMessageTypeDataDto = MessageTypeDto;

export type UpdateMessageTypeErrorDto = ErrorResponseDto;

export type DeleteMessageTypeDataDto = object;

export type DeleteMessageTypeErrorDto = ErrorResponseDto;

export type GetInterfaceDefinitionByResourceIdDataDto = InterfaceDefinitionDetailDto;

export type GetInterfaceDefinitionByResourceIdErrorDto = ErrorResponseDto;

export type UpdateRegisteredInterfaceDataDto = RegisteredInterfaceDefinitionDetailDto;

export type UpdateRegisteredInterfaceErrorDto = ErrorResponseDto;

export type DeleteInterfaceDefinitionDataDto = object;

export type DeleteInterfaceDefinitionErrorDto = ErrorResponseDto;

export type GetExtensionPropertyByResourceIdDataDto = ExtensionPropertyDto;

export type GetExtensionPropertyByResourceIdErrorDto = ErrorResponseDto;

export type UpdateExtensionPropertyDataDto = ExtensionPropertyDto;

export type UpdateExtensionPropertyErrorDto = ErrorResponseDto;

export type DeleteExtensionPropertyDataDto = object;

export type DeleteExtensionPropertyErrorDto = ErrorResponseDto;

export type GetDeployServerDataDto = DeploySystemDto;

export type GetDeployServerErrorDto = ErrorResponseDto;

export type UpdateDeployServerDataDto = DeploySystemDto;

export type UpdateDeployServerErrorDto = ErrorResponseDto;

export type DeleteDeployServerDataDto = any;

export type DeleteDeployServerErrorDto = ErrorResponseDto;

export type GetCommonCodeByResourceIdDataDto = CommonCodeDto;

export type GetCommonCodeByResourceIdErrorDto = ErrorResponseDto;

export type UpdateCommonCodeDataDto = CommonCodeDto;

export type UpdateCommonCodeErrorDto = ErrorResponseDto;

export type DeleteCommonCodeDataDto = object;

export type DeleteCommonCodeErrorDto = ErrorResponseDto;

export interface GetUserListParamsDto {
  /** page query parameters */
  requestParams: UserPageQueryDto;
}

export type GetUserListDataDto = ResourcePageUserInfoDto;

export type GetUserListErrorDto = ErrorResponseDto;

export type UpdateUser2DataDto = UserDto;

export type UpdateUser2ErrorDto = ErrorResponseDto;

export type GetMetaFieldListByPhysicalNamesPayloadDto = string[];

export type GetMetaFieldListByPhysicalNamesDataDto = MetaFieldInfoDto[];

export type GetMetaFieldListByPhysicalNamesErrorDto = ErrorResponseDto;

export type CheckMetaFieldPayloadDto = MessageFieldMetaCheckRequestDto[];

export type CheckMetaFieldDataDto = MessageFieldMetaCheckResultDto[];

export type CheckMetaFieldErrorDto = ErrorResponseDto;

export interface GetMessageListPageParamsDto {
  /** [유형]: for inqury header messages. Only used in 'EIMS85100P' */
  interfaceType?: string;
  /** [대외기관명]: for inqury header messages which have FEP interfaceType. use code, not name. Only used in 'EIMS85100P' */
  externalAgencyCode?: string;
  /** [업무시스템코드]: business system code */
  businessSystemCode?: string;
  /** message type for specifing common, header, body. */
  type?: TypeEnum;
  /**
   * [메시지 타입]: message format: among the common code items, one of the values in the list of 'message type' items must be selected. 메시지 타입
   * @example "JSON"
   */
  formats?: any[];
  /** [조회조건 - 전체]: all(messageId, name, creator). 전체(ID, 이름, 작성자) */
  all?: string;
  /** [조회조건 - 메시지ID]: messageId. */
  messageId?: string;
  /** [조회조건 - 메시지명]: name of message. */
  name?: string;
  /** [조회조건 - 작성자]: creator user name. */
  creator?: string;
  /** [사용여부]: in use. 사용여부. 'true' when '사용'. 'false' when '미사용' */
  inUse?: boolean;
  states?: StatesEnum[];
  /**
   * [조회기간 - 작성일자]: from date, example: 2011-05-01T03:09:05.
   * @example "2011-05-01T03:09:05"
   */
  from?: string;
  /**
   * [조회기간 - 작성일자]: to date, example: 2011-05-01T03:09:05.
   * @example "2011-05-01T03:09:05"
   */
  to?: string;
  /**
   * page number: start from 1
   * @format int32
   */
  pageNumber?: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: SortTypeEnum;
  /** sort key */
  sortKey?: string;
}

/** message type for specifing common, header, body. */
export enum TypeEnum {
  HEADER = 'HEADER',
  COMMON = 'COMMON',
  BODY = 'BODY',
}

/** [진행상태]: message states. */
export enum StatesEnum {
  SAVED = 'SAVED',
  REGISTERED = 'REGISTERED',
  DELETED = 'DELETED',
}

/** sort type */
export enum SortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
}

export type GetMessageListPageDataDto = ResourcePageMessageInfoDto;

export type GetMessageListPageErrorDto = ErrorResponseDto;

/** message type for specifing common, header, body. */
export enum GetMessageListPageParams1TypeEnum {
  HEADER = 'HEADER',
  COMMON = 'COMMON',
  BODY = 'BODY',
}

/** [진행상태]: message states. */
export enum GetMessageListPageParams1StatesEnum {
  SAVED = 'SAVED',
  REGISTERED = 'REGISTERED',
  DELETED = 'DELETED',
}

/** sort type */
export enum GetMessageListPageParams1SortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
}

export type SaveDataDto = MessageDetailDto;

export type SaveErrorDto = ErrorResponseDto;

export type ValidateDataDto = ValidationResponseDto;

export type ValidateErrorDto = ErrorResponseDto;

export type RegisterMessageDataDto = RegisteredMessageDetailDto;

export type RegisterMessageErrorDto = ErrorResponseDto;

export type ImpactDataDto = AffectedResourceDto[];

export type ImpactErrorDto = ErrorResponseDto;

export interface GetMessageTypeInfoListParamsDto {
  /** page query parameters */
  requestParams: MessageTypePageQueryDto;
}

export type GetMessageTypeInfoListDataDto = ResourcePageMessageTypeInfoDto;

export type GetMessageTypeInfoListErrorDto = ErrorResponseDto;

export type CreateMessageTypeDataDto = MessageTypeDto;

export type CreateMessageTypeErrorDto = ErrorResponseDto;

export type RollbackDataDto = any;

export type RollbackErrorDto = ErrorResponseDto;

export interface ExcelConvertPayloadDto {
  /**
   * multipart/form-data file for upload
   * @format binary
   */
  excel: File;
}

export type ExcelConvertDataDto = MessageFieldDto[];

export type ExcelConvertErrorDto = ErrorResponseDto;

export interface GetInterfaceDefinitionListParamsDto {
  /** [인터페이스ID]: interface id */
  interfaceId?: string;
  /** [작성자]: creator name */
  creator?: string;
  /** [설명]: description for interface */
  comments?: string;
  /** [결재승인자]: approver user name */
  approver?: string;
  /** [유형]: interface type */
  interfaceType?: string;
  sourceSystemCodeList?: string[];
  targetSystemCodeList?: string[];
  /** [처리구분]: handling type */
  handlingType?: string;
  /** [처리방식]: response type */
  responseType?: string;
  stateList?: StateListEnum[];
  /**
   * [조회기간 - 작성일자(시작일)]: from date, example: 2011-05-01T03:09:05. 조회기간
   * @example "2011-05-01T03:09:05"
   */
  from?: string;
  /**
   * [조회기간 - 작성일자(종료일)]: to date, example: 2011-05-01T03:09:05. 조회기간
   * @example "2011-05-01T03:09:05"
   */
  to?: string;
  /**
   * [조회기간 - 승인일자(시작일)]: approval from date, example: 2011-05-01T03:09:05. 조회기간
   * @example "2011-05-01T03:09:05"
   */
  approvalDateFrom?: string;
  /**
   * [조회기간 - 승인일자(종료일)]: approval to date, example: 2011-05-01T03:09:05. 조회기간
   * @example "2011-05-01T03:09:05"
   */
  approvalDateTo?: string;
  /**
   * page number: start from 1
   * @format int32
   */
  pageNumber?: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: SortTypeEnum1Dto;
  /** sort key */
  sortKey?: string;
}

/** [진행상태]: interface states */
export enum StateListEnum {
  SAVED = 'SAVED',
  REGISTERED = 'REGISTERED',
  DELETED = 'DELETED',
  APPROVAL_IN_PROGRESS = 'APPROVAL_IN_PROGRESS',
  APPROVAL_REJECTED = 'APPROVAL_REJECTED',
  DEPLOYED = 'DEPLOYED',
  DEPLOY_ERROR = 'DEPLOY_ERROR',
}

/** sort type */
export enum SortTypeEnum1Dto {
  DESC = 'DESC',
  ASC = 'ASC',
}

export type GetInterfaceDefinitionListDataDto = ResourcePageInterfaceDefinitionInfoDto;

export type GetInterfaceDefinitionListErrorDto = ErrorResponseDto;

/** [진행상태]: interface states */
export enum GetInterfaceDefinitionListParams1StateListEnum {
  SAVED = 'SAVED',
  REGISTERED = 'REGISTERED',
  DELETED = 'DELETED',
  APPROVAL_IN_PROGRESS = 'APPROVAL_IN_PROGRESS',
  APPROVAL_REJECTED = 'APPROVAL_REJECTED',
  DEPLOYED = 'DEPLOYED',
  DEPLOY_ERROR = 'DEPLOY_ERROR',
}

/** sort type */
export enum GetInterfaceDefinitionListParams1SortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
}

export type SaveInterfaceDefinitionDataDto = InterfaceDefinitionDetailDto;

export type SaveInterfaceDefinitionErrorDto = ErrorResponseDto;

export type RegisterInterfaceDefinitionDataDto = RegisteredInterfaceDefinitionDetailDto;

export type RegisterInterfaceDefinitionErrorDto = ErrorResponseDto;

export type SaveInterfaceIdRuleDataDto = InterfaceIdRuleDto;

export type SaveInterfaceIdRuleErrorDto = ErrorResponseDto;

export type Rollback1DataDto = any;

export type Rollback1ErrorDto = ErrorResponseDto;

export interface FileUploadPayloadDto {
  /**
   * multipart/form-data file for upload
   * @format binary
   */
  file: File;
}

export type FileUploadDataDto = FileDto;

export type FileUploadErrorDto = ErrorResponseDto;

export interface GetExtensionPropertyListParamsDto {
  /** page query parameters */
  requestParams: ExtensionPropertyPageQueryDto;
}

export type GetExtensionPropertyListDataDto = ResourcePageExtensionPropertyInfoDto;

export type GetExtensionPropertyListErrorDto = ErrorResponseDto;

export type CreateExtensionPropertyDataDto = ExtensionPropertyDto;

export type CreateExtensionPropertyErrorDto = ErrorResponseDto;

export interface GetDeployServerListParamsDto {
  /** page query parameters */
  requestParams: DeployServerPageQueryDto;
}

export type GetDeployServerListDataDto = ResourcePageDeploySystemInfoDto;

export type GetDeployServerListErrorDto = ErrorResponseDto;

export type CreateDeployServerDataDto = DeploySystemDto;

export type CreateDeployServerErrorDto = ErrorResponseDto;

export interface AssignPayloadDto {
  /** deploy approval document assignment request body. must send with Content-Disposition: form-data; name="request" Content-Type: application/json */
  request: CreateDeployApprovalDocumentRequestDto;
  /**
   * deploy approval document assignment attachment file. must send with Content-Disposition: form-data; name="attachment"
   * @format binary
   */
  attachment?: File;
}

export type AssignDataDto = DeployApprovalDocumentDto;

export type AssignErrorDto = ErrorResponseDto;

export interface ReAssignPayloadDto {
  /** deploy approval document assignment request body. must send with Content-Disposition: form-data; name="request" Content-Type: application/json */
  request: ReassignDeployApprovalDocumentRequestDto;
  /**
   * deploy approval document assignment attachment file. must send with Content-Disposition: form-data; name="attachment"
   * @format binary
   */
  attachment?: File;
}

export type ReAssignDataDto = DeployApprovalDocumentDto;

export type ReAssignErrorDto = ErrorResponseDto;

export interface GetCommonCodeListParamsDto {
  /** page query parameters */
  requestParams: CommonCodePageQueryDto;
}

export type GetCommonCodeListDataDto = ResourcePageCommonCodeInfoDto;

export type GetCommonCodeListErrorDto = ErrorResponseDto;

export type CreateCommonCodeDataDto = CommonCodeDto;

export type CreateCommonCodeErrorDto = ErrorResponseDto;

export type GetBusinessSystemStructureDataDto = BusinessSystemStructureDto;

export type GetBusinessSystemStructureErrorDto = ErrorResponseDto;

export type ComposeBusinessSystemStructureDataDto = BusinessSystemStructureDto;

export type ComposeBusinessSystemStructureErrorDto = ErrorResponseDto;

export type RefreshTokenPayloadDto = string;

export type RefreshTokenDataDto = TokenDto;

export type RefreshTokenErrorDto = ErrorResponseDto;

export type SignOutDataDto = object;

export type SignOutErrorDto = ErrorResponseDto;

export type SignInDataDto = TokenDto;

export type SignInErrorDto = ErrorResponseDto;

export type ChangeUserPasswordDataDto = object;

export type ChangeUserPasswordErrorDto = ErrorResponseDto;

export type InitUserPasswordPayloadDto = string;

export type InitUserPasswordDataDto = object;

export type InitUserPasswordErrorDto = ErrorResponseDto;

export type RecoverMessageDataDto = MessageDetailDto;

export type RecoverMessageErrorDto = ErrorResponseDto;

export type RecoverInterfaceDefinitionDataDto = object;

export type RejectDataDto = DeployApprovalDocumentDto;

export type RejectErrorDto = ErrorResponseDto;

export type CancelDataDto = DeployApprovalDocumentDto;

export type CancelErrorDto = ErrorResponseDto;

export type ApproveDataDto = DeployApprovalDocumentDto;

export type ApproveErrorDto = ErrorResponseDto;

export interface GetUserNotificationParamsDto {
  /**
   * last notification resource id
   * @format int64
   */
  lastResourceId?: number;
  /**
   * user resource id
   * @format int64
   */
  userResourceId: number;
}

export type GetUserNotificationDataDto = ResourceSliceUserNotificationDto;

export type GetUserNotificationErrorDto = ErrorResponseDto;

export interface GetUserWorkStatusParamsDto {
  userDetails: CustomUserDetailsDto;
}

export type GetUserWorkStatusDataDto = UserWorkStatusDto;

export type GetUserWorkStatusErrorDto = ErrorResponseDto;

export interface GetUserLoginHistoryParamsDto {
  /** page query parameters */
  requestParams: UserLoginHistoryPageQueryDto;
}

export type GetUserLoginHistoryDataDto = ResourcePageUserLoginHistoryDto;

export type GetUserLoginHistoryErrorDto = ErrorResponseDto;

export interface FindTemplatesParamsDto {
  /** template page query parameter */
  pageQuery: TemplatePageQueryDto;
}

export type FindTemplatesDataDto = ResourcePageTemplateDto;

export type FindTemplatesErrorDto = ErrorResponseDto;

export type GetByResourceIdDataDto = TemplateDto;

export type GetByNameDataDto = TemplateDto;

export interface GetMetaFieldListParamsDto {
  /** [조회조건]: meta field search option */
  searchOption?: string;
  /** [조회조건(input text box)]: search keyword */
  keyword?: string;
  /** [조회기간]: from date / format: yyyy-MM-dd'T'HH:mm:ss */
  fromDate?: string;
  /** [조회기간]: to date / format: yyyy-MM-dd'T'HH:mm:ss */
  toDate?: string;
  /**
   * page number: start from 1
   * @format int32
   */
  pageNumber?: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: SortTypeEnum2Dto;
  /** sort key */
  sortKey?: string;
}

/** sort type */
export enum SortTypeEnum2Dto {
  DESC = 'DESC',
  ASC = 'ASC',
}

export type GetMetaFieldListDataDto = ResourcePageMetaFieldInfoDto;

export type GetMetaFieldListErrorDto = ErrorResponseDto;

/** sort type */
export enum GetMetaFieldListParams1SortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
}

export type GetMetaFieldDataDto = MetaFieldDto;

export type GetMetaFieldErrorDto = ErrorResponseDto;

export type GetMessageTypeCodeListDataDto = RegisteredMessageTypeDto[];

export type GetMessageTypeCodeListErrorDto = ErrorResponseDto;

export type GetMessageTypeByCodeDataDto = MessageTypeDto;

export type GetMessageTypeByCodeErrorDto = ErrorResponseDto;

export interface FindWithPageQueryParamsDto {
  /**
   * message resource id
   * @format int64
   */
  messageResourceId: number;
  /**
   * page number: start from 1
   * @format int32
   */
  pageNumber?: number;
  /**
   * page size:  page size must not be less than zero.
   * @format int32
   */
  pageSize?: number;
  /** sort type */
  sortType?: SortTypeEnum3Dto;
  /** sort key */
  sortKey?: string;
}

/** sort type */
export enum SortTypeEnum3Dto {
  DESC = 'DESC',
  ASC = 'ASC',
}

export type FindWithPageQueryDataDto = ResourcePageMessageHistoryInfoDto;

export type FindWithPageQueryErrorDto = ErrorResponseDto;

/** sort type */
export enum FindWithPageQueryParams1SortTypeEnum {
  DESC = 'DESC',
  ASC = 'ASC',
}

export type FindByResourceIdDataDto = MessageHistoryDto;

export type FindByResourceIdErrorDto = ErrorResponseDto;

export type Validate1DataDto = ValidationResponseDto;

export type Validate1ErrorDto = ErrorResponseDto;

export interface GetSuccessedHistoryByInterfaceResourceParamsDto {
  /** page query base information */
  pageQuery: PageQueryDto;
  /** @format int64 */
  resourceId: number;
}

export type GetSuccessedHistoryByInterfaceResourceDataDto = ResourcePageDeploySuccessedHistoryInfoDto;

export type GetSuccessedHistoryByInterfaceResourceErrorDto = ErrorResponseDto;

export type GetInterfaceLatestHistoryDataDto = DeployHistoryDto;

export type GetInterfaceLatestHistoryErrorDto = ErrorResponseDto;

export type GetLatestByInterfaceResourceIdDataDto = DeployApprovalDocumentDto;

export type GetLatestByInterfaceResourceIdErrorDto = ErrorResponseDto;

export type GetInterfaceIdRuleDataDto = InterfaceIdRuleDto;

export interface FindWithPageQuery1ParamsDto {
  /** page query parameters */
  requestParams: InterfaceDefinitionHistoryPageQueryDto;
}

export type FindWithPageQuery1DataDto = ResourcePageInterfaceDefinitionHistoryInfoDto;

export type FindWithPageQuery1ErrorDto = ErrorResponseDto;

export type GetInterfaceDefinitionHistoryDataDto = InterfaceDefinitionHistoryDto;

export type GetInterfaceDefinitionHistoryErrorDto = ErrorResponseDto;

/** @format binary */
export type DownloadDataDto = File;

export type DownloadErrorDto = ErrorResponseDto;

export interface GetExtensionPropertyByTypeCombinationParamsDto {
  /** [리소스]: resurce type */
  resourceType: ResourceTypeEnum;
  /** [유형]: interface type */
  interfaceType: string;
  /** [처리구분]: interface handling type */
  handlingType: string;
  /** [처리방식]: interface response type */
  responseType: string;
}

/** [리소스]: resurce type */
export enum ResourceTypeEnum {
  INTERFACE = 'INTERFACE',
  SOURCE_SYSTEM = 'SOURCE_SYSTEM',
  TARGET_SYSTEM = 'TARGET_SYSTEM',
}

export type GetExtensionPropertyByTypeCombinationDataDto = ExtensionPropertyDto;

export type GetExtensionPropertyByTypeCombinationErrorDto = ErrorResponseDto;

/** [리소스]: resurce type */
export enum GetExtensionPropertyByTypeCombinationParams1ResourceTypeEnum {
  INTERFACE = 'INTERFACE',
  SOURCE_SYSTEM = 'SOURCE_SYSTEM',
  TARGET_SYSTEM = 'TARGET_SYSTEM',
}

export interface GetAllExtensionPropertyFieldListByTypeCombinationParamsDto {
  /** [리소스] resource type */
  resourceType: ResourceTypeEnum1Dto;
  /** [유형]: interface type */
  interfaceType: string;
  /** [처리구분]: interface handling type */
  handlingType: string;
  /** [처리방식]: interface response type */
  responseType: string;
}

/** [리소스] resource type */
export enum ResourceTypeEnum1Dto {
  INTERFACE = 'INTERFACE',
  SOURCE_SYSTEM = 'SOURCE_SYSTEM',
  TARGET_SYSTEM = 'TARGET_SYSTEM',
}

export type GetAllExtensionPropertyFieldListByTypeCombinationDataDto = ExtensionPropertyFieldDto[];

export type GetAllExtensionPropertyFieldListByTypeCombinationErrorDto = ErrorResponseDto;

/** [리소스] resource type */
export enum GetAllExtensionPropertyFieldListByTypeCombinationParams1ResourceTypeEnum {
  INTERFACE = 'INTERFACE',
  SOURCE_SYSTEM = 'SOURCE_SYSTEM',
  TARGET_SYSTEM = 'TARGET_SYSTEM',
}

export type FindByResourceId1DataDto = DeployApprovalDocumentDto;

export type FindByResourceId1ErrorDto = ErrorResponseDto;

export type GetInterfaceStatisticDataDto = InterfaceStatisticsDto[];

export type GetInterfaceStatisticErrorDto = ErrorResponseDto;

export interface GetCommonMessageHierarchyParamsDto {
  /** business system code for finding common message */
  businessSystemCode: string;
  /** format (messageType) for finding common message */
  format: string;
}

export type GetCommonMessageHierarchyDataDto = CommonMessageHierarchyDto;

export type GetCommonMessageHierarchyErrorDto = ErrorResponseDto;

export type GetCommonCodeByCodeDataDto = CommonCodeDto;

export type GetCommonCodeByCodeErrorDto = ErrorResponseDto;

export interface GetBusinessSystemCodeParamsDto {
  /** search option */
  searchOption: SearchOptionEnum;
  /** keyword: code or name value */
  keyword: string;
}

/** search option */
export enum SearchOptionEnum {
  CODE = 'CODE',
  NAME = 'NAME',
}

export type GetBusinessSystemCodeDataDto = BusinessSystemCodeDto;

export type GetBusinessSystemCodeErrorDto = ErrorResponseDto;

/** search option */
export enum GetBusinessSystemCodeParams1SearchOptionEnum {
  CODE = 'CODE',
  NAME = 'NAME',
}

export type GetLowLevelBusinessSystemCodeDataDto = LowerBusinessSystemCodeDto[];

export type GetLowLevelBusinessSystemCodeErrorDto = ErrorResponseDto;
