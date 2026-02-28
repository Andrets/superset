import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SupersetClient } from '@superset-ui/core';

type LevelType = 'full' | 'short' | 'custom';

export type ExternalCode = {
  ext_code: string;
  id: number;
  ldesc_ru: string;
  sdesc_ru: string;
};

export type LevelOption = {
  type: LevelType;
  customLevel?: number;
};

export type LastNOptionsType = {
  isChartsLevelOnly: boolean;
  chartLevel: LevelOption;
  selectorLevel: LevelOption;
  constructorLevel: LevelOption;
};

export type ProductGroup = {
  id: number;
  name: string;
  lessThen: number | undefined;
  active: boolean;
  isDefault: boolean;
};

export type ProductGroupOption = {
  groupEnabled: boolean;
  hasChanges: boolean;
  usePeriod?: boolean;
  externalCodeToGroup: ExternalCode | undefined;
  type: 'percent' | 'value';
  groups: ProductGroup[];
};

export type CustomizeStateType = {
  lastNOptions: LastNOptionsType;
  tempLastNOptions: LastNOptionsType;
  externalCodes: ExternalCode[];
  productGroupOptions: ProductGroupOption;
};

const initialLastNConfig: LastNOptionsType = {
  isChartsLevelOnly: true,
  chartLevel: {
    type: 'custom',
    customLevel: 3,
  },
  constructorLevel: {
    type: 'full',
  },
  selectorLevel: {
    type: 'full',
  },
};

const initialProductGroupOptions: ProductGroupOption = {
  groupEnabled: true,
  hasChanges: false,
  externalCodeToGroup: undefined,
  type: 'value',
  usePeriod: false,
  groups: [
    {
      id: 1,
      name: 'Эконом',
      lessThen: 80,
      active: true,
      isDefault: true,
    },
    {
      id: 2,
      name: 'Средний',
      lessThen: 120,
      active: true,
      isDefault: true,
    },
    {
      id: 3,
      name: 'Премиум',
      lessThen: 150,
      active: true,
      isDefault: true,
    },
    {
      id: 4,
      name: 'Супер-Премиум',
      lessThen: 180,
      active: true,
      isDefault: false,
    },
    {
      id: 5,
      name: 'Ультра-Премиум',
      lessThen: 320,
      active: true,
      isDefault: false,
    },
  ],
};

const initialState: CustomizeStateType = {
  lastNOptions: initialLastNConfig,
  tempLastNOptions: initialLastNConfig,
  externalCodes: [],
  productGroupOptions: initialProductGroupOptions,
};

export const getExternalCodes = createAsyncThunk<{
  externalCodes: ExternalCode[];
}>('customize/getExternalCodes', async () => {
  try {
    const res = await SupersetClient.get({
      endpoint: `/api/v1/bi_facts/`,
    });
    const externalCodes = res.json.result;
    return { externalCodes };
  } catch {
    return {
      externalCodes: [],
    };
  }
});

export const customizeSlice = createSlice({
  name: 'customizeSlice',
  initialState,
  reducers: {
    applyConfig: (
      state: CustomizeStateType,
      action: PayloadAction<{
        config: LastNOptionsType;
      }>,
    ) => {
      const { config } = action.payload;
      state.lastNOptions = config;
      state.tempLastNOptions = config;
    },
    applyTempConfig: (state: CustomizeStateType) => {
      state.lastNOptions = state.tempLastNOptions;
    },
    addExternalCodes: (
      state: CustomizeStateType,
      action: PayloadAction<ExternalCode[]>,
    ) => {
      state.externalCodes = action.payload;
    },
    clearTempConfig: (state: CustomizeStateType) => {
      state.tempLastNOptions = initialLastNConfig;
    },
    setProductGroupOptions: (
      state: CustomizeStateType,
      action: PayloadAction<ProductGroupOption>,
    ) => {
      state.productGroupOptions = action.payload;
    },
    toggleOnltChartFlag: (state: CustomizeStateType) => {
      state.tempLastNOptions.isChartsLevelOnly =
        !state.tempLastNOptions.isChartsLevelOnly;
    },
    setGroupOptionsFlag: (state: CustomizeStateType) => {
      state.productGroupOptions.hasChanges = false;
    },
    setShowLastNLevel: (
      state: CustomizeStateType,
      action: PayloadAction<{
        key: Exclude<
          keyof typeof initialState.lastNOptions,
          'isChartsLevelOnly'
        >;
        type: LevelType;
        customLevel?: number;
      }>,
    ) => {
      const { key, type, customLevel } = action.payload;

      state.tempLastNOptions[key] = {
        type,
        customLevel,
      };
    },
  },
  extraReducers: builder => {
    builder.addCase(getExternalCodes.fulfilled, (state, action) => {
      state.externalCodes = action.payload.externalCodes;
      if (Array.isArray(action.payload.externalCodes)) {
          state.productGroupOptions.externalCodeToGroup = action.payload.externalCodes.find(fact=>fact.ext_code==='PE_IND_TM')
      }
    });
  },
});

export const {
  setShowLastNLevel,
  toggleOnltChartFlag,
  applyTempConfig,
  clearTempConfig,
  applyConfig,
  addExternalCodes,
  setProductGroupOptions,
  setGroupOptionsFlag,
} = customizeSlice.actions;
export default customizeSlice.reducer;
