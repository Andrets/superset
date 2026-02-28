import React, { useMemo, useState } from 'react';
import { Checkbox } from 'antd';
import { styled, t } from '@superset-ui/core';
import PivotTableChart from './PivotTableChart';

type AnyProps = any;

export default function CustomPivotTableChart(props: AnyProps) {
  const {
    customPageSize,
    useForProducts,
    useShowNewItems,
    useShowMissingItems,
  } = props as any;

  const [showItems, setShowItems] = useState({
    showNewItems: false,
    showHiddenItems: false,
  });

  const pageSize = useMemo(() => {
    const parsed = parseInt(customPageSize, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 50;
  }, [customPageSize]);

  const newProps = {
    ...props,
    height: props.height - (useForProducts ? 50 : 100),
    showItems,
    useForProducts,
    pageSize,
    useShowNewItems,
    useShowMissingItems,
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {!useForProducts && (
        <div
          style={{
            padding: 4,
            marginLeft: 16,
            height: (() => {
              if (useShowNewItems && useShowMissingItems) return 50;
              if (useShowNewItems || useShowMissingItems) return 25;
              return 0;
            })(),
          }}
        >
          {useShowNewItems && (
            <div style={{ marginBottom: 8 }}>
              <Checkbox
                style={{ marginRight: 8 }}
                onChange={e =>
                  setShowItems({ ...showItems, showNewItems: e.target.checked })
                }
              />
              {t('Show new items')}
            </div>
          )}
          {useShowMissingItems && (
            <div style={{ marginBottom: 8 }}>
              <Checkbox
                style={{ marginRight: 8 }}
                onChange={e =>
                  setShowItems({
                    ...showItems,
                    showHiddenItems: e.target.checked,
                  })
                }
              />
              {t('Show missing items')}
            </div>
          )}
        </div>
      )}
      <div style={{ flex: 1, minHeight: 0 }}>
        <PivotTableChart {...newProps} />
      </div>
    </div>
  );
}
