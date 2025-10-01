import { Stack, Typography } from '@mui/material';

import CommonCollapse from '@/components/molecules/commonCollapse';

import { AffectedResourceDto } from '@/apis/generated/data-contracts';

import theme from '@/theme';

const CollapseDetail = ({ resourceId, id, name, resourceType, detailType }: AffectedResourceDto) => {
  return (
    <CommonCollapse title={id || ''}>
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
            Name
          </Typography>
          <Typography
            color={theme.palette.text.primary}
            variant="base"
            variantMapping={{ base: 'p' }}
          >
            {name}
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
            Resource ID
          </Typography>
          <Typography
            color={theme.palette.text.primary}
            variant="base"
            variantMapping={{ base: 'p' }}
          >
            {resourceId}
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
            Type
          </Typography>
          <Typography
            color={theme.palette.text.primary}
            variant="base"
            variantMapping={{ base: 'p' }}
          >
            {resourceType}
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
            Detail
          </Typography>
          <Typography
            color={theme.palette.text.primary}
            variant="base"
            variantMapping={{ base: 'p' }}
          >
            {detailType}
          </Typography>
        </Stack>
      </Stack>
    </CommonCollapse>
  );
};
export default CollapseDetail;
