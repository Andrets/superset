import React from 'react';
import { styled, t } from '@superset-ui/core';

import { useIsRouteActive } from '../../hooks/useIsRouteActive';
import { SelectionSetsSelect } from '../../dashboard/components/nativeFilters/SelectorsBar/SelectorsSet/SelectionSet/SelectionSetSelect';
import { DualSelectionSetSelect } from '../../dashboard/components/nativeFilters/SelectorsBar/SelectorsSet/SelectionSet/DualSelectionSetSelect';
import {
  selectorNamePlural,
  setSelectionMode,
} from '../../dashboard/components/nativeFilters/constants';

const Wrapper = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.gridUnit * 7}px;
  margin-right: ${({ theme }) => theme.gridUnit * 5}px;
`;

const ElementWrapper = styled.div`
  padding-bottom: ${({ theme }) => theme.gridUnit * 0.5}px;
`;

export const SelectionSetsSelection = () => {
  const isWelcomePage = useIsRouteActive('/welcome');

  if (!isWelcomePage) {
    return null;
  }

  return (
    <Wrapper>
      <ElementWrapper>
        <DualSelectionSetSelect
          selectionType={setSelectionMode.market}
          selectionTypeAll={setSelectionMode.marketAll}
          label={t(selectorNamePlural.markets)}
        />
      </ElementWrapper>
      <ElementWrapper>
        <DualSelectionSetSelect
          selectionType={setSelectionMode.product}
          selectionTypeAll={setSelectionMode.productAll}
          label={t(selectorNamePlural.products)}
        />
      </ElementWrapper>
      <ElementWrapper>
        <SelectionSetsSelect
          selectionType={setSelectionMode.period}
          label={t(selectorNamePlural.periods)}
        />
      </ElementWrapper>
    </Wrapper>
  );
};
