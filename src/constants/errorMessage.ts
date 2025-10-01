export const errorMessages = {
  required: '필수항목 입니다',
  onlyNumber: '유효한 숫자를 입력하세요',
  maxLength: (max: number) => {
    return `이 필드는 ${max} 자를 초과할 수 없습니다.`;
  },
  jsonInvalid: '이 필드는 유효한 JSON형식이 아닙니다.',
  duplicated: '이 필드는 중복되었습니다',
  invalidFormat: '필드 형식이 잘못되었습니다.',
  invalidEmail: '잘못된 이메일 형식 입니다.',
  phoneNumberInvalid: '유효한 전화번호 형식이 아닙니다.',
  fieldIndexNumber: '필드 인덱스 번호',
  maxLengthError: '최대 길이 오류',
  minLengthError: '최소 길이 오류',
  onlyKoreanCharacters: '해당 필드에는 한글만 포함됩니다.',
  passwordInvalid: '비밀번호가 잘못되었습니다.',
  confirmPasswordNotMatch: 'Confirm 비밀번호가 일치하지 않습니다.',
  onlyCharacters: '캐릭터 형식만 입력 가능합니다.',
  onlyInteger: '유효한 숫자를 입력하세요.',
};
