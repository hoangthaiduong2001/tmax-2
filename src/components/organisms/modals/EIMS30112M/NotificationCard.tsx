import { useNavigate } from 'react-router-dom';

import { Card, Typography } from '@mui/material';

import { StyledCardContent, StyledCardHeader } from '@/components/organisms/modals/EIMS30112M/Styled';
import { TNotificationCard } from '@/components/organisms/modals/EIMS30112M/types';

import { UserNotificationResourceTypeEnum } from '@/apis/generated/data-contracts';
import { ArrowRightIcon } from '@/assets/icons';
import { paths } from '@/routes/paths';
import { convertToFullDateTime } from '@/utils/helpers/date';

import theme from '@/theme';

const NotificationCard = ({
  content,
  issueDate,
  title,
  viewed,
  resourceType,
  targetResourceId,
  closeModal,
}: TNotificationCard) => {
  const navigate = useNavigate();

  const handleClickCard = () => {
    closeModal?.();
    switch (resourceType) {
      case UserNotificationResourceTypeEnum.INTERFACE:
        navigate(
          paths.integratedInquiry.interfaceDetail.replace(':id', targetResourceId ? targetResourceId?.toString() : '0')
        );
        break;

      case UserNotificationResourceTypeEnum.MESSAGE:
        navigate(
          paths.integratedInquiry.messageDetail.replace(':id', targetResourceId ? targetResourceId?.toString() : '0')
        );
        break;

      default:
        break;
    }
  };

  return (
    <Card
      variant="outlined"
      sx={({ palette }) => ({
        overflow: 'unset',
        boxShadow: 'none',
        bgcolor: !viewed ? palette.neutralLight[50] : undefined,
        '&:hover': { cursor: 'pointer' },
      })}
      onClick={handleClickCard}
    >
      <StyledCardHeader
        title={title}
        action={<ArrowRightIcon />}
      />
      <StyledCardContent>
        <Typography
          variant="base"
          color={theme.palette.text.primary}
          whiteSpace="pre-wrap"
        >
          {content}
        </Typography>
        <Typography
          variant="base"
          color={theme.palette.text.placeholder}
        >
          {issueDate ? convertToFullDateTime(issueDate) : ''}
        </Typography>
      </StyledCardContent>
    </Card>
  );
};

export default NotificationCard;
