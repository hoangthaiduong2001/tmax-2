import { useMemo, useRef } from 'react';

import { Box } from '@mui/material';
import LeaderLine from 'leader-line-new';

import { THandleNode } from '@/components/organisms/table/tableMapping/types';

const HandleNode = ({
  position = 'right',
  isTarget,
  isShow = true,
  id,
  addEdge,
  nodeConnectedList,
  visible = true,
}: THandleNode) => {
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const nodeLeftPosition = nodeRef.current?.getBoundingClientRect().left + 'px';
  const nodeTopPosition = nodeRef.current?.getBoundingClientRect().top + 'px';
  const nodeDraggingPlaceholderRef = useRef<HTMLDivElement | null>(null);
  const line = useRef<LeaderLine | null>(null);

  const isAlreadyConnected: boolean = useMemo(() => {
    return !!nodeConnectedList?.includes(`${id}-${isTarget ? 'target' : 'source'}`);
  }, [nodeConnectedList]);

  const updateCloneNodePosition = (event: DragEvent) => {
    if (nodeDraggingPlaceholderRef.current && line.current) {
      nodeDraggingPlaceholderRef.current.style.left = event.clientX + 'px';
      nodeDraggingPlaceholderRef.current.style.top = event.clientY + 2 + 'px'; // +2 px for fix issue drag from right to left
    }
  };

  const handleDrag = () => {
    if (isAlreadyConnected) return;

    if (nodeDraggingPlaceholderRef.current) {
      line.current?.show();
      line.current?.position();
    }
  };

  const handleDragStart = (event: React.DragEvent<HTMLDivElement>) => {
    if (isAlreadyConnected) return;
    event.dataTransfer.clearData('nodeId');

    if (nodeRef.current && nodeDraggingPlaceholderRef.current) {
      line.current = new LeaderLine(nodeRef.current, nodeDraggingPlaceholderRef.current, {
        startSocket: position,
        endSocket: position === 'left' ? 'right' : 'left',
        endPlug: 'disc',
        size: 1,
        color: '#0F172250',
        hide: true,
      });
    }

    event.dataTransfer.setData('nodeId', id);

    document.ondragover = updateCloneNodePosition; //on drag work well on chrome but firefox showing clientX, clientY is 0 => convert to ondragover
  };

  const handleDragEnd = (event: React.DragEvent<HTMLDivElement>) => {
    if (isAlreadyConnected) return;
    line.current?.remove();
    line.current = null;
    document.ondragover = null;
    event.dataTransfer.clearData('nodeId');
  };

  return (
    <Box
      position="relative"
      padding="5px 5px"
      zIndex={999}
    >
      <Box
        component="div"
        height="17px"
        width="17px"
        borderRadius="50%"
        display={isShow ? 'flex' : 'none'}
        bgcolor={({ palette }) =>
          isAlreadyConnected ? (isTarget ? palette.primary.main : '#0F1722') : palette.neutralLight[100]
        }
        ref={nodeRef}
        position="relative"
        border={({ palette }) => `5px solid ${palette.neutralLight[100]}`}
        visibility={visible ? 'visible' : 'hidden'}
        id={`${id}-${isTarget ? 'target' : 'source'}`}
        draggable={!isAlreadyConnected}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onDragOver={(e: React.DragEvent<HTMLDivElement>) => {
          if (!isAlreadyConnected) {
            e.preventDefault();
          }
        }}
        onDrop={(e) => {
          const sourceId = e.dataTransfer.getData('nodeId');
          if (isTarget)
            addEdge({
              source: sourceId,
              target: String(id),
            });
          else
            addEdge({
              target: sourceId,
              source: String(id),
            });
        }}
        zIndex={9000}
      />
      <Box
        component="div"
        height="1px"
        width="1px"
        position="fixed"
        ref={nodeDraggingPlaceholderRef}
        top={nodeTopPosition}
        left={nodeLeftPosition}
        id={id + '__clone-' + position + '-node'}
        zIndex={9000}
      />
    </Box>
  );
};
export default HandleNode;
