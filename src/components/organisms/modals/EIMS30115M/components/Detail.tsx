import { Stack, Typography } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';
import { TDetailProps } from '@/components/organisms/modals/EIMS30115M/type';

import theme from '@/theme';

const Detail = ({ code, args, description, fieldName, rowIndex }: TDetailProps) => {
  return (
    <CommonCollapse title={code}>
      <Stack
        gap={5}
        direction="column"
      >
        <Stack
          gap={3}
          direction="column"
        >
          <Typography
            variant="contestLabel"
            color={theme.palette.text.secondary}
            variantMapping={{ contestLabel: 'p' }}
          >
            Code
          </Typography>
          <Typography
            color={theme.palette.text.primary}
            variant="base"
            variantMapping={{ base: 'p' }}
          >
            {code}
          </Typography>
        </Stack>
        <Stack
          gap={3}
          direction="column"
        >
          <Typography
            variant="contestLabel"
            color={theme.palette.text.secondary}
            variantMapping={{ contestLabel: 'p' }}
          >
            Field Name
          </Typography>
          <Typography
            color={theme.palette.text.primary}
            variant="base"
            variantMapping={{ base: 'p' }}
          >
            {fieldName}
          </Typography>
        </Stack>
        <Stack
          gap={3}
          direction="column"
        >
          <Typography
            variant="contestLabel"
            color={theme.palette.text.secondary}
            variantMapping={{ contestLabel: 'p' }}
          >
            args
          </Typography>
          <Typography
            color={theme.palette.text.primary}
            variant="base"
            variantMapping={{ base: 'p' }}
          >
            {args}
          </Typography>
        </Stack>

        <Stack
          gap={3}
          direction="column"
        >
          <Typography
            variant="contestLabel"
            color={theme.palette.text.secondary}
            variantMapping={{ contestLabel: 'p' }}
          >
            rowIndex
          </Typography>
          <Typography
            color={theme.palette.text.primary}
            variant="base"
            variantMapping={{ base: 'p' }}
          >
            {rowIndex}
          </Typography>
        </Stack>

        <Stack
          gap={3}
          direction="column"
        >
          <Typography
            variant="contestLabel"
            color={theme.palette.text.secondary}
            variantMapping={{ contestLabel: 'p' }}
          >
            Description
          </Typography>
          <Typography
            color={theme.palette.text.primary}
            variant="base"
            variantMapping={{ base: 'p' }}
          >
            {description}
          </Typography>
        </Stack>
      </Stack>
    </CommonCollapse>
  );
};
export default Detail;
