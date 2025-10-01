import { Handle, NodeProps, Position } from 'reactflow';

import { Box } from '@mui/material';

import { TCustomNodeProps } from '@/components/molecules/mappingZone/types';

const CustomNode = ({ data }: NodeProps<TCustomNodeProps>) => {
  const { id, type = 'source', connected = false, isRightNode = false, isConnectable = true } = data;

  return (
    <>
      <Box
        height="32.5px"
        display="flex"
        justifyContent="center"
        alignItems="center"
        marginBottom="1px"
      >
        <Box
          borderRadius="50%"
          width="17px"
          height="17px"
          bgcolor={({ palette }) => palette.neutralLight[100]}
        />
      </Box>
      <Handle
        type={type}
        position={isRightNode ? Position.Left : Position.Right}
        style={{
          ...{
            left: '0',
            right: '0',
            backgroundColor: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          },
        }}
        id={`${id}`}
        isConnectable={isConnectable}
      >
        {connected && (
          <Box
            borderRadius="50%"
            width="7px"
            height="7px"
            bgcolor={({ palette }) => (type === 'target' ? palette.primary.main : palette.neutralLight[900])}
            marginBottom="1px"
          />
        )}
      </Handle>
    </>
  );
};

export default CustomNode;
