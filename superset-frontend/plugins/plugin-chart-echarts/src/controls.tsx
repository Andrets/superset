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
import React from 'react';
import {
  ControlPanelsContainerProps,
  ControlSetItem,
  ControlSetRow,
  ControlSubSectionHeader,
  CustomControlItem,
  DEFAULT_SORT_SERIES_DATA,
  sharedControls,
  SORT_SERIES_CHOICES,
} from '@superset-ui/chart-controls';
import { t, validateInteger } from '@superset-ui/core';
import {
  DEFAULT_LEGEND_FORM_DATA,
  DEFAULT_PADDING_FORM_DATA,
  StackControlOptions,
} from './constants';
import { defaultXAxis } from './defaults';
import { DEFAULT_FORM_DATA } from './Timeseries/constants';

const {
  legendFontSize,
  legendMargin,
  legendOrientation,
  legendType,
  showLegend,
} = DEFAULT_LEGEND_FORM_DATA;

const { paddingRight } = DEFAULT_PADDING_FORM_DATA;

const showLegendControl: ControlSetItem = {
  name: 'show_legend',
  config: {
    type: 'CheckboxControl',
    label: t('Show legend'),
    renderTrigger: true,
    default: showLegend,
    description: t('Whether to display a legend for the chart'),
  },
};

const showLegendButtonsControl: ControlSetItem = {
  name: 'show_legend_buttons',
  config: {
    type: 'CheckboxControl',
    label: t('Show legend buttons'),
    renderTrigger: true,
    default: false,
  },
};

const dropSelectorControl: ControlSetItem = {
  name: 'drop_legend_selectors',
  config: {
    type: 'CheckboxControl',
    label: t('Drop legend selector'),
    renderTrigger: true,
    default: false,
  },
};

const showYSplitLineControl: ControlSetItem = {
  name: 'show_split_line_y',
  config: {
    type: 'CheckboxControl',
    label: t('Show split line Y'),
    renderTrigger: true,
    default: true,
  },
};

const showXSplitLineControl: ControlSetItem = {
  name: 'show_split_line_x',
  config: {
    type: 'CheckboxControl',
    label: t('Show split line X'),
    renderTrigger: true,
    default: false,
  },
};

const legendFontSizeControl: ControlSetItem = {
  name: 'legendFontSize',
  config: {
    type: 'TextControl',
    label: t('Font size'),
    renderTrigger: true,
    isInt: true,
    default: legendFontSize,
    description: t("Legend's font size"),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.show_legend?.value),
  },
};

const legendMarginControl: ControlSetItem = {
  name: 'legendMargin',
  config: {
    type: 'TextControl',
    label: t('Margin'),
    renderTrigger: true,
    isInt: true,
    default: legendMargin,
    description: t('Additional padding for legend.'),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.show_legend?.value),
  },
};

const legendTypeControl: ControlSetItem = {
  name: 'legendType',
  config: {
    type: 'SelectControl',
    freeForm: false,
    label: t('Type'),
    choices: [
      ['scroll', t('Scroll')],
      ['plain', t('Plain')],
    ],
    default: legendType,
    renderTrigger: true,
    description: t('Legend type'),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.show_legend?.value),
  },
};

const legendOrientationControl: ControlSetItem = {
  name: 'legendOrientation',
  config: {
    type: 'SelectControl',
    freeForm: false,
    label: t('Orientation'),
    choices: [
      ['top', t('Top')],
      ['bottom', t('Bottom')],
      ['left', t('Left')],
      ['right', t('Right')],
    ],
    default: legendOrientation,
    renderTrigger: true,
    description: t('Legend Orientation'),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.show_legend?.value),
  },
};

export const legendSection: ControlSetRow[] = [
  [<ControlSubSectionHeader>{t('Legend')}</ControlSubSectionHeader>],
  [showLegendControl],
  [showLegendButtonsControl],
  [dropSelectorControl],
  [showXSplitLineControl],
  [showYSplitLineControl],
  [legendTypeControl],
  [legendOrientationControl],
  [legendMarginControl],
];

export const legendAdvancedSection: ControlSetRow[] = [
  [<ControlSubSectionHeader>{t('Legend')}</ControlSubSectionHeader>],
  [showLegendControl],
  [legendFontSizeControl],
  [showLegendButtonsControl],
  [dropSelectorControl],
  [showXSplitLineControl],
  [showYSplitLineControl],
  [legendTypeControl],
  [legendOrientationControl],
  [legendMarginControl],
];

export const customBubbleLegendSection: ControlSetRow[] = [
  [<ControlSubSectionHeader>{t('Legend')}</ControlSubSectionHeader>],
  [showLegendControl],
];

const paddingRightControl: ControlSetItem = {
  name: 'paddingRight',
  config: {
    type: 'TextControl',
    label: t('Padding right'),
    renderTrigger: true,
    isInt: true,
    default: paddingRight,
    description: t('Additional padding for chart.'),
  },
};

export const paddingSection: ControlSetRow[] = [
  [<ControlSubSectionHeader>{t('Padding')}</ControlSubSectionHeader>],
  [paddingRightControl],
];

export const showValueControl: ControlSetItem = {
  name: 'show_value',
  config: {
    type: 'CheckboxControl',
    label: t('Show Value'),
    default: false,
    renderTrigger: true,
    description: t('Show series values on the chart'),
  },
};

const valueFontSizeControl: ControlSetItem = {
  name: 'valueFontSize',
  config: {
    type: 'TextControl',
    label: t('Value font size'),
    renderTrigger: true,
    isInt: true,
    default: DEFAULT_FORM_DATA.valueFontSize,
    description: t('Font size for value labels'),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.show_value?.value),
  },
};

export const stackControl: ControlSetItem = {
  name: 'stack',
  config: {
    type: 'SelectControl',
    label: t('Stacked Style'),
    renderTrigger: true,
    choices: StackControlOptions,
    default: null,
    description: t('Stack series on top of each other'),
  },
};

export const onlyTotalControl: ControlSetItem = {
  name: 'only_total',
  config: {
    type: 'CheckboxControl',
    label: t('Only Total'),
    default: true,
    renderTrigger: true,
    description: t(
      'Only show the total value on the stacked chart, and not show on the selected category',
    ),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.show_value?.value) && Boolean(controls?.stack?.value),
  },
};

export const percentageThresholdControl: ControlSetItem = {
  name: 'percentage_threshold',
  config: {
    type: 'TextControl',
    label: t('Percentage threshold'),
    renderTrigger: true,
    isFloat: true,
    default: DEFAULT_FORM_DATA.percentageThreshold,
    description: t(
      'Minimum threshold in percentage points for showing labels.',
    ),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.show_value?.value) &&
      Boolean(controls?.stack?.value) &&
      Boolean(!controls?.only_total?.value),
  },
};

export const labelPlacementControl: ControlSetItem = {
  name: 'seriesLabelPlacement',
  config: {
    type: 'SelectControl',
    label: t('Series label placement'),
    choices: [
      ['outside', t('Outside')],
      ['inside', t('Inside')],
      ['top', t('Top')],
      ['left', t('Left')],
      ['right', t('Right')],
      ['bottom', t('Bottom')],
      ['insideLeft', t('Inside Left')],
      ['insideRight', t('Inside Right')],
      ['insideTop', t('Inside Top')],
      ['insideBottom', t('Inside Bottom')],
      ['insideTopLeft', t('Inside Top Left')],
      ['insideBottomLeft', t('Inside Bottom Left')],
      ['insideTopRight', t('Inside Top Right')],
      ['insideBottomRight', t('Inside Bottom Right')],
      ['custom', t('Custom')],
    ],
    default: 'outside',
    renderTrigger: true,
    description: t('Series label placement on the chart'),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.show_value?.value),
  },
};

export const seriesLabelPlacementCustomLeftControl: ControlSetItem = {
  name: 'seriesLabelPlacementCustomLeft',
  config: {
    type: 'TextControl',
    isInt: true,
    label: t('Series label custom width position'),
    default: 0,
    renderTrigger: true,
    description: t('Series label placement custom'),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(
        controls?.seriesLabelPlacement?.value === 'custom' &&
        !controls?.seriesLabelAutoIndent?.value,
      ),
  },
};
export const seriesLabelPlacementCustomTopControl: ControlSetItem = {
  name: 'seriesLabelPlacementCustomTop',
  config: {
    type: 'TextControl',
    isInt: true,
    label: t('Series label custom height position'),
    default: 0,
    renderTrigger: true,
    description: t('Series label placement custom'),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(
        controls?.seriesLabelPlacement?.value === 'custom'
      ),
  },
};



export const seriesLabelPlacementSection: ControlSetRow[] = [
  [labelPlacementControl],
  [seriesLabelPlacementCustomLeftControl],
  [seriesLabelPlacementCustomTopControl],
];

export const showValueSection: ControlSetRow[] = [
  [showValueControl],
  [valueFontSizeControl],
  [stackControl],
  [onlyTotalControl],
  [percentageThresholdControl],
  ...seriesLabelPlacementSection,
];

export const showValueSectionWithoutStack: ControlSetRow[] = [
  [showValueControl],
  [onlyTotalControl],
];

const richTooltipControl: ControlSetItem = {
  name: 'rich_tooltip',
  config: {
    type: 'CheckboxControl',
    label: t('Rich tooltip'),
    renderTrigger: true,
    default: true,
    description: t(
      'Shows a list of all series available at that point in time',
    ),
  },
};

const tooltipTimeFormatControl: ControlSetItem = {
  name: 'tooltipTimeFormat',
  config: {
    ...sharedControls.x_axis_time_format,
    label: t('Tooltip time format'),
    default: 'smart_date',
    clearable: false,
  },
};

const tooltipSortByMetricControl: ControlSetItem = {
  name: 'tooltipSortByMetric',
  config: {
    type: 'CheckboxControl',
    label: t('Tooltip sort by metric'),
    renderTrigger: true,
    default: false,
    description: t(
      'Whether to sort tooltip by the selected metric in descending order.',
    ),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.rich_tooltip?.value),
  },
};

export const richTooltipSection: ControlSetRow[] = [
  [<ControlSubSectionHeader>{t('Tooltip')}</ControlSubSectionHeader>],
  [richTooltipControl],
  [tooltipSortByMetricControl],
  [tooltipTimeFormatControl],
];

const sortSeriesType: ControlSetItem = {
  name: 'sort_series_type',
  config: {
    type: 'SelectControl',
    freeForm: false,
    label: t('Sort Series By'),
    choices: SORT_SERIES_CHOICES,
    default: DEFAULT_SORT_SERIES_DATA.sort_series_type,
    renderTrigger: true,
    description: t(
      'Based on what should series be ordered on the chart and legend',
    ),
  },
};

const sortSeriesAscending: ControlSetItem = {
  name: 'sort_series_ascending',
  config: {
    type: 'CheckboxControl',
    label: t('Sort Series Ascending'),
    default: DEFAULT_SORT_SERIES_DATA.sort_series_ascending,
    renderTrigger: true,
    description: t('Sort series in ascending order'),
  },
};

export const xAxisLabelRotation = {
  name: 'xAxisLabelRotation',
  config: {
    type: 'SelectControl',
    freeForm: true,
    clearable: false,
    label: t('Rotate x axis label'),
    choices: [
      [0, '0°'],
      [45, '45°'],
      [90, '90°'],
    ],
    default: defaultXAxis.xAxisLabelRotation,
    renderTrigger: true,
    description: t('Input field supports custom rotation. e.g. 30 for 30°'),
  },
};

export const seriesOrderSection: ControlSetRow[] = [
  [<ControlSubSectionHeader>{t('Series Order')}</ControlSubSectionHeader>],
  [sortSeriesType],
  [sortSeriesAscending],
];

export const truncateXAxis: ControlSetItem = {
  name: 'truncateXAxis',
  config: {
    type: 'CheckboxControl',
    label: t('Truncate X Axis'),
    default: DEFAULT_FORM_DATA.truncateXAxis,
    renderTrigger: true,
    description: t(
      'Truncate X Axis. Can be overridden by specifying a min or max bound. Only applicable for numercal X axis.',
    ),
  },
};

export const xAxisBounds: ControlSetItem = {
  name: 'xAxisBounds',
  config: {
    type: 'BoundsControl',
    label: t('X Axis Bounds'),
    renderTrigger: true,
    default: DEFAULT_FORM_DATA.xAxisBounds,
    description: t(
      'Bounds for numerical X axis. Not applicable for temporal or categorical axes. ' +
      'When left empty, the bounds are dynamically defined based on the min/max of the data. ' +
      "Note that this feature will only expand the axis range. It won't " +
      "narrow the data's extent.",
    ),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.truncateXAxis?.value),
  },
};

export const minorTicks: ControlSetItem = {
  name: 'minorTicks',
  config: {
    type: 'CheckboxControl',
    label: t('Minor ticks'),
    default: false,
    renderTrigger: true,
    description: t('Show minor ticks on axes.'),
  },
};

export const forceCategorical: ControlSetItem = {
  name: 'forceCategorical',
  config: {
    type: 'CheckboxControl',
    label: t('Force categorical'),
    default: false,
    renderTrigger: true,
    description: t('Make the x-axis categorical'),
  },
};

export const showHeaderMetrics: CustomControlItem = {
  name: 'showHeaderMetrics',
  config: {
    type: 'CheckboxControl',
    label: t('Show metrics in subheader'),
    renderTrigger: false,
    default: false,
    description: t('Allows you to show metrics in the chart subheader'),
  },
};
export const hideHeader: CustomControlItem = {
  name: 'hideHeader',
  config: {
    type: 'CheckboxControl',
    label: t('Hide chart header'),
    renderTrigger: false,
    default: false,
    description: t('Allows you to hide the chart header on the dashboard page'),
  },
};

export const showXAxisControl: ControlSetItem = {
  name: 'show_x_axis',
  config: {
    type: 'CheckboxControl',
    label: t('Show X axis'),
    default: true,
    renderTrigger: true,
    description: t('Show X axis'),
  },
};

export const showYAxisControl: ControlSetItem = {
  name: 'show_y_axis',
  config: {
    type: 'CheckboxControl',
    label: t('Show Y axis'),
    default: true,
    renderTrigger: true,
    description: t('Show Y axis'),
  },
};

const useXaxisNameTruncateControl: ControlSetItem = {
  name: 'use_xaxis_name_truncate',
  config: {
    type: 'CheckboxControl',
    label: t('Use X axis name truncate'),
    default: false,
    renderTrigger: true,
    description: t('Use X axis name truncate'),
  },
};

const maxXaxisNameLengthControl: ControlSetItem = {
  name: 'max_xaxis_name_length',
  config: {
    type: 'TextControl',
    label: t('Max X axis name length'),
    default: 50,
    renderTrigger: true,
    isInt: true,
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.use_xaxis_name_truncate?.value),
  },
};

const useYaxisNameTruncateControl: ControlSetItem = {
  name: 'use_yaxis_name_truncate',
  config: {
    type: 'CheckboxControl',
    label: t('Use Y axis name truncate'),
    default: false,
    renderTrigger: true,
    description: t('Use Y axis name truncate'),
  },
};

const maxYaxisNameLengthControl: ControlSetItem = {
  name: 'max_yaxis_name_length',
  config: {
    type: 'TextControl',
    label: t('Max Y axis name length'),
    default: 50,
    renderTrigger: true,
    isInt: true,
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.use_yaxis_name_truncate?.value),
  },
};

const yAxisMarginControl: ControlSetItem = {
  name: 'y_axis_margin',
  config: {
    type: 'TextControl',
    label: t('Y axis margin'),
    default: 10,
    renderTrigger: true,
    isInt: true,
  },
};

const xAxisMarginControl: ControlSetItem = {
  name: 'x_axis_margin',
  config: {
    type: 'TextControl',
    label: t('X axis margin'),
    default: 10,
    renderTrigger: true,
    isInt: true,
  },
};

const xAxisLabelFontSizeControl: ControlSetItem = {
  name: 'xAxisLabelFontSize',
  config: {
    type: 'TextControl',
    label: t('X axis label font size'),
    default: 12,
    renderTrigger: true,
    isInt: true,
  },
};

const yAxisLabelFontSizeControl: ControlSetItem = {
  name: 'yAxisLabelFontSize',
  config: {
    type: 'TextControl',
    label: t('Y axis label font size'),
    default: 12,
    renderTrigger: true,
    isInt: true,
  },
};

const useXaxisAutoScaleControl: ControlSetItem = {
  name: 'xAxisAutoScale',
  config: {
    type: 'CheckboxControl',
    label: t('Use X axis auto scale'),
    default: false,
    renderTrigger: true,
    description: t('Use X axis auto scale'),
  },
};

const showAllXAxisValuesControl: ControlSetItem = {
  name: 'showAllXAxisValues',
  config: {
    type: 'CheckboxControl',
    label: t('Show all X axis values'),
    default: false,
    renderTrigger: true,
    description: t('Show all X axis values'),
  },
};

const showAllYAxisValuesControl: ControlSetItem = {
  name: 'showAllYAxisValues',
  config: {
    type: 'CheckboxControl',
    label: t('Show all Y axis values'),
    default: false,
    renderTrigger: true,
    description: t('Show all Y axis values'),
  },
};

const useXaxisAutoFormatterControl: ControlSetItem = {
  name: 'useXaxisAutoFormatter',
  config: {
    type: 'CheckboxControl',
    label: t('Use X axis auto formatter'),
    default: false,
    renderTrigger: true,
    description: t('Use X axis auto formatter'),
  },
};

const useYaxisAutoFormatterControl: ControlSetItem = {
  name: 'useYaxisAutoFormatter',
  config: {
    type: 'CheckboxControl',
    label: t('Use Y axis auto formatter'),
    default: false,
    renderTrigger: true,
    description: t('Use Y axis auto formatter'),
  },
};

const xAxisAutoFormatterLinesCountControl: ControlSetItem = {
  name: 'xAxisAutoFormatterLinesCount',
  config: {
    type: 'TextControl',
    label: t('X axis auto formatter lines count'),
    default: 3,
    renderTrigger: true,
    isInt: true,
    description: t('X axis auto formatter lines count'),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.useXaxisAutoFormatter?.value),
  },
};

const yAxisAutoFormatterLinesCountControl: ControlSetItem = {
  name: 'yAxisAutoFormatterLinesCount',
  config: {
    type: 'TextControl',
    label: t('Y axis auto formatter lines count'),
    default: 3,
    renderTrigger: true,
    isInt: true,
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls?.useYaxisAutoFormatter?.value),
  },
};

export const xAxisTruncateSection: ControlSetRow[] = [
  [<ControlSubSectionHeader>{t('X Axis Truncate')}</ControlSubSectionHeader>],
  [useXaxisNameTruncateControl],
  [maxXaxisNameLengthControl],
  [xAxisMarginControl],
  [xAxisLabelFontSizeControl],
  [useXaxisAutoScaleControl],
  [showAllXAxisValuesControl],
  [useXaxisAutoFormatterControl],
  [xAxisAutoFormatterLinesCountControl],
];

export const yAxisTruncateSection: ControlSetRow[] = [
  [<ControlSubSectionHeader>{t('Y Axis Truncate')}</ControlSubSectionHeader>],
  [useYaxisNameTruncateControl],
  [maxYaxisNameLengthControl],
  [yAxisMarginControl],
  [yAxisLabelFontSizeControl],
  [showAllYAxisValuesControl],
  [useYaxisAutoFormatterControl],
  [yAxisAutoFormatterLinesCountControl],
];

const addOthersInResultControl: ControlSetItem = {
  name: 'addOthersInResult',
  config: {
    type: 'CheckboxControl',
    label: t('Add others in result'),
    renderTrigger: true,
    default: false,
    description: t('Add others in result'),
    visibility: ({ controls }: ControlPanelsContainerProps) =>
      Boolean(controls.useFacts?.value),
  },
};
const othersTypeControl: ControlSetItem = {
  name: 'othersType',
  config: {
    type: 'SelectControl',
    label: t('Others type'),
    renderTrigger: true,
    default: '_TP_TM',
    description: t('Others type'),
    visibility: ({ controls }) => Boolean(controls.addOthersInResult?.value),
    choices: [
      ['_TP', 'Total product'],
      ['_TM', 'Total market'],
      ['_TP_TM', 'Total product total market'],
    ],
  },
};
const othersTresholdLimitControl: ControlSetItem = {
  name: 'othersTresholdLimit',
  config: {
    type: 'TextControl',
    label: t('Others treshold limit'),
    renderTrigger: true,
    default: 0,
    isInt: true,
    // min: 0,
    // max: 100,
    // step: 1,
    // validators: [validateInteger],
    description: t('Others treshold limit'),
    visibility: ({ controls }) => Boolean(controls.addOthersInResult?.value),
  },
};

export const othersSection: ControlSetRow[] = [
  [<ControlSubSectionHeader>{t('Others')}</ControlSubSectionHeader>],
  [addOthersInResultControl],
  [othersTypeControl],
  [othersTresholdLimitControl],
];
