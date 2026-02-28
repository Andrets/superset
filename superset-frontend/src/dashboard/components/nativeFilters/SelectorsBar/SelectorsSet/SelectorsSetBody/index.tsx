import React, { useCallback, useEffect, useState } from 'react';
import { styled, t, useTheme } from '@superset-ui/core';
import { Divider as AntdDivider, message } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import ControlPanel from './ui/ControlPanel';
import SearchBar from './ui/SearchBar';
import SetItem from './ui/SetItem';
import NewSetInput from './ui/NewSetInput';
import { ShareType } from '../constants';
import NotFound from './ui/NotFound';
import {
  CreateSelectorsSet,
  SelectionModeType,
  ShareTypeValue,
  UpdateSelectorsSet,
  UserSelectorsSet,
} from '../types';
import {
  checkIsExternalUser,
  createSelectionSet,
  createSet,
  deleteSelectionSets,
  deleteSets,
  getAllSets,
  getSelectionSets,
  getSelectionSetValue,
  getSetValue,
  shareSelectionSetAll,
  shareSelectionSetInternal,
  shareSetAll,
  shareSetInternal,
  unshareSelectionSetAll,
  unshareSelectionSetInternal,
  unshareSetAll,
  unshareSetInternal,
  updateSelectionSet,
  updateSet,
} from '../api/selectorsSetApi';
import { RootState } from '../../../../../types';
import AllSetLoading from './ui/AllSetLoading';
import SpinLoader from './ui/SpinLoader';
import { UserWithPermissionsAndRoles } from '../../../../../../types/bootstrapTypes';
import { InitialState } from '../../../../../features/selectors/types';
import {
  buildChosenHierarchyObject,
  configureSelectorsValuesObject,
  ensureSelectedOptions,
  getAvailableSavedMarketAllOption,
  getAvailableSavedMarketOption,
  getSelectionFirstOptions,
  isCustomPeriodAvailable,
  processDynamicProducts,
  saveSelectors,
} from '../../../FilterBar/utils';
import { updateSelectorByKey } from '../../../../../features/selectors/selectorsSlice';
import {
  periodGranularity,
  selectionTypeMap,
  selectorName,
  selectorNamePlural,
  selectorSingleToPluralMap,
  setSelectionMode,
} from '../../../constants';
import { checkDefaultPeriodAvailability } from '../../SelectorModals/utils';
import { triggerQuery } from '../../../../../../components/Chart/chartAction';
import { findPermission } from '../../../../../../utils/findPermission';
import SelectionNotFound from '../SelectionSet/SelectionNotFound';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: start;
  gap: ${({ theme }) => theme.gridUnit * 2}px;
  margin-top: ${({ theme }) => -theme.gridUnit}px;
`;

const Divider = styled(AntdDivider)`
  border-color: ${({ theme }) => theme.colors.grayscale.light2};
  margin: 0;
  &.ant-divider-plain {
    border-color: ${({ theme }) => theme.colors.grayscale.light2};
    margin: 0;
  }
  & span {
    font-size: ${({ theme }) => theme.typography.sizes.s}px;
  }
`;

const SelectorsSetBody = ({ mode }: { mode: SelectionModeType }) => {
  const [mySets, setMySets] = useState<UserSelectorsSet[]>([]);
  const [sharedSets, setSharedSets] = useState<UserSelectorsSet[]>([]);
  const [canCreate, setCanCreate] = useState<boolean>(false);
  const [createdCount, setCreatedCount] = useState<number>(0);
  const [limit, setLimit] = useState<number>(0);
  const [isExternalUser, setIsExternalUser] = useState(false);
  const [addMode, setAddMode] = useState(false);
  const [selectedSets, setSelectedSets] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [allLoading, setAllLoading] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [renameMode, setRenameMode] = useState<number | null>(null);

  const theme = useTheme();
  const dispatch = useDispatch();

  const isSelectionMode = mode !== setSelectionMode.all;

  const { roles } = useSelector<any, UserWithPermissionsAndRoles>(
    state => state.user,
  );
  const dashboardId = useSelector<any, number>(
    ({ dashboardInfo }) => dashboardInfo?.id,
  );
  const {
    orders: { selectedValue: order },
    companies: { selectedValue: company },
  } = useSelector((state: RootState) => state.orders);

  const user: UserWithPermissionsAndRoles = useSelector<
    RootState,
    UserWithPermissionsAndRoles
  >(state => state.user);

  const charts = useSelector(state => state.charts);
  const chartsIds = Object.keys(charts);

  const { selectors }: InitialState = useSelector(
    (state: RootState) => state.selectors,
  );
  const { chartSwaps, groupSwaps, useGroupSwaps } = useSelector(
    (state: RootState) => state.facts,
  );
  const { lastNOptions } = useSelector(
    (state: RootState) => state.customizeOptions,
  );

  const canEditSets = findPermission(
    'can_edit_selectors_set',
    'UserSelectorList',
    roles,
  );

  const canEditSelections = findPermission(
    'can_edit_custom_selectors',
    'UserCustomSelectorList',
    roles,
  );

  const canEdit = isSelectionMode ? canEditSelections : canEditSets;

  const filteredMySets = mySets.filter(set =>
    set.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const filteredSharedSets = sharedSets.filter(set =>
    set.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const mySetNames = mySets.map(set => set.name);

  const showNewSetInput = () => {
    setAddMode(true);
  };
  const hideNewSetInput = () => {
    setAddMode(false);
  };

  const handleSetSelection = useCallback(
    (setId: number, selected: boolean) => {
      const newSelection = selected
        ? [...selectedSets, setId]
        : selectedSets.filter(id => id !== setId);
      setSelectedSets(newSelection);
    },
    [selectedSets],
  );

  const handleSelectAll = useCallback(
    (checked: boolean) => {
      if (checked) {
        setSelectedSets(filteredMySets.map(set => set.id));
      } else {
        setSelectedSets([]);
      }
    },
    [filteredMySets],
  );

  const showRenameInput = (setId: number) => {
    setRenameMode(setId);
  };

  const hideRenameInput = () => {
    setRenameMode(null);
  };

  const fetchSets = useCallback(async () => {
    const { mySets, sharedSets, canCreate, limit, createdCount } =
      isSelectionMode
        ? await getSelectionSets(
            company?.id as number,
            order?.id as number,
            selectionTypeMap[mode],
          )
        : await getAllSets(
            dashboardId,
            company?.id as number,
            order?.id as number,
          );
    setMySets(mySets);
    setSharedSets(sharedSets);
    setCanCreate(canCreate);
    setCreatedCount(createdCount);
    setLimit(limit);
  }, [dashboardId, company, order, mode]);

  const fetchIsExternalUser = useCallback(async () => {
    const { is_external: isExternal } = await checkIsExternalUser();
    setIsExternalUser(isExternal);
  }, []);

  const applySet = async (selectorsValue: any) => {
    try {
      const selectorsToApply = Object.entries(selectors)
        .filter(([_, selector]) => selector.isActive)
        .map(([key, _]) => key);

      const setData = Object.fromEntries(
        Object.entries(selectorsValue).filter(([key, _]) =>
          selectorsToApply.includes(key),
        ),
      );

      if (setData.market) {
        const {
          availableStorageSelected: setSelected,
          availableStorageOptions: setOptions,
          canUseLocalStorageData: canUseSetData,
        } = getAvailableSavedMarketOption(
          setData.market,
          selectors.market.rawDictOptions,
        );
        if (canUseSetData) {
          dispatch(
            updateSelectorByKey({
              key: 'market',
              updates: {
                options: setOptions.slice(
                  0,
                  selectors.market?.constructorQuantity || 10,
                ),
                selectedOptions: setSelected.slice(
                  0,
                  selectors.market?.dashboardQuantity || 1,
                ),
                initialSelectedOptions: setSelected.slice(
                  0,
                  selectors.market?.dashboardQuantity || 1,
                ),
              },
            }),
          );
        }
      }

      if (setData.marketAll) {
        const {
          availableStorageOptions: setOptions,
          canUseLocalStorageData: canUseSetData,
          storageSelected: setSelected,
        } = getAvailableSavedMarketAllOption(
          setData.marketAll,
          selectors.marketAll.rawDictOptions,
        );
        if (canUseSetData) {
          dispatch(
            updateSelectorByKey({
              key: 'marketAll',
              updates: {
                options: setOptions,
                selectedOptions: setSelected,
                initialSelectedOptions: setSelected,
              },
            }),
          );
        }
      }

      if (setData.product) {
        dispatch(
          updateSelectorByKey({
            key: 'product',
            updates: {
              isLoading: true,
            },
          }),
        );

        const setOptions = setData.product?.values || [];
        const setSelected = setData.product?.selectedValue
          ? Array.isArray(setData.product?.selectedValue)
            ? setData.product?.selectedValue
            : [setData.product?.selectedValue]
          : [];
        const canUseSetData = setOptions.length > 0 && setSelected?.length > 0;
        const { dashboardQuantity, constructorQuantity, chosenHierarchy } =
          selectors.product;

        let resultOptions;
        if (canUseSetData) {
          resultOptions = await processDynamicProducts(
            setOptions.slice(0, constructorQuantity),
            constructorQuantity as number,
          );
          dispatch(
            updateSelectorByKey({
              key: 'product',
              updates: {
                isLoading: false,
                selectedOptions: setSelected.slice(0, dashboardQuantity),
                initialSelectedOptions: setSelected.slice(0, dashboardQuantity),
                chosenHierarchy: {
                  ...chosenHierarchy,
                  ...buildChosenHierarchyObject(resultOptions),
                },
                options: resultOptions,
              },
            }),
          );
        }
      }

      if (setData.productAll) {
        dispatch(
          updateSelectorByKey({
            key: 'productAll',
            updates: {
              isLoading: true,
            },
          }),
        );
        const setOptions = setData.productAll?.values || [];
        const setSelected = setData.productAll?.selectedValue;
        const canUseSetData = setOptions.length > 0 && setSelected;

        if (canUseSetData) {
          const resultOptions = await processDynamicProducts(setOptions);

          dispatch(
            updateSelectorByKey({
              key: 'productAll',
              updates: {
                isLoading: false,
                selectedOptions: setSelected,
                initialSelectedOptions: setSelected,
                chosenHierarchy: {
                  ...selectors.productAll?.chosenHierarchy,
                  ...buildChosenHierarchyObject(resultOptions),
                },
                options: resultOptions,
              },
            }),
          );
        }
      }

      if (setData.period) {
        const { availablePeriods, periodType, options } = selectors?.period;
        const setOptions = setData.period?.values;
        const availableSetOptions = setOptions?.filter(option =>
          isCustomPeriodAvailable(
            (option?.value as string) || '',
            availablePeriods || [],
            periodType as string,
          ),
        );
        const joinedOptions = [...options, ...(availableSetOptions ?? [])];

        const setSelected = joinedOptions.find(
          option =>
            !option.isNotActive &&
            option.value === setData.period?.selectedValue?.value,
        );
        if (setSelected) {
          dispatch(
            updateSelectorByKey({
              key: 'period',
              updates: {
                options: joinedOptions,
                selectedOptions: setSelected,
                initialSelectedOptions: setSelected,
                isValueCustom: setSelected.isCustom,
              },
            }),
          );
        }
      }
      if (setData.comparisonPeriod) {
        const { availablePeriods, periodType } = selectors.period;
        const { dictOptions } = selectors.comparisonPeriod;
        const dictionary = structuredClone(dictOptions);

        const localStorageDictionary = setData.comparisonPeriod?.dictionary;

        localStorageDictionary?.forEach(entity => {
          if (dictionary[entity.period]) {
            const availableOptions = entity.comparisons.filter(option =>
              isCustomPeriodAvailable(
                option.value as string,
                availablePeriods,
                periodType,
              ),
            );
            dictionary[entity.period].push(...availableOptions);
          } else if (
            isCustomPeriodAvailable(entity.period, availablePeriods, periodType)
          ) {
            const availableOptions = entity.comparisons.filter(option =>
              isCustomPeriodAvailable(
                option.value as string,
                availablePeriods,
                periodType,
              ),
            );
            availableOptions.unshift(
              {
                value: 'analogous_period_last_year',
                label: 'Аналогичный период прошлого года',
                isNotActive: !checkDefaultPeriodAvailability(
                  availablePeriods,
                  periodType === periodGranularity.week,
                  entity.period,
                  'analogous_period_last_year',
                ),
              },
              {
                value: 'previous_period',
                label: 'Предыдущий период',
                isNotActive: !checkDefaultPeriodAvailability(
                  availablePeriods,
                  periodType === periodGranularity.week,
                  entity.period,
                  'previous_period',
                ),
              },
            );
            dictionary[entity.period] = availableOptions;
          }
        });

        const options = dictionary[setData.period?.selectedValue?.value] || [];

        const storageSelectedOption = options?.find(
          option =>
            !option.isNotActive &&
            option.value === setData.comparisonPeriod?.selectedValue?.value,
        );

        if (storageSelectedOption) {
          dispatch(
            updateSelectorByKey({
              key: 'comparisonPeriod',
              updates: {
                dictOptions: dictionary,
                options: options || [],
                selectedOptions: storageSelectedOption,
                initialSelectedOptions: storageSelectedOption,
                isValueCustom: storageSelectedOption?.isCustom,
              },
            }),
          );
        }
      }

      chartsIds.forEach(id => {
        dispatch(triggerQuery(true, id));
      });

      saveSelectors(
        selectors,
        chartSwaps,
        groupSwaps,
        useGroupSwaps,
        lastNOptions,
        user?.userId,
        dashboardId,
        order?.id,
        company?.id,
      );
    } catch (err) {
      message.warning(t('Failed to apply set'));
    }
  };

  const applySetSelection = async (selectorsValue: any) => {
    try {
      const selectorsToApply = [
        mode,
        ...(mode === setSelectionMode.period ? ['comparisonPeriod'] : []),
      ];

      const setData = Object.fromEntries(
        Object.entries(selectorsValue).filter(([key, _]) =>
          selectorsToApply.includes(key),
        ),
      );

      if (setData.market) {
        const {
          availableStorageSelected: setSelected,
          availableStorageOptions: setOptions,
        } = getAvailableSavedMarketOption(
          setData.market,
          selectors.market.rawDictOptions,
        );
        const selectedOptions = setSelected.slice(
          0,
          selectors.market?.dashboardQuantity || 1,
        );
        ensureSelectedOptions(selectedOptions, selectorName.market);
        dispatch(
          updateSelectorByKey({
            key: 'market',
            updates: {
              options: setOptions.slice(
                0,
                selectors.market?.constructorQuantity || 10,
              ),
              selectedOptions,
            },
          }),
        );
      }

      if (setData.marketAll) {
        const {
          availableStorageOptions: setOptions,
          storageSelected: setSelected,
        } = getAvailableSavedMarketAllOption(
          setData.marketAll,
          selectors.marketAll.rawDictOptions,
        );
        ensureSelectedOptions(setSelected, selectorName.marketAll);
        dispatch(
          updateSelectorByKey({
            key: 'marketAll',
            updates: {
              options: setOptions,
              selectedOptions: setSelected,
            },
          }),
        );
      }

      if (setData.product) {
        dispatch(
          updateSelectorByKey({
            key: 'product',
            updates: {
              isLoading: true,
            },
          }),
        );

        const setOptions = setData.product?.values || [];
        const setSelected = setData.product?.selectedValue
          ? Array.isArray(setData.product?.selectedValue)
            ? setData.product?.selectedValue
            : [setData.product?.selectedValue]
          : [];
        const { dashboardQuantity, constructorQuantity, chosenHierarchy } =
          selectors.product;
        const selectedOptions = (setSelected || []).slice(0, dashboardQuantity);
        ensureSelectedOptions(selectedOptions, selectorName.product);

        const resultOptions = await processDynamicProducts(
          setOptions.slice(0, constructorQuantity),
          constructorQuantity as number,
        );

        dispatch(
          updateSelectorByKey({
            key: 'product',
            updates: {
              isLoading: false,
              selectedOptions,
              chosenHierarchy: {
                ...chosenHierarchy,
                ...buildChosenHierarchyObject(resultOptions),
              },
              options: resultOptions,
            },
          }),
        );
      }

      if (setData.productAll) {
        dispatch(
          updateSelectorByKey({
            key: 'productAll',
            updates: {
              isLoading: true,
            },
          }),
        );
        const setOptions = setData.productAll?.values || [];
        const setSelected = setData.productAll?.selectedValue;
        ensureSelectedOptions(setSelected, selectorName.productAll);

        const resultOptions = await processDynamicProducts(setOptions);

        dispatch(
          updateSelectorByKey({
            key: 'productAll',
            updates: {
              isLoading: false,
              selectedOptions: setSelected,
              chosenHierarchy: {
                ...selectors.productAll?.chosenHierarchy,
                ...buildChosenHierarchyObject(resultOptions),
              },
              options: resultOptions,
            },
          }),
        );
      }

      if (setData.period) {
        const { availablePeriods, periodType, options } = selectors?.period;
        const setOptions = setData.period?.values;
        const availableSetOptions = setOptions?.filter(option =>
          isCustomPeriodAvailable(
            (option?.value as string) || '',
            availablePeriods || [],
            periodType as string,
          ),
        );
        const joinedOptions = [...options, ...(availableSetOptions ?? [])];

        const setSelected = joinedOptions.find(
          option =>
            !option.isNotActive &&
            option.value === setData.period?.selectedValue?.value,
        );
        ensureSelectedOptions(setSelected, selectorName.period);
        dispatch(
          updateSelectorByKey({
            key: 'period',
            updates: {
              options: joinedOptions,
              selectedOptions: setSelected,
              isValueCustom: setSelected.isCustom,
            },
          }),
        );
      }
      if (setData.comparisonPeriod) {
        const { availablePeriods, periodType } = selectors.period;
        const { dictOptions } = selectors.comparisonPeriod;
        const dictionary = structuredClone(dictOptions);

        const localStorageDictionary = setData.comparisonPeriod?.dictionary;

        localStorageDictionary?.forEach(entity => {
          if (dictionary[entity.period]) {
            const availableOptions = entity.comparisons.filter(option =>
              isCustomPeriodAvailable(
                option.value as string,
                availablePeriods,
                periodType,
              ),
            );
            dictionary[entity.period].push(...availableOptions);
          } else if (
            isCustomPeriodAvailable(entity.period, availablePeriods, periodType)
          ) {
            const availableOptions = entity.comparisons.filter(option =>
              isCustomPeriodAvailable(
                option.value as string,
                availablePeriods,
                periodType,
              ),
            );
            availableOptions.unshift(
              {
                value: 'analogous_period_last_year',
                label: 'Аналогичный период прошлого года',
                isNotActive: !checkDefaultPeriodAvailability(
                  availablePeriods,
                  periodType === periodGranularity.week,
                  entity.period,
                  'analogous_period_last_year',
                ),
              },
              {
                value: 'previous_period',
                label: 'Предыдущий период',
                isNotActive: !checkDefaultPeriodAvailability(
                  availablePeriods,
                  periodType === periodGranularity.week,
                  entity.period,
                  'previous_period',
                ),
              },
            );
            dictionary[entity.period] = availableOptions;
          }
        });

        const options = dictionary[setData.period?.selectedValue?.value];

        const storageSelectedOption = options?.find(
          option =>
            !option.isNotActive &&
            option.value === setData.comparisonPeriod?.selectedValue?.value,
        );
        ensureSelectedOptions(
          storageSelectedOption,
          selectorName.comparisonPeriod,
        );
        dispatch(
          updateSelectorByKey({
            key: 'comparisonPeriod',
            updates: {
              dictOptions: dictionary,
              options: options || [],
              selectedOptions: storageSelectedOption,
              isValueCustom: storageSelectedOption?.isCustom,
            },
          }),
        );
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error && err.name === 'Selected options missing'
          ? err.message
          : t('Failed to apply saved selection');

      message.warning(errorMessage);
    }
  };

  const handleApply = async (id: number) => {
    if (isSelectionMode) {
      try {
        const { selectorsValue } = await getSelectionSetValue(id);
        applySetSelection(selectorsValue);
      } catch (err) {
        message.warning(t('Failed to load saved selection value'));
      }
    } else {
      try {
        const { selectorsValue } = await getSetValue(id);
        applySet(selectorsValue);
      } catch (err) {
        message.warning(t('Failed to load set selectors value'));
      }
    }
  };

  const handleCreate = useCallback(
    async (name: string, copiedSelectorsValue?: any) => {
      if (!canCreate) {
        message.warning({
          content: `${t(
            isSelectionMode
              ? 'The maximum number of saved selections for the company has been exceeded.'
              : 'The maximum number of favourite sets for the company has been exceeded.',
          )} ${t('To continue, delete at least')} ${createdCount - limit + 1}`,
          duration: 5,
        });
        return;
      }

      const selectorsToValidate = isSelectionMode
        ? [
            mode,
            ...(mode === setSelectionMode.period ? ['comparisonPeriod'] : []),
          ]
        : Object.keys(selectors).filter(item => item !== 'facts');
      if (
        selectorsToValidate.some(
          selectorKey =>
            selectors[selectorKey]?.isActive &&
            (selectors[selectorKey].selectedOptions?.length === 0 ||
              !selectors[selectorKey].selectedOptions),
        )
      ) {
        message.warning({
          content: t('All saved selectors must have selected values'),
          duration: 3,
        });
        return;
      }
      setLoading(true);
      try {
        let currentSelectorsValue;
        if (!copiedSelectorsValue) {
          currentSelectorsValue = configureSelectorsValuesObject({
            selectors,
            selectionMode: isSelectionMode ? mode : undefined,
            groupSwaps,
            useGroupSwaps,
            chartSwaps,
          });
        }
        const newSetData: CreateSelectorsSet = {
          name,
          company_id: company?.id as number,
          order_id: order?.id as number,
          ...(isSelectionMode
            ? { value_type: selectionTypeMap[mode] }
            : { dashboard_id: dashboardId }),
          selectors_value: copiedSelectorsValue || currentSelectorsValue,
        };

        if (isSelectionMode) {
          await createSelectionSet(newSetData);
        } else {
          await createSet(newSetData);
        }
        await fetchSets();
      } catch (err) {
        message.warning(
          t(
            isSelectionMode
              ? 'Failed to create selection'
              : 'Failed to create set',
          ),
        );
      } finally {
        setLoading(false);
      }
    },
    [
      company,
      order,
      dashboardId,
      fetchSets,
      selectors,
      canCreate,
      createdCount,
      limit,
      mode,
    ],
  );

  const handleCopy = useCallback(
    async (title: string, itemId: number) => {
      if (!canCreate) {
        message.warning({
          content: `${t(
            isSelectionMode
              ? 'The maximum number of saved selections for the company has been exceeded.'
              : 'The maximum number of favourite sets for the company has been exceeded.',
          )} ${t('To continue, delete at least')} ${createdCount - limit + 1}`,
          duration: 5,
        });
        return;
      }
      let newName = `${title}_copy`;
      const existingNames = mySets.map(set => set.name);

      if (existingNames.includes(newName)) {
        let counter = 2;
        const regName = newName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const pattern = new RegExp(`^${regName}\\((\\d+)\\)$`);

        existingNames.forEach(name => {
          const match = name.match(pattern);
          if (match) {
            const num = parseInt(match[1], 10);
            if (num >= counter) {
              counter = num + 1;
            }
          }
        });

        newName = `${newName}(${counter})`;
      }

      try {
        const { selectorsValue: copiedSelectorsValue } = isSelectionMode
          ? await getSelectionSetValue(itemId)
          : await getSetValue(itemId);

        await handleCreate(newName, copiedSelectorsValue);
      } catch (err) {
        message.warning(
          t(
            isSelectionMode
              ? 'Failed to load saved selection value'
              : 'Failed to load set selectors value',
          ),
        );
      }
    },
    [mySets, handleCreate, canCreate, createdCount, limit, isSelectionMode],
  );

  const handleUpdate = useCallback(
    async (
      id: number,
      updateSelectorsValue: {
        name?: string;
        selectors_value?: any;
      },
    ) => {
      setLoading(true);
      try {
        const newSetData: UpdateSelectorsSet = Object.fromEntries(
          Object.entries(updateSelectorsValue).filter(
            ([, value]) => value !== undefined && value !== null,
          ),
        );

        if (isSelectionMode) {
          await updateSelectionSet(id, newSetData);
        } else {
          await updateSet(id, newSetData);
        }

        await fetchSets();
      } catch (err) {
        message.warning(
          t(
            isSelectionMode
              ? 'Failed to update selection'
              : 'Failed to update set',
          ),
        );
      } finally {
        setLoading(false);
      }
    },
    [fetchSets, mode],
  );

  const handleShare = useCallback(
    async (ids: number[], type: ShareTypeValue) => {
      setLoading(true);
      try {
        if (type === ShareType.ALL) {
          if (isSelectionMode) {
            await shareSelectionSetAll(ids);
          } else {
            await shareSetAll(ids);
          }
        }

        if (type === ShareType.INTERNAL) {
          if (isSelectionMode) {
            await shareSelectionSetInternal(ids);
          } else {
            await shareSetInternal(ids);
          }
        }
        await fetchSets();
      } catch (err) {
        message.warning(
          t(
            isSelectionMode
              ? 'Failed to share selection'
              : 'Failed to share set',
          ),
        );
      } finally {
        setLoading(false);
      }
    },
    [fetchSets, mode],
  );

  const handleUnshare = useCallback(
    async (ids: number[], isSharedAll: boolean, isSharedInt: boolean) => {
      setLoading(true);
      try {
        if (isSharedAll) {
          if (isSelectionMode) {
            await unshareSelectionSetAll(ids);
          } else {
            await unshareSetAll(ids);
          }
        }
        if (isSharedInt) {
          if (isSelectionMode) {
            await unshareSelectionSetInternal(ids);
          } else {
            await unshareSetInternal(ids);
          }
        }
        await fetchSets();
      } catch (err) {
        message.warning(t('Failed to unshare set'));
      } finally {
        setLoading(false);
      }
    },
    [fetchSets, mode],
  );

  const handleDelete = useCallback(
    async (ids: number[]) => {
      setLoading(true);
      try {
        if (isSelectionMode) {
          await deleteSelectionSets(ids);
        } else {
          await deleteSets(ids);
        }
        await fetchSets();
      } catch (err) {
        message.warning(
          t(
            isSelectionMode
              ? 'Failed to delete selection'
              : 'Failed to delete set',
          ),
        );
      } finally {
        setLoading(false);
      }
    },
    [fetchSets, mode],
  );

  const saveNewSet = async (name: string) => {
    await handleCreate(name);
    hideNewSetInput();
  };

  const saveRenamedSet = async (id: number, newName: string) => {
    await handleUpdate(id, { name: newName });
    hideRenameInput();
  };

  const overwriteCurrentSet = async (id: number) => {
    const currentSelectorsValue = configureSelectorsValuesObject({
      selectors,
      selectionMode: isSelectionMode ? mode : undefined,
      groupSwaps,
      useGroupSwaps,
      chartSwaps,
    });
    await handleUpdate(id, { selectors_value: currentSelectorsValue });
  };

  const saveShared = async (title: string, id: number) => {
    try {
      const { selectorsValue } = isSelectionMode
        ? await getSelectionSetValue(id)
        : await getSetValue(id);
      await handleCreate(title, selectorsValue);
    } catch (err) {
      message.warning(
        t(
          isSelectionMode
            ? 'Failed to load saved selection value'
            : 'Failed to load set selectors value',
        ),
      );
    }
  };

  useEffect(() => {
    const fetch = async () => {
      setMySets([]);
      setSharedSets([]);
      setSelectedSets([]);
      setSearchTerm('');
      setAllLoading(true);
      await fetchSets();
      await fetchIsExternalUser();
      setAllLoading(false);
    };
    fetch();
  }, [mode]);

  useEffect(() => {
    setSelectedSets(prev =>
      prev.filter(id => filteredMySets.findIndex(set => set.id === id) > -1),
    );
  }, [searchTerm]);

  return (
    <Wrapper>
      {canEdit && <Divider />}
      {canEdit && (
        <ControlPanel
          createAction={showNewSetInput}
          shareAction={shareType => {
            handleShare(selectedSets, shareType);
            setSelectedSets([]);
          }}
          deleteAction={() => {
            handleDelete(selectedSets);
            setSelectedSets([]);
          }}
          canCreate={canCreate}
          selectedSets={selectedSets}
          isExternalUser={isExternalUser}
          createdCount={createdCount}
          limit={limit}
          isSelectionMode={isSelectionMode}
        />
      )}
      <Divider style={{ marginBottom: `${theme.gridUnit * 2}px` }} />
      <SearchBar
        canEdit={canEdit}
        onChange={handleSelectAll}
        query={searchTerm}
        setQuery={setSearchTerm}
        selectedSets={selectedSets}
        filteredSets={filteredMySets}
      />
      {isSelectionMode ? (
        <Divider plain style={{ textTransform: 'uppercase' }}>
          {`${t('My saved')} ${t(
            selectorNamePlural[selectorSingleToPluralMap[mode]],
          )}`}
        </Divider>
      ) : (
        <Divider plain style={{ textTransform: 'uppercase' }}>
          {t('My sets')}
        </Divider>
      )}
      {loading && <SpinLoader />}
      {allLoading && mySets.length === 0 && <AllSetLoading />}
      {addMode && (
        <NewSetInput
          isSelectionMode={isSelectionMode}
          onSave={saveNewSet}
          onDelete={hideNewSetInput}
          mySets={mySets}
        />
      )}
      {!allLoading &&
        filteredMySets.length === 0 &&
        (isSelectionMode ? <SelectionNotFound /> : <NotFound />)}
      {filteredMySets.map(set =>
        renameMode === set.id ? (
          <NewSetInput
            key={set.id}
            isSelectionMode={isSelectionMode}
            onSave={newName => {
              saveRenamedSet(set.id, newName);
            }}
            onDelete={hideRenameInput}
            mySets={mySets}
            initialName={set.name}
          />
        ) : (
          <SetItem
            key={set.id}
            canEdit={canEdit}
            id={set.id}
            title={set.name}
            isMine={set.is_mine}
            searchTerm={searchTerm}
            handleSelect={handleSetSelection}
            selectedSets={selectedSets}
            isExternalUser={isExternalUser}
            isSelectionMode={isSelectionMode}
            firstOptions={getSelectionFirstOptions(
              set.values_preview,
              set.value_count,
              mode,
            )}
            isShared={set.is_shared || set.is_shared_internal}
            onApply={() => handleApply(set.id)}
            onRename={() => showRenameInput(set.id)}
            onCopy={() => handleCopy(set.name, set.id)}
            onOverwrite={() => overwriteCurrentSet(set.id)}
            onShare={shareType => handleShare([set.id], shareType)}
            onUnshare={() =>
              handleUnshare([set.id], !!set.is_shared, !!set.is_shared_internal)
            }
            onDelete={() => handleDelete([set.id])}
          />
        ),
      )}
      {isSelectionMode ? (
        <Divider plain style={{ textTransform: 'uppercase' }}>
          {`${t('Common saved')} ${t(
            selectorNamePlural[selectorSingleToPluralMap[mode]],
          )}`}
        </Divider>
      ) : (
        <Divider plain style={{ textTransform: 'uppercase' }}>
          {t('Common sets')}
        </Divider>
      )}
      {!allLoading &&
        filteredSharedSets.length === 0 &&
        (isSelectionMode ? <SelectionNotFound /> : <NotFound />)}
      {filteredSharedSets.map(set => (
        <SetItem
          key={set.id}
          canEdit={canEdit}
          id={set.id}
          author={set.owner_username}
          showAuthor={mySetNames.includes(set.name)}
          title={set.name}
          isMine={set.is_mine}
          searchTerm={searchTerm}
          isSelectionMode={isSelectionMode}
          firstOptions={getSelectionFirstOptions(
            set.values_preview,
            set.value_count,
            mode,
          )}
          onSharedSave={(title: string) => saveShared(title, set.id)}
          onApply={() => handleApply(set.id)}
        />
      ))}
    </Wrapper>
  );
};
export default SelectorsSetBody;
