import {
  FactColumn,
  FactGroup,
  FactsState,
  SwapData,
} from 'src/dashboard/features/facts/types';
import { ExternalCode } from 'src/dashboard/reducers/customizeSlice';

export const externalCodesApplier = (
  formData: any,
  externalCodes: ExternalCode[],
) => {
  const newFormData = formData;

  const keys = [
    'x',
    'y',
    'size',
    'metric',
    'metrics',
    'metrics_b',
    'percent_metrics',
    'dotted_x_axis',
    'dotted_y_axis',
  ];

  keys.forEach(key => {
    if (newFormData[key]) {
      const isMultiple = Array.isArray(newFormData[key]);
      if (isMultiple) {
        newFormData[key] = newFormData[key].map((item: any) => {
          const column_name = item?.column?.column_name;
          let itemCopy = item;
          if (column_name) {
            itemCopy = {
              ...itemCopy,
              label: inQuotesReplace(
                itemCopy.label,
                externalCodes.find(e => e.ext_code === column_name)?.sdesc_ru ||
                  itemCopy.label,
                true,
              ),
            };
          }
          return itemCopy;
        });
      } else {
        const column_name = newFormData[key]?.column?.column_name;
        if (column_name) {
          newFormData[key] = {
            ...newFormData[key],
            label: inQuotesReplace(
              newFormData[key].label,
              externalCodes.find(e => e.ext_code === column_name)?.sdesc_ru ||
                newFormData[key].label,
              true,
            ),
          };
        }
      }
    }
  });

  return newFormData;
};

export const factsApplier = (formData: any, facts: FactsState) => {
  const { chartSwaps = [] } = facts;

  let newFormData = formData;

  const foundSwap = chartSwaps.find(s => +s.sliceId === formData.slice_id);
  if (foundSwap) {
    const formDataNamesSet = [
      ...new Set(foundSwap.swaps.map(s => s.formDataName)),
    ];

    formDataNamesSet.map(formDataName => {
      const swaps = foundSwap.swaps.filter(
        s => s.formDataName === formDataName && s.selectedSwapId,
      );
      if (swaps.length) {
        newFormData = applySwapHandler(
          newFormData,
          swaps,
          foundSwap.initFormData,
          formDataName || '',
        );
      }
    });

    // foundSwap.swaps.map(swap => {
    //   if (swap.selectedSwapId) {
    //     newFormData = applySwapHandler(
    //       newFormData,
    //       swap,
    //       foundSwap.initFormData,
    //     );
    //   }
    // });
  }

  return newFormData;
};

function inQuotesReplace(
  text: string,
  newValue: string,
  fullReplace?: boolean,
): string {
  // Если строка пустая
  if (!text) {
    return newValue;
  }

  const openIdx = text.indexOf('(');
  const closeIdx = text.indexOf(')');

  // Если есть обе скобки и они в правильном порядке
  if (openIdx !== -1 && closeIdx !== -1 && openIdx < closeIdx) {
    if (fullReplace) {
      return newValue;
    }
    return text.substring(0, openIdx + 1) + newValue + text.substring(closeIdx);
  }

  // Во всех остальных случаях заменяем всю строку
  return newValue;
}

const prepareColumnObject = (
  givenObject: any,
  swapCol: FactColumn,
  formDataName: string,
) => {
  const label = givenObject.column.column_name;

  const result = {
    ...givenObject,
    label: inQuotesReplace(givenObject?.label, swapCol.columnName),
    optionName: `${formDataName}_${swapCol.columnName}`,
    column: {
      ...givenObject.column,
      column_name: swapCol.columnName,
    },
  };

  return result;
};

const applySwapHandler = (
  formData: any,
  swaps: SwapData[],
  initFormData = {},
  formDataName: string,
) => {
  const newFormData = formData;

  const selectedSwaps = swaps
    .map(s =>
      [s.defaultValue, ...s.swapValues].find(v => v.id === s.selectedSwapId),
    )
    .filter(Boolean);

  const swapObjects = selectedSwaps
    .map(s => (s.columnName ? [s] : s.swapCols))
    .flat();

  if (selectedSwaps.length && formDataName && newFormData[formDataName]) {
    const isArray = Array.isArray(newFormData[formDataName]);

    if (isArray) {
      const isStringArray = newFormData[formDataName].every(
        (e: any) => typeof e === 'string',
      );

      const swapColumnNames = swaps
        .map(s =>
          s.group
            ? (s.defaultValue as FactGroup).swapCols.map(c => c.columnName)
            : [(s.defaultValue as FactColumn).columnName],
        )
        .flat();

      if (isStringArray) {
        const filteredArray = (
          initFormData[formDataName] || newFormData[formDataName]
        ).filter(c => !swapColumnNames.includes(c));

        newFormData[formDataName] = [
          ...filteredArray,
          ...swapObjects.map(c => c.columnName),
        ];
      } else if (typeof newFormData[formDataName]?.[0] === 'object') {
        const filteredArray = (
          initFormData[formDataName] || newFormData[formDataName]
        ).filter(c => !swapColumnNames.includes(c.column.column_name));

        newFormData[formDataName] = [
          ...filteredArray,
          ...swapObjects.map(c =>
            prepareColumnObject(
              newFormData[formDataName as string][0],
              c,
              formDataName,
            ),
          ),
        ];
      }
    } else if (swaps.length === 1 && !swaps[0]?.group) {
      const selectedSwapSingle = selectedSwaps[0] as FactColumn;
      const isString = typeof newFormData[formDataName] === 'string';
      if (isString) {
        newFormData[formDataName] = selectedSwapSingle.columnName;
      } else if (newFormData[formDataName].column) {
        newFormData[formDataName] = prepareColumnObject(
          newFormData[formDataName],
          selectedSwapSingle,
          formDataName,
        );
      }
    }

    return newFormData;
  }
  return newFormData;
};

export const mockColsApplier = (formData: any, mockCols: any[]) => {
  const newFormData = formData;
  const filteredMockCols = mockCols.filter(col => {
    const colValue = formData[col.formDataName];
    if (colValue) {
      const isArray = Array.isArray(colValue);
      if (isArray) {
        return colValue.some(c => {
          const isString = typeof c === 'string';
          if (isString) {
            return c === col.column_name;
          }
          return c.column.column_name === col.column_name;
        });
      }
      if (typeof colValue === 'string') {
        return colValue === col.column_name;
      }
      return colValue.column.column_name === col.column_name;
    }

    return false;
  });

  return { ...newFormData, mockCols: filteredMockCols };
};
