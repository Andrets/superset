/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import React, { useEffect, useState } from 'react';
import { styled, t } from '@superset-ui/core';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { RootState } from 'src/dashboard/types';
import Filter, { FilterProps } from './Filter';

const NativeFilterViewDiv = styled.div``;

const PERIOD_MONTH_RE = /^M (\d{4}) (\d{2}):M (\d{4}) (\d{2})$/;
const PERIOD_WEEK_RE = /^W (\d{4}) (\d{2}):W (\d{4}) (\d{2})$/;
const DATE_DISPLAY_FMT = 'YYYY. MM. DD';

const formatPeriodValue = (value: string | boolean | number | undefined): string | undefined => {
  if (typeof value !== 'string') return undefined;

  const monthMatch = value.match(PERIOD_MONTH_RE);
  if (monthMatch) {
    const [, y1, m1, y2, m2] = monthMatch;
    const from = moment(`${y1}-${m1}-01`).format(DATE_DISPLAY_FMT);
    const to = moment(`${y2}-${m2}-01`).format(DATE_DISPLAY_FMT);
    return `${from} — ${to}`;
  }

  const weekMatch = value.match(PERIOD_WEEK_RE);
  if (weekMatch) {
    const [, y1, w1, y2, w2] = weekMatch;
    const from = moment().isoWeekYear(+y1).isoWeek(+w1).startOf('isoWeek').format(DATE_DISPLAY_FMT);
    const to = moment().isoWeekYear(+y2).isoWeek(+w2).startOf('isoWeek').format(DATE_DISPLAY_FMT);
    return `${from} — ${to}`;
  }

  return undefined;
};

const appendPeriodDate = (label: string, value: any): string => {
  const formatted = formatPeriodValue(value);
  return formatted ? `${label} (${formatted})` : label;
};

const getSelectedOptionLabels = (
  selector?: any,
  selectorKey?: string,
): string | undefined => {
  if (!selector?.isActive) return undefined;

  const options = selector?.initialSelectedOptions;
  if (!options) return undefined;

  const isProductSelector =
    selectorKey === 'product' || selectorKey === 'productAll';
  const isPeriodSelector =
    selectorKey === 'period' || selectorKey === 'comparisonPeriod';
  const field = isProductSelector ? 'title' : 'label';

  if (Array.isArray(options)) {
    const labels = options
      .map((opt: any) => {
        const text = opt?.[field] ?? opt?.label;
        if (!text) return null;
        return isPeriodSelector ? appendPeriodDate(text, opt?.value) : text;
      })
      .filter(Boolean);
    return labels.length > 0 ? labels.join(', ') : undefined;
  }

  const label = options?.[field] ?? options?.label;
  if (!label) return undefined;
  return isPeriodSelector ? appendPeriodDate(label, options?.value) : label;
};

const SelectorLabel = styled.span`
  font-size: 0.9em;
`;

const SelectorName = styled.span`
  font-weight: bold;
  margin-right: 0.5em;
`;

const SelectorList = styled.div`
  & > span:not(:last-child) {
    margin-right: 0.5em;
  }
`;

const selectorConfigs: Array<{
  key: keyof RootState['selectors']['selectors'];
  label: string;
}> = [
  { key: 'market', label: 'Рынок:' },
  { key: 'marketAll', label: '100% Рынок:' },
  { key: 'product', label: 'Продукт:' },
  { key: 'productAll', label: '100% Продукт:' },
  { key: 'period', label: 'Период:' },
  { key: 'comparisonPeriod', label: 'Период сравнения:' },
  { key: 'facts', label: 'Факт:' },
];

const SelectedSelectors: React.FC<{
  selectors: RootState['selectors']['selectors'];
}> = ({ selectors }) => {
  const selectedLabels: React.ReactNode[] = selectorConfigs
    .map(cfg => {
      const selector = selectors?.[cfg.key];
      const value = getSelectedOptionLabels(selector, cfg.key);
      return selector?.showInDashboardLegend && value ? (
        <>
          <SelectorName>{cfg.label}</SelectorName>
          <SelectorLabel>{value}</SelectorLabel>
        </>
      ) : null;
    })
    .filter(Boolean);

  if (!selectedLabels.length) return null;

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{t('Selectors')}</div>
      <SelectorList>
        {selectedLabels.map((item, idx) => (
          <span key={idx}>{item}</span>
        ))}
      </SelectorList>
    </div>
  );
};

const NativeFiltersList: React.FC<{ nativeFilters: any; dataMask: any }> = ({
  nativeFilters,
  dataMask,
}) => {
  const [listFilters, setFilters] = useState<React.JSX.Element[]>([]);

  useEffect(() => {
    const filters: FilterProps[] = [];
    Object.keys(nativeFilters?.filters || {}).forEach(value => {
      filters.push({
        id: value,
        name: nativeFilters?.filters[value].name,
        label:
          nativeFilters?.filters[value]?.filterType !== 'filter_time'
            ? dataMask[value]?.filterState?.label
            : dataMask[value]?.filterState?.value,
        type: nativeFilters?.filters[value].filterType,
        first: true,
        show: nativeFilters?.filters[value]?.showViewFilterControl,
      });
    });

    const listFilter = filters
      .filter(filter => filter?.label && filter?.show)
      .map(filter => (
        <Filter
          id={filter.id}
          name={filter.name}
          key={filter.id}
          label={filter.label}
          type={filter.type}
          first={filter.first}
        />
      ));

    setFilters(listFilter);
  }, [dataMask, nativeFilters]);

  if (!listFilters.length) return null;
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{t('Filters')}</div>
      <div>{listFilters}</div>
    </div>
  );
};

const NativeFilterView = ({ dashboardData }: { dashboardData: any }) => {
  const selectors = useSelector((state: RootState) => state.selectors.selectors);
  const { nativeFilters, dataMask } = dashboardData;

  return (
    <NativeFilterViewDiv>
      <NativeFiltersList nativeFilters={nativeFilters} dataMask={dataMask} />
      <SelectedSelectors selectors={selectors} />
    </NativeFilterViewDiv>
  );
};

export default NativeFilterView;
