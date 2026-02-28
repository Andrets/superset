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
/* eslint-disable react-hooks/rules-of-hooks */

import { styled, t, useTheme } from '@superset-ui/core';
import React, { forwardRef, useEffect, useState } from 'react';
import { InputNumber } from 'src/components/Input';
import { AntdCheckbox, AntdTooltip, FormInstance } from 'src/components';
import { FormItem } from 'src/components/Form';
import { CollapsibleControl } from './CollapsibleControl';
import { selectorName } from '../../constants';
import SwapsConfigurationLink from '../../SelectorsBar/SwapsModal/SwapsConfigurationLink';
import Button from 'src/components/Button';

export const StyledFormItem = styled(FormItem)`
  margin: 0;
  min-width: 50%;
`;


const ShowInDashboardLegendCheckbox = ({
  selectorKey,
  form,
  handleValidation,
  theme,
}: {
  selectorKey: string;
  form: any;
  handleValidation: () => void;
  theme: any;
}) => {
  return (
    <FormItem
      noStyle
      shouldUpdate={(prev: { [x: string]: { showInDashboardLegend: any; }; }, next: { [x: string]: { showInDashboardLegend: any; }; }) =>
        prev?.[selectorKey]?.isActive !== next?.[selectorKey]?.isActive ||
        prev?.[selectorKey]?.showInDashboardLegend !==
          next?.[selectorKey]?.showInDashboardLegend
      }
    >
      {() => {
        const selector = form.getFieldValue(selectorKey);
        if (!selector?.isActive) return null;

        return (
          <StyledFormItem
            name={[selectorKey, 'showInDashboardLegend']}
            valuePropName="checked"
          >
            <div onClick={(e: { stopPropagation: () => any; }) => e.stopPropagation()}>
              <StyledCheckbox style={{ paddingTop: 0, minHeight: 0 }}>
                <AntdCheckbox
                  className="checkbox"
                  style={{
                    marginTop: theme.gridUnit * 3,
                  }}
                  checked={!!selector?.showInDashboardLegend}
                  onChange={(value: { target: { checked: any; }; }) => {
                    form.setFieldsValue({
                      [selectorKey]: {
                        ...form.getFieldValue(selectorKey),
                        showInDashboardLegend: value.target.checked,
                      },
                    });
                    handleValidation();
                  }}
                >
                  <StyledLabel>{t('Показывать в легенде дашборда')}</StyledLabel>
                </AntdCheckbox>
              </StyledCheckbox>
            </div>
          </StyledFormItem>
        );
      }}
    </FormItem>
  );
};

export const StyledRowFormItem = styled(FormItem)`
  margin-bottom: 0;
  padding-bottom: 0;
  min-width: 50%;

  & .ant-form-item-label {
    padding-bottom: 0;

  .ant-form-item-control-input-content > div > div {
    height: auto;
  }

  & .ant-form-item-control-input {
    min-height: ${({ theme }) => theme.gridUnit * 10}px;
  }
`;

export const StyledLabel = styled.span`
  color: ${({ theme }) => theme.colors.grayscale.base};
  font-size: ${({ theme }) => theme.typography.sizes.s}px;
  text-transform: uppercase;
`;

const Container = styled.div`
  margin-bottom: 0;
  margin-left: 5px;
`;

const StyledTitle = styled.span`
  color: ${({ theme }) => theme.colors.grayscale.dark1};
  font-size: ${({ theme }) => theme.typography.sizes.m}px;
  font-weight: 700;
`;

const StyledContainer = styled.div`
  padding: 20px;
  .ant-tabs-nav {
    position: sticky;
    top: 0;
    background: ${({ theme }) => theme.colors.grayscale.light5};
    z-index: 1;
  }

  .ant-tabs-nav-list {
    padding: 0;
  }

  .ant-form-item-label {
    padding-bottom: 0;
  }
`;

const StyledCheckbox = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: ${({ theme }) => theme.gridUnit * 10}px;
  padding-top: ${({ theme }) => theme.gridUnit * 2 + 2}px;
`;


const StyledInputContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.gridUnit * 3}px;
  max-width: ${({ theme }) => theme.gridUnit * 50}px;
`;

export interface SelectorsConfigFormProps {
  form: FormInstance<NativeFiltersForm>;
  setHasError: any;
  factsDictOptions: any;
  setFactsDictOptions: any;
  showSliceTitle: boolean;
  setShowSliceTitle: (value: boolean) => void;
}

const SelectorsConfigForm = ({
  form,
  setHasError,
  factsDictOptions,
  setFactsDictOptions,
  showSliceTitle,
  setShowSliceTitle,
}: SelectorsConfigFormProps) => {
  const theme = useTheme();

  const [marketAll, setMarketAll] = useState<boolean>(false);
  const [period, setPeriod] = useState<boolean>(false);
  const [compPeriod, setCompPeriod] = useState<boolean>(false);
  const [onlyAdvancedMode, setOnlyAdvancedMode] = useState<boolean>(false);
  const [onlyAdvancedModeAll, setOnlyAdvancedModeAll] =
    useState<boolean>(false);

  const [initialFactDictState, setInitialFactDictState] = useState({
  
    options: factsDictOptions,
    value: form.getFieldValue('facts').options,
  });

  const updateInitial = () => {
    setInitialFactDictState({
      options: factsDictOptions,
      value: form.getFieldValue('facts').options,
    });
  };

  useEffect(() => {
    setMarketAll(form.getFieldValue('marketAll').isActive);
    setOnlyAdvancedMode(form.getFieldValue('product').onlyAdvancedMode);
    setOnlyAdvancedModeAll(form.getFieldValue('productAll').onlyAdvancedMode);
    setCompPeriod(form.getFieldValue('comparisonPeriod').isActive);
    setPeriod(form.getFieldValue('period').isActive);
  }, []);

  const handleValidation = async () => {
    try {
      await form.validateFields();
      setHasError(false);
    } catch (errorInfo) {
      setHasError(true);
    }
  };

  useEffect(() => {
    handleValidation();
  }, [factsDictOptions]);

  const isActiveChanged = (key: string, value: boolean) => {
    form.setFieldsValue({
      [key]: { ...form.getFieldValue(key), isActive: value },
    });
    setTimeout(() => {
      handleValidation();
    }, 0);
  };

  const handleInputChange = (key: string, type: string, value: number) => {
    if (type === 'dashboard') {
      form.setFieldsValue({ [key]: { dashboardQuantity: value } });
    } else if (type === 'constructor') {
      form.setFieldsValue({ [key]: { constructorQuantity: value } });
    }
  };

    const handleFactChange = options => {
      form.setFieldsValue({ facts: { options } });
  };

    const handleCheckboxChange = (key, value) => {
    if (key === 'period') {
      setPeriod(value);
      form.setFieldsValue({ [key]: { ...form.getFieldValue(key), isActive: value }, });
      if (!value) {
        form.setFieldsValue({ comparisonPeriod: {...form.getFieldValue('comparisonPeriod'), isActive: false, }, });
        setCompPeriod(false);
      }
    } else if (key === 'comparisonPeriod') {
      form.setFieldsValue({
        [key]: { ...form.getFieldValue(key), isActive: value },
      });
      setCompPeriod(value);
    } else if (key === 'marketAll') {
      form.setFieldsValue({
        [key]: { ...form.getFieldValue(key), isActive: value },
      });
      setMarketAll(value);
    } else if (key === 'onlyAdvancedMode' || 'onlyAdvancedModeAll') {
      form.setFieldsValue({
        product: { ...form.getFieldValue('product'), [key]: value },
      });
      form.setFieldsValue({
        productAll: {
          ...form.getFieldValue('productAll'),
          [key]: value,
        },
      });
      setOnlyAdvancedModeAll(value);

      setOnlyAdvancedMode(value);
    }

    handleValidation();
  };

  return (
    <StyledContainer>
      <StyledTitle>{t('Choose selectors for dashboard')}</StyledTitle>
      <Container>
        <StyledFormItem name={['market', 'isActive']}>
          <CollapsibleControl
            initialValue={form.getFieldValue('market').isActive}
            title={t(selectorName.market)}
            onChange={checked => {
              isActiveChanged('market', checked);
            } } children={undefined}          >
            <StyledLabel>{t('Maximum quantity to select')}</StyledLabel>
            <StyledInputContainer>
              <StyledRowFormItem
                name={['market', 'dashboardQuantity']}
                label={<StyledLabel>{t('Dashboard')}</StyledLabel>}
                rules={[
                  { required: true, message: t('This field is required') },
                  {
                    type: 'number',
                    min: 1,
                    message: `${t('Value must be at least')} 1`,
                  },
                ]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  allowClear
                  placeholder={t('Specify quantity')}
                  value={form.getFieldValue('market').dashboardQuantity}
                  onChange={value => {
                    handleInputChange('market', 'dashboard', value);
                    handleValidation();
                  }}
                />
              </StyledRowFormItem>
              <StyledRowFormItem
                name={['market', 'constructorQuantity']}
                label={<StyledLabel>{t('Constructor')}</StyledLabel>}
                rules={[
                  { required: true, message: t('This field is required') },
                  () => ({
                    validator(_: any, value: number) {
                      if (typeof value !== 'number') {
                        return Promise.reject(
                          new Error(t('Is expected to be a number')),
                        );
                      }
                      const min =
                        form.getFieldValue('market').dashboardQuantity;
                      if (value < min) {
                        return Promise.reject(
                          new Error(`${t('Value must be at least')} ${min}`),
                        );
                      }
                      return Promise.resolve();
                    },
                  }),
                ]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  allowClear
                  placeholder={t('Specify quantity')}
                  value={form.getFieldValue('market').constructorQuantity}
                  onChange={value => {
                    handleInputChange('market', 'constructor', value);
                    handleValidation();
                  }}
                />
              </StyledRowFormItem>
            </StyledInputContainer>
            <ShowInDashboardLegendCheckbox
              selectorKey="market"
              form={form}
              handleValidation={handleValidation}
              theme={theme}
            />
          </CollapsibleControl>
        </StyledFormItem>

        <StyledFormItem name={['marketAll', 'isActive']}>
          <CollapsibleControl
            checked={marketAll}
            initialValue={form.getFieldValue('marketAll').isActive}
            title={t(selectorName.marketAll)}
            onChange={checked => {
              handleCheckboxChange('marketAll', checked);
            } } children={undefined}          >
            <ShowInDashboardLegendCheckbox
              selectorKey="marketAll"
              form={form}
              handleValidation={handleValidation}
              theme={theme}
            />
          </CollapsibleControl>
        </StyledFormItem>

        <StyledFormItem name={['product', 'isActive']}>
          <CollapsibleControl
            initialValue={form.getFieldValue('product').isActive}
            title={t(selectorName.product)}
            onChange={checked => {
              isActiveChanged('product', checked);
            } } children={undefined}          >
            <StyledLabel>{t('Maximum quantity to select')}</StyledLabel>
            <StyledInputContainer>
              <StyledRowFormItem
                name={['product', 'dashboardQuantity']}
                label={<StyledLabel>{t('Dashboard')}</StyledLabel>}
                rules={[
                  { required: true, message: t('This field is required') },
                  {
                    type: 'number',
                    min: 1,
                    message: `${t('Value must be at least')} 1`,
                  },
                ]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  allowClear
                  placeholder={t('Specify quantity')}
                  value={form.getFieldValue('product').dashboardQuantity}
                  onChange={value => {
                    handleInputChange('product', 'dashboard', value);
                    handleValidation();
                  }}
                />
              </StyledRowFormItem>
              <StyledRowFormItem
                name={['product', 'constructorQuantity']}
                label={<StyledLabel>{t('Constructor')}</StyledLabel>}
                rules={[
                  { required: true, message: t('This field is required') },
                  () => ({
                    validator(_: any, value: number) {
                      if (typeof value !== 'number') {
                        return Promise.reject(
                          new Error(t('Is expected to be a number')),
                        );
                      }
                      const min =
                        form.getFieldValue('product').dashboardQuantity;
                      if (value < min) {
                        return Promise.reject(
                          new Error(`${t('Value must be at least')} ${min}`),
                        );
                      }
                      return Promise.resolve();
                    },
                  }),
                ]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  allowClear
                  placeholder={t('Specify quantity')}
                  value={form.getFieldValue('product').constructorQuantity}
                  onChange={value => {
                    handleInputChange('product', 'constructor', value);
                    handleValidation();
                  }}
                />
              </StyledRowFormItem>
            </StyledInputContainer>
            <ShowInDashboardLegendCheckbox
              selectorKey="product"
              form={form}
              handleValidation={handleValidation}
              theme={theme}
            />
            <StyledFormItem
              name={['product', 'onlyAdvancedMode']}
              valuePropName="checked"
            >
              <StyledCheckbox>
                <AntdCheckbox
                  className="checkbox"
                  checked={onlyAdvancedMode}
                  onChange={(e: { target: { checked: boolean; }; }) => {
                    handleCheckboxChange('onlyAdvancedMode', e.target.checked);
                  }}
                >
                  {t('Only advanced constructor is available')}
                </AntdCheckbox>
              </StyledCheckbox>
            </StyledFormItem>
          </CollapsibleControl>
        </StyledFormItem>

        <StyledFormItem name={['productAll', 'isActive']}>
          <CollapsibleControl
            initialValue={form.getFieldValue('productAll').isActive}
            title={t(selectorName.productAll)}
            onChange={checked => {
              isActiveChanged('productAll', checked);
            } } children={undefined}          >
            <></>
            <ShowInDashboardLegendCheckbox
              selectorKey="productAll"
              form={form}
              handleValidation={handleValidation}
              theme={theme}
            />
            <StyledFormItem
              name={['productAll', 'onlyAdvancedMode']}
              valuePropName="checked"
            >
              <StyledCheckbox>
                <AntdCheckbox
                  className="checkbox"
                  checked={onlyAdvancedModeAll}
                  onChange={(e: { target: { checked: boolean; }; }) => {
                    handleCheckboxChange(
                      'onlyAdvancedModeAll',
                      e.target.checked,
                    );
                  }}
                >
                  {t('Only advanced constructor is available')}
                </AntdCheckbox>
              </StyledCheckbox>
            </StyledFormItem>
          </CollapsibleControl>
        </StyledFormItem>

        <StyledFormItem name={['period', 'isActive']}>
          <CollapsibleControl
            checked={period}
            initialValue={form.getFieldValue('period').isActive}
            title={t(selectorName.period)}
            onChange={checked => {
              handleCheckboxChange('period', checked);
            } } children={undefined}          >
            <ShowInDashboardLegendCheckbox
              selectorKey="period"
              form={form}
              handleValidation={handleValidation}
              theme={theme}
            />
           </CollapsibleControl>
        </StyledFormItem>

        <StyledFormItem name={['comparisonPeriod', 'isActive']}>
          <CollapsibleControl
            checked={compPeriod && period}
            initialValue={form.getFieldValue('comparisonPeriod').isActive}
            title={t(selectorName.comparisonPeriod)}
            tooltip={period ? '' : t('Not available without Period')}
            disabled={!period}
            onChange={checked => {
              handleCheckboxChange('comparisonPeriod', checked);
            } } children={undefined}          >
            <ShowInDashboardLegendCheckbox
              selectorKey="comparisonPeriod"
              form={form}
              handleValidation={handleValidation}
              theme={theme}
            />
          </CollapsibleControl>
        </StyledFormItem>

        <StyledFormItem name={['facts', 'isActive']}>
          <CollapsibleControl
            initialValue={form.getFieldValue('facts').isActive}
            title={t('Facts')}
            onChange={checked => {
              isActiveChanged('facts', checked);
            } } children={undefined}          >
            <ShowInDashboardLegendCheckbox
              selectorKey="facts"
              form={form}
              handleValidation={handleValidation}
              theme={theme}
            />
            {/* <StyledRowFormItem
              style={{ width: '350px' }}
              name={['facts', 'options']}
              rules={[{ required: true, message: t('This field is required') }]}
            >
              <Select
                value={form.getFieldValue('facts').options}
                mode="multiple"
                allowClear
                placeholder={t('Select facts')}
                name={['facts', 'options']}
                options={factsDictOptions}
                onChange={value => {
                  handleFactChange(value);
                  updateInitial();
                  handleValidation();
                }}
              />
            </StyledRowFormItem> */}
            {/* <FactsConfigurationLink
              isEmpty={factsDictOptions.length === 0}
              setFacts={setFactsDictOptions}
              setSelectedFact={handleFactChange}
              updateInitial={updateInitial}
              initialState={initialFactDictState}
            >
              {t('Edit Facts')}
            </FactsConfigurationLink> */}

            <SwapsConfigurationLink>
              <Button style={{ paddingLeft: 0 }} buttonStyle="link">
                {t('Facts swaps edit')}
              </Button>
            </SwapsConfigurationLink>
            <StyledCheckbox style={{ paddingTop: 0, minHeight: 0 }}>
              <AntdCheckbox
                checked={showSliceTitle}
                onChange={(e: { target: { checked: boolean; }; }) => setShowSliceTitle(e.target.checked)}
              >
                {t('Show chart title')}
              </AntdCheckbox>
            </StyledCheckbox>
          </CollapsibleControl>
        </StyledFormItem>
        <StyledFormItem name={['defaultFilters', 'isActive']}>
          <CollapsibleControl
            initialValue={form.getFieldValue('defaultFilters')?.isActive}
            title={t('Default Filters')}
            onChange={checked => {
              isActiveChanged('defaultFilters', checked);
            } } children={undefined}          >
            <></>
          </CollapsibleControl>
        </StyledFormItem>
        <StyledFormItem name={['groupsEnabled', 'isActive']}>
          <CollapsibleControl
            initialValue={form.getFieldValue('groupsEnabled')?.isActive}
            title={t('Groups enabled')}
            onChange={checked => {
              isActiveChanged('groupsEnabled', checked);
            } } children={undefined}          >
            <></>
          </CollapsibleControl>
        </StyledFormItem>
      </Container>
    </StyledContainer>
  );
};

export default React.memo(
  forwardRef<typeof SelectorsConfigForm, SelectorsConfigFormProps>(
    SelectorsConfigForm,
  ),
);