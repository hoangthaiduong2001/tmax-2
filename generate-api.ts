/* eslint-disable @typescript-eslint/no-unused-vars */
import path from 'path';
// import rimraf from 'rimraf';
import { generateApi } from 'swagger-typescript-api';

//TODO: Fix bug typescript check when building process
// rimraf.sync(path.resolve(process.cwd(), './src/apis/generate'));

const formatRouteNames = {
  registerUser: 'updateUser',
  registerUser1: 'registerUser',
};

generateApi({
  name: 'ApiClient.ts',
  url: 'http://118.67.132.168:8080/api-docs/AnyMessage%20API%20v1',
  input: path.resolve(process.cwd(), './swagger.json'),
  output: path.resolve(process.cwd(), './src/apis/generated'),
  templates: path.resolve(process.cwd(), './src/api-templates'),
  httpClientType: 'axios',
  generateClient: true,
  toJS: false,
  generateResponses: true,
  typeSuffix: 'Dto',
  modular: true,
  extractEnums: true,
  singleHttpClient: true,
  extractRequestParams: true,
  generateRouteTypes: false,
  extractRequestBody: true,
  extractResponseBody: true,
  extractResponseError: true,
  unwrapResponseData: true,
  prettier: {
    // By default prettier config is load from your project
    printWidth: 120,
    tabWidth: 2,
    semi: true,
    singleQuote: true,
    endOfLine: 'auto',
    bracketSameLine: false,
    singleAttributePerLine: true,
    jsxSingleQuote: false,
    proseWrap: 'always',
    quoteProps: 'as-needed',
    useTabs: false,
    bracketSpacing: true,
    arrowParens: 'always',
    importOrder: [
      '^react(.*)$',
      '<THIRD_PARTY_MODULES>',
      '^@/components(.*)$',
      '^@/(apis|assets|configs|pages|routes|styles|utils)(.*)$',
      '^@/(.*)$',
      '^[./]',
    ],
    importOrderSeparation: true,
    importOrderSortSpecifiers: true,
    importOrderCaseInsensitive: true,
    importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy'],
  },
  moduleNameIndex: 1,
  moduleNameFirstTag: true,
  hooks: {
    onFormatTypeName(typeName, rawTypeName, schemaType) {
      if (typeName?.includes('DtoDto')) {
        const convertedTypeName = typeName.replace('Dto', '');
        return convertedTypeName;
      }
      if (typeName?.includes('EnumDto')) {
        const convertedTypeName = typeName.replace(/Dto/g, '');
        return convertedTypeName;
      }
      return typeName;
    },
    onCreateRequestParams(rawType) {
      if ((rawType as any).properties?.['page query params']) {
        (rawType as any).properties.requestParams = (rawType?.properties as any)?.['page query params'];
        delete (rawType?.properties as any)?.['page query params'];
      }
    },
    onFormatRouteName(routeInfo, templateRouteName) {
      const convertedRouteName =
        formatRouteNames[templateRouteName as keyof typeof formatRouteNames] || templateRouteName;
      return convertedRouteName;
    },
  },
});
//TODO: Rename file after generate => import path error
// .then(({ files, configuration }) => {
//   fs.rename(
//     path.resolve(process.cwd(), './src/apis/generate/data-contracts.ts'),
//     path.resolve(process.cwd(), './src/apis/generate/types.ts'),
//     () => {
//       console.log('rename data construct success');
//     }
//   );
//   files.forEach(({ fileContent, fileName, fileExtension }) => {
//     fs.writeFile(path as unknown as PathOrFileDescriptor, fileContent, () => {
//       console.log('write file successfully');
//     });
//   });
// })
// .catch((e) => console.error(e));
