import { t } from '@superset-ui/core';
import { groupsApplier } from './groupsUtils';
import { CoordinateKeys } from './types';
import { calculateColumnsValues, calculateFacts } from './dataHelper';
import { calculateColumnsValuesAsync } from './dataHelperAsync';
import {
  adoptDataKeys,
  cleanData,
  findColLabel,
  JOIN_SYMBOL as joinSymbol,
} from './simpleHelpers';
import { pivotByMulti } from './groupHelpers';
import { sortData } from './sortHelpers';

/**
 * Утилита для разбиения работы на части с передачей управления браузеру
 * Позволяет не блокировать UI поток во время обработки больших данных
 */
const yieldToBrowser = (): Promise<void> => {
  return new Promise(resolve => {
    // Используем setTimeout с минимальной задержкой для передачи управления
    setTimeout(resolve, 0);
  });
};

/**
 * Обрабатывает один элемент из result массива
 */
const processResultItem = async (
  item: any,
  index: number,
  formData: any,
  json: any,
  state: any,
  query: any,
  coordinateKeys: CoordinateKeys,
  showLogs: boolean | string,
  dataProcessingChunkSize = 2000,
) => {
  const showGroupsValues = formData?.show_groups_values || false;
  const groupsValuesName = formData?.groups_values_name || 'Значения групп';
  const addInfoColumn = formData?.add_info_column || false;
  const INFO_COLUMN_NAME = 'Значение группировки';

  const queryKeys = [
    ...(showGroupsValues ? [groupsValuesName] : []),
    ...query.queries[index].metrics
      .filter((metric: any) => {
        if (typeof metric === 'object') {
          const dropMetric = metric?.drop;
          return !dropMetric;
        }
        return true;
      })
      .map((metric: any) => metric.label || metric),
    ...query.queries[index].columns.map(
      (column: any) => column.label || column,
    ),
  ];

  // Преобразуем queryKeys в Set для быстрого поиска O(1) вместо O(n)
  const queryKeysSet = new Set(queryKeys);

  // формируем массив лейблов для замены на последних этапах для того чтобы график их прочитал если были заданы кастомные названия
  const resultAdoptedKeys = [
    ...query.queries[index].metrics.map((metric: any) => ({
      label: metric.label || metric,
      name: metric.column?.column_name || metric,
    })),
    ...query.queries[index].columns.map((column: any) => ({
      label: column.label || column,
      name: column.sqlExpression || column,
    })),
  ].filter((item: any) => item.name !== item.label);

  const groupByCols =
    query.queries[index].post_processing?.find(
      (item: any) => item.operation === 'pivot',
    )?.options?.columns || [];

  // Преобразуем groupByCols в Set для быстрого поиска
  const groupByColsSet = new Set(groupByCols);

  const new_coltypes: any[] = [];
  const new_colnames = item.colnames.filter((coltype: any, index: number) => {
    const found = queryKeysSet.has(coltype);
    if (found) {
      new_coltypes.push(item.coltypes[index]);
    }
    return found;
  });

  const new_label_map = Object.entries(item.label_map)
    .filter(([key]) => queryKeysSet.has(key))
    .reduce((acc, [key, value]) => {
      acc[key] = value;
      return acc;
    }, {});

  // Передаем управление браузеру перед тяжелыми вычислениями
  await yieldToBrowser();

  // Используем асинхронную версию для больших массивов (> 50k элементов)
  const dataToProcess = item.virtual_table_data || item.data;
  const isLargeDataset =
    Array.isArray(dataToProcess) && dataToProcess.length > 5000;

  // рассчитываем значения столбцов
  const formedData = isLargeDataset
    ? await calculateColumnsValuesAsync(
        dataToProcess,
        formData,
        item,
        coordinateKeys,
        {
          chunkSize: dataProcessingChunkSize, // Для больших массивов обрабатываем чанками
          yieldEvery: dataProcessingChunkSize, // Передаем управление каждые N элементов
        },
        json.facts_mapping || [],
      )
    : calculateColumnsValues(
        dataToProcess,
        formData,
        item,
        coordinateKeys,
        json.facts_mapping || [],
      );

  if (showLogs) {
    console.log('formed data', formedData);
  }

  // заменяем название периодов на нормaльные
  formedData.forEach((element: any, idx: number) => {
    const [period, periodIdentifier] =
      element[coordinateKeys.period].split(joinSymbol);

    if (period === 'period') {
      formedData[idx] = {
        ...element,
        [coordinateKeys.period]: periodIdentifier
          ? `${t('Period')}${joinSymbol}${periodIdentifier}`
          : `${t('Period')}`,
      };
    } else if (period === 'comparison_period') {
      formedData[idx] = {
        ...element,
        [coordinateKeys.period]: periodIdentifier
          ? `${t('Comparison Period')}${joinSymbol}${periodIdentifier}`
          : `${t('Comparison Period')}`,
      };
    }
  });

  // Передаем управление перед группировкой
  await yieldToBrowser();

  // группируем данные по заданным условиям группировки
  const groupedData =
    formData.useGroups && state.selectors?.groupsEnabled
      ? groupsApplier(
          formedData,
          formData,
          state,
          coordinateKeys,
          json.facts_mapping || [],
          groupByCols,
        )
      : formedData;

  if (showLogs) {
    console.log('grouped data', groupedData);
  }

  // Передаем управление перед расчетом фактов
  await yieldToBrowser();

  // рассчитываем факты для данных
  const factAppliedData = calculateFacts(
    groupedData,
    json.facts_mapping || [],
    state,
  );

  if (showLogs) {
    console.log('fact applied data', factAppliedData);
  }

  console.log('item', query.queries[index]);

  const sortedData = sortData(
    factAppliedData,
    formData,
    coordinateKeys,
    item,
    findColLabel(query.queries[index]),
  );

  // адаптируем названия колонок данных
  const adoptedData = adoptDataKeys(sortedData, resultAdoptedKeys);

  if (showLogs) {
    console.log('adoptedData', adoptedData);
  }

  // оставляем только необходимые для визуализации колонки
  const cleanedData = cleanData(adoptedData, queryKeysSet);

  if (showLogs) {
    console.log('cleaned data', cleanedData);
  }

  // Передаем управление перед добавлением информации о группировке
  await yieldToBrowser();

  // добавляем информацию о группировке
  const infoAddedData = addInfoColumn
    ? (() => {
        // Оптимизация: выносим подготовку данных за пределы map
        const { groups = [] } = state.customizeOptions.productGroupOptions;
        const activeGroups = groups.filter((group: any) => group.active);
        const activeGroupsCount = activeGroups.length;

        // Создаем Map для быстрого поиска группы по имени O(1)
        const groupsMap = new Map<string, any>();
        groups.forEach((group: any, index: number) => {
          if (group.active) {
            groupsMap.set(group.name, { group, index });
          }
        });

        return cleanedData.map((item: any) => {
          const itemGroup = item[coordinateKeys.fulldesc];
          const groupInfo = groupsMap.get(itemGroup);

          if (groupInfo) {
            const { group: foundGroup, index: foundGroupIndex } = groupInfo;
            const fountPrevGroup = groups[foundGroupIndex - 1];
            const isLastGroup = foundGroupIndex === activeGroupsCount - 1;

            return {
              ...item,
              [INFO_COLUMN_NAME]: isLastGroup
                ? `${fountPrevGroup ? `от ${fountPrevGroup.lessThen}` : ''}`
                : `${
                    fountPrevGroup ? `от ${fountPrevGroup.lessThen}` : ''
                  } до ${foundGroup.lessThen}`,
            };
          }
          return item;
        });
      })()
    : cleanedData;

  // Передаем управление перед пивотированием
  await yieldToBrowser();

  // группируем данные по заданным условиям
  const pivotedData = groupByCols.length
    ? sortData(
        pivotByMulti(
          infoAddedData,
          query.queries[index].columns
            .filter((column: any) => {
              const label = column.label || column;
              return !groupByColsSet.has(label);
            })
            .map((column: any) => column.label || column),
          groupByCols,
          query.queries[index].metrics
            .filter(metric => {
              if (typeof metric === 'object') {
                const dropMetric = metric?.drop;
                return !dropMetric;
              }
              return true;
            })
            .map((metric: any) => metric.label || metric),
          {
            aggregations: query.queries[index].metrics.reduce(
              (acc: any, metric: any) => {
                acc[metric.label || metric] = metric.aggregate || 'SUM';
                return acc;
              },
              {},
            ),
          },
        ),
        formData,
        coordinateKeys,
        item,
        findColLabel(query.queries[index]),
      )
    : infoAddedData;

  if (showLogs) {
    console.log('pivoted data', pivotedData);
  }

  return {
    ...item,
    coltypes: addInfoColumn ? [...new_coltypes, 1] : new_coltypes,
    colnames: addInfoColumn
      ? [...new_colnames, INFO_COLUMN_NAME]
      : new_colnames,
    label_map: addInfoColumn
      ? { ...new_label_map, info: INFO_COLUMN_NAME }
      : new_label_map,
    old_label_map: item.label_map,
    data: pivotedData,
  };
};

/**
 * Асинхронная версия factsDataApplier
 * Обрабатывает данные частями, передавая управление браузеру между этапами
 * Это предотвращает блокировку UI во время обработки больших массивов
 * Автоматически использует оптимизированную версию для массивов > 50k элементов
 *
 * @param formData - данные формы
 * @param json - исходные JSON данные
 * @param state - состояние приложения
 * @param query - запрос
 * @param options - опции обработки
 * @param options.chunkSize - размер чанка для обработки (по умолчанию 1 элемент)
 * @param options.yieldEvery - передавать управление браузеру каждые N элементов (по умолчанию 1)
 * @returns Promise с обработанными данными
 */
export const factsDataApplierAsync = async (
  formData: any,
  json: any,
  state: any,
  query: any,
  options: {
    chunkSize?: number;
    yieldEvery?: number;
    dataProcessingChunkSize?: number; // Размер чанка для обработки данных внутри элементов
  } = {},
): Promise<any> => {
  const {
    chunkSize = 1,
    yieldEvery = 1,
    dataProcessingChunkSize = 2000,
  } = options;
  const showLogs = Boolean(localStorage.getItem('facts_show_logs'));

  const coordinateKeys: CoordinateKeys = {
    product: 'prod_tag',
    market: 'mkt_tag',
    period: 'per_name',
    fulldesc: 'fulldesc',
    totalMarket: '_TM',
    totalProduct: '_TP',
    totalProductTotalMarket: '_TP_TM',
    periodIdentifier: 'korus_period_type',
    addedDataIndefier: 'korus_added_data_indefier',
    periodTypes: {
      current: '_CUR',
      previous: '_COMP',
    },
  };

  const result = json.result || [];
  const processedResults: any[] = [];

  // Обрабатываем элементы чанками
  for (let i = 0; i < result.length; i += chunkSize) {
    const chunk = result.slice(i, i + chunkSize);

    // Обрабатываем элементы в чанке параллельно
    const chunkResults = await Promise.all(
      chunk.map((item: any, chunkIndex: number) =>
        processResultItem(
          item,
          i + chunkIndex,
          formData,
          json,
          state,
          query,
          coordinateKeys,
          showLogs,
          dataProcessingChunkSize,
        ),
      ),
    );

    processedResults.push(...chunkResults);

    // Передаем управление браузеру после каждого yieldEvery элемента
    if ((i + chunkSize) % yieldEvery === 0 || i + chunkSize >= result.length) {
      await yieldToBrowser();
    }
  }

  return {
    ...json,
    result: processedResults,
  };
};
