import { useCallback, useEffect, useRef, useState } from 'react';

import LeaderLine from 'leader-line-new';

import { TEdge, TUseEdgesProps, TUseEdgesResult } from '@/components/organisms/table/tableMapping/types';

import { MappingMappingRuleTypeEnum } from '@/apis/generated/data-contracts';
import { Alert } from '@/utils/alert';
import { isTypeCustom } from '@/utils/helpers/format';

import theme from '@/theme';
import { IPlainObject } from '@/types/common';

const useEdges = <TDataType extends IPlainObject>({
  initialEdges = [],
  reverse = false,
  sources = [],
  targets = [],
  key,
  fieldAutoMapping,
  mappingRuleType,
  levelField = 'level',
}: TUseEdgesProps<TDataType>): TUseEdgesResult => {
  const [edges, setEdges] = useState<TEdge[]>([]);

  const [isAuto, setIsAuto] = useState<boolean>(
    !!mappingRuleType && mappingRuleType !== MappingMappingRuleTypeEnum.MANUAL
  );

  const sourceIds = sources.reduce<{ [key: string]: Array<string | number> }>(
    (acc, current, currIndex) => ({
      ...acc,
      [current?.[fieldAutoMapping]]: [
        ...(acc[current?.[fieldAutoMapping]] || []),
        key === 'INDEX_MAPPING' ? currIndex + 1 : current?.[key],
      ],
    }),
    {}
  );

  const targetIds = targets.reduce(
    (acc, current, currIndex) => ({
      ...acc,
      [current?.[fieldAutoMapping]]: [
        ...(acc[current?.[fieldAutoMapping]] || []),
        key === 'INDEX_MAPPING' ? currIndex + 1 : current?.[key],
      ],
    }),
    {}
  );

  const [selectedEdge, setSelectedEdge] = useState<TEdge>();

  const hiddenLines = useRef<number[]>([]);
  const observerListRef = useRef<any[]>([]);

  const [nodeConnectedList, setNodeConnectedList] = useState<string[]>([]);

  /* update line position and show/hide when scroll */
  useEffect(() => {
    observerListRef.current = edges.map((edge) => {
      const startElement = document.getElementById(edge.source + '-source') as HTMLDivElement;
      const endElement = document.getElementById(edge.target + '-target') as HTMLDivElement;
      const options = {
        root: document,
        threshold: [...Array(100).keys()].map((x) => x / 100),
      };
      const callbackVisibleEdgeOnScroll = (hide: boolean) => {
        if (edge.line) {
          if (hide) {
            edge.line.hide('none');
            hiddenLines.current = [...new Set([...hiddenLines.current, ...[edge.line['_id']]])];
          } else {
            edge.line.show('none');
            edge.line.position();
            edge.line.setOptions({
              size: selectedEdge?.line && selectedEdge.line['_id'] === edge.line['_id'] ? 2 : 1,
            });

            hiddenLines.current = hiddenLines.current.filter((id) => {
              return edge.line && edge.line['_id'] !== id;
            });
          }
        }
      };
      let isHiddenStartElement = false;
      let hisHiddenEndElement = false;
      const startObserver = new IntersectionObserver((entries) => {
        isHiddenStartElement = !entries[0].intersectionRatio;
        callbackVisibleEdgeOnScroll?.(isHiddenStartElement || hisHiddenEndElement);
      }, options);
      const endObserver = new IntersectionObserver((entries) => {
        hisHiddenEndElement = !entries[0].intersectionRatio;
        callbackVisibleEdgeOnScroll?.(isHiddenStartElement || hisHiddenEndElement);
      }, options);

      return {
        observe: () => {
          startObserver.observe(startElement);
          endObserver.observe(endElement);
        },
        disconnect: () => {
          startObserver.disconnect();
          endObserver.disconnect();
        },
      };
    });

    observerListRef.current.forEach((ax) => ax.observe());

    return () => {
      observerListRef.current.forEach((ax) => ax.disconnect());
      observerListRef.current = [];
    };
  }, [edges]);

  const resetEdges = (data?: Omit<TEdge, 'line'>[]) => {
    if (edges.length) {
      edges.forEach((edge) => {
        if (edge.line) {
          edge.line.remove();
          edge.line = null;
        }
      });
    }
    setEdges([]);
    if (data) {
      data.length
        ? data.forEach((newEdge) => {
            addEdge(
              {
                source: newEdge.source,
                target: newEdge.target,
              },
              isAuto
            );
          })
        : initialEdges.forEach((initialEdge) => {
            addEdge(initialEdge, isAuto);
          });
    }
  };

  const autoMapping = useCallback(() => {
    const isParent = (nodeId: string, nodeList: TDataType[]) => {
      const index = nodeList.findIndex((node) => node[key] + '' === nodeId);
      return nodeList?.[index]?.[levelField] < nodeList?.[index + 1]?.[levelField];
    };

    Object.keys(sourceIds).forEach((element) => {
      if (element in targetIds) {
        if (
          targetIds[element].length === 1 &&
          sourceIds[element].length === 1 &&
          !nodeConnectedList.includes(targetIds[element][0] + '-target') && //Check it connected or not
          !nodeConnectedList.includes(sourceIds[element][0] + '-source') && //Check it connected or not
          !isParent(targetIds[element][0] + '', targets) && //Check it not is the parent node
          !isParent(sourceIds[element][0] + '', sources) //Check it is not the parent node
        ) {
          addEdge(
            {
              source: String(sourceIds[element][0]),
              target: String(targetIds[element][0]),
            },
            true
          );
        }
      }
    });
  }, [nodeConnectedList]);

  const addEdge = (newEdge: Omit<TEdge, 'line'>, isAutoMapping?: boolean) => {
    setIsAuto(!!isAutoMapping);
    const sourceId = newEdge.source;
    const targetId = newEdge.target;

    if (sourceId && targetId) {
      setEdges((pre) => {
        const isExist = pre.some(
          (edge) => String(edge.source) === String(sourceId) && String(edge.target) === String(targetId)
        );
        if (isExist) {
          return pre;
        } else {
          const startElement = document.getElementById(sourceId + '-source') as HTMLDivElement;
          const endElement = document.getElementById(targetId + '-target') as HTMLDivElement;
          return startElement && startElement
            ? [
                ...pre,
                {
                  ...newEdge,
                  source: sourceId,
                  target: targetId,
                  isTempLine: newEdge.isTempLine,
                  line: new LeaderLine(startElement, endElement, {
                    startSocket: reverse ? 'left' : 'right',
                    endSocket: reverse ? 'right' : 'left',
                    endPlug: 'arrow1',
                    size: 1,
                    color: theme.palette.neutralLight[900],
                    hide: true,
                    dash: newEdge.isTempLine ? { len: 4, gap: 2 } : false,
                  }),
                },
              ]
            : pre;
        }
      });
    }
  };

  const deleteEdge = (removedEdge: TEdge | string | number, isTarget = false) => {
    const source = isTypeCustom(removedEdge) ? removedEdge.source : !isTarget ? removedEdge : undefined;
    const target = isTypeCustom(removedEdge) ? removedEdge.target : isTarget ? removedEdge : undefined;

    setEdges((pre) => {
      const filteredEdges = [...pre].filter((edge) => {
        const isDelete = String(edge.source) === String(source) || String(edge.target) === String(target);
        if (isDelete) {
          edge.line?.remove();
          edge.line = null;
          return false;
        }
        return true;
      });
      return filteredEdges;
    });
  };

  useEffect(() => {
    const nodeList = edges.reduce<string[]>(
      (c, { target, source }) => [...c, ...[target + '-target', source + '-source']],
      []
    );
    setNodeConnectedList([...new Set([...nodeList])]);

    return () => {
      hiddenLines.current = [];
    };
  }, [edges]);

  useEffect(() => {
    const onScroll = () => {
      edges.forEach((edge) => {
        if (nodeConnectedList[edge.source + '-source'] && nodeConnectedList[edge.target + '-target'] && edge.line) {
          edge.line.position();
        }
      });
    };

    const mappingView = document.getElementById('mappingViewWrapper');
    const boxElements = document.querySelectorAll('.MuiBox-root');
    const stackElements = document.querySelectorAll('.MuiStack-root');
    const gridElements = document.querySelectorAll('.MuiGrid-root');
    const dialogElements = document.querySelectorAll('.MuiDialogContent-root');

    mappingView?.addEventListener('scroll', onScroll);
    boxElements.forEach((Element) => {
      Element.addEventListener('scroll', onScroll);
    });
    stackElements.forEach((Element) => {
      Element.addEventListener('scroll', onScroll);
    });
    gridElements.forEach((Element) => {
      Element.addEventListener('scroll', onScroll);
    });
    dialogElements.forEach((Element) => {
      Element.addEventListener('scroll', onScroll);
    });
    window.addEventListener('resize', onScroll);

    return () => {
      mappingView?.removeEventListener('scroll', onScroll);
      boxElements.forEach((Element) => {
        Element.removeEventListener('scroll', onScroll);
      });
      stackElements.forEach((Element) => {
        Element.removeEventListener('scroll', onScroll);
      });
      gridElements.forEach((Element) => {
        Element.removeEventListener('scroll', onScroll);
      });
      dialogElements.forEach((Element) => {
        Element.removeEventListener('scroll', onScroll);
      });
      window.removeEventListener('resize', onScroll);
    };
  }, [edges]);

  useEffect(() => {
    const svg = document.getElementsByClassName('leader-line');

    for (const [, Element] of Object.entries(svg)) {
      const useE = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      const useElement = Element.children[1].children[0];
      const uHref = useElement.getAttribute('href')?.replace('shape', 'path');
      if (Object.entries(Element.children[1].children).length === 3) {
        if (useElement) {
          useE.setAttributeNS(null, 'href', uHref as string);
        }
        useE.setAttributeNS(null, 'fill', 'none');
        useE.setAttributeNS(null, 'stroke-width', '5');
        useE.setAttributeNS(null, 'stroke-opacity', '0');
        useE.setAttributeNS(null, 'stroke', '#000');
        Element.children[1].appendChild(useE);
      }
      Element.children[1].addEventListener('click', () => {
        const line = edges.find((x) => x.line && x.line['_id'] === Number(uHref?.match(/\d+/)));

        if (line) {
          setSelectedEdge(line);
        }
      });
    }
  }, [edges]);

  useEffect(() => {
    edges.forEach((edge) => {
      if (edge.line && !hiddenLines.current.includes(edge.line['_id']) && selectedEdge?.line) {
        if (edge.line['_id'] === selectedEdge.line['_id']) edge.line.size = 2;
        else edge.line.size = 1;
      }
    });
    const handleKeyDown = (event: KeyboardEvent) => {
      if (['Backspace', 'Delete'].includes(event.key) && selectedEdge) {
        if (selectedEdge.isTempLine) {
          Alert('Please open the child row and delete it again', 'Severe');
          return;
        }
        deleteEdge(selectedEdge);
        setSelectedEdge(undefined);
      }
    };

    if (selectedEdge) window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedEdge]);

  const repaintEdges = () => {
    //Remove dash line when init
    const tempEdges = [...edges].filter((edge) => !edge.isTempLine);
    tempEdges.forEach((edge) => {
      const startElement = document.getElementById(edge.source + '-source') as HTMLDivElement;
      const endElement = document.getElementById(edge.target + '-target') as HTMLDivElement;
      if (startElement && endElement) {
        edge.line?.setOptions({
          start: startElement,
          end: endElement,
          startSocket: reverse ? 'left' : 'right',
          endSocket: reverse ? 'right' : 'left',
          endPlug: 'arrow1',
          size: 1,
          color: theme.palette.neutralLight[900],
          hide: true,
          dash: edge.isTempLine ? { len: 4, gap: 2 } : false,
        });
      }
    });
    setEdges(tempEdges);
  };

  const clearEdgesLine = () => {
    observerListRef.current.forEach((ax) => ax.disconnect());
    observerListRef.current = [];
    edges.forEach((edge) => {
      edge.line?.hide();
    });
  };

  /// Remove all line when navigate to another page
  useEffect(
    () => () => {
      const svg = document.getElementsByClassName('leader-line');
      for (const [, Element] of Object.entries(svg)) {
        Element.remove();
      }
    },
    []
  );

  return {
    edges: edges,
    nodeConnectedList: nodeConnectedList,
    actions: {
      addEdge,
      resetEdges,
      deleteEdge,
      autoMapping,
      repaintEdges,
      clearEdgesLine,
    },
    mappingRuleType: isAuto ? MappingMappingRuleTypeEnum.AUTO_NAME : MappingMappingRuleTypeEnum.MANUAL,
  };
};

export default useEdges;
