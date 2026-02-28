const HALF_ANGLE_WIDTH = 90;
const MAX_ANGLE_WIDTH = 50;
const OTHERS_SERIES_NAME = 'Others';

export const applyCustomSettings = (
  options: any = {},
  formData: any = {},
  chartProps: any = {},
) => {
  const foundBarSeries = options.series.find(
    (series: any) => series.type === 'bar',
  );
  const { addOthersInResult, orientation } = formData;
  const othersTresholdLimit = +formData.othersTresholdLimit || 0;
  const othersData =
    chartProps.queriesData[foundBarSeries?.queryIndex || 0]?.othersData;
  const isPie = formData.vizType === 'pie';

  const addedSeries = addOthersInResult
    ? {
        ...(foundBarSeries || {}),
        id: OTHERS_SERIES_NAME,
        name: OTHERS_SERIES_NAME,
        data: othersData.map((item: any, index: number) => {
          const isHorizontal = orientation === 'horizontal';
          const dataSum = options.series
            .filter((series: any) => series.type === 'bar')
            .reduce(
              (acc: number, curr: any) =>
                acc + (curr.data[index]?.[isHorizontal ? 0 : 1] || 0),
              0,
            );
          const axisValue = item[formData.xAxis?.label || formData.xAxis];
          const othersValue =
            +(Object.values(item).find(
              (value: any) => typeof value === 'number',
            ) as number) || 0;
          const othersPercentage = (othersValue - dataSum) / (dataSum / 100);
          const showValue = Math.abs(othersPercentage) >= othersTresholdLimit;
          const value = showValue ? othersValue - dataSum : null;

          return isHorizontal ? [value, axisValue] : [axisValue, value];
        }),
        itemStyle: {
          color: 'rgba(0,0,0,0.1)',
        },
      }
    : undefined;

  const { height: chartHeight = 0, width: chartWidth = 0 } = chartProps;
  const widthPercentage = chartWidth / 100 || 10;

  const dataLength = new Set(
    options.series?.[0]?.data?.map(
      (item: any) => item[formData.orientation === 'vertical' ? 0 : 1],
    ),
  ).size;

  const barWidth = chartWidth / dataLength;
  const scaleType =
    barWidth < MAX_ANGLE_WIDTH
      ? 'full'
      : barWidth < HALF_ANGLE_WIDTH
        ? 'half'
        : 'normal';

  const xAxisScaleTypeOptions = {
    full: {
      fontSize: 8,
      overflow: 'truncate',
      rotate: 90,
      width: (+formData.maxXaxisNameLength || 8) * widthPercentage,
    },
    half: {
      fontSize: 10,
      overflow: 'truncate',
      rotate: 45,
      width: (+formData.maxXaxisNameLength || 5) * widthPercentage,
    },
    normal: {},
  };

  const legendAddOptions = formData.dropLegendSelectors
    ? {
        pageFormatter: () => '',
        pageIconSize: 0,
        pageTextStyle: {
          fontSize: 0,
        },
        selectorButtonGap: 0,
        selectorItemGapP: 0,
      }
    : {};

  const symbolWidthY =
    (+formData.yAxisLabelFontSize || options.yAxis?.axisLabel?.fontSize || 12) /
    3;
  const symbolWidthX =
    (+formData.xAxisLabelFontSize || options.xAxis?.axisLabel?.fontSize || 12) /
    3;

  const maxSymbolsCountY = formData.useXaxisNameTruncate
    ? (+formData.maxXaxisNameLength * widthPercentage || 10) / symbolWidthY
    : 12;
  const maxSymbolsCountX = formData.useXaxisNameTruncate
    ? (+formData.maxXaxisNameLength * widthPercentage || 10) / symbolWidthX
    : 12;

  const formXAxis = (xAxis: any = {}) => ({
    ...xAxis,
    show:
      formData.showXAxis === false
        ? false
        : formData.showXAxis === true
          ? true
          : xAxis.show,
    splitLine: {
      show: formData.showSplitLineX,
    },
    axisLabel: {
      ...(xAxis.axisLabel || {}),
      margin: +formData.xAxisMargin || xAxis.axisLabel?.margin || 0,
      overflow: formData.useXaxisNameTruncate ? 'truncate' : undefined,
      width: formData.useXaxisNameTruncate
        ? +formData.maxXaxisNameLength * widthPercentage || 0
        : undefined,
      fontSize:
        +formData.xAxisLabelFontSize || xAxis.axisLabel?.fontSize || undefined,
      interval: formData.showAllXAxisValues ? 0 : xAxis?.axisLabel?.interval,
      hideOverlap: formData.showAllXAxisValues
        ? false
        : xAxis?.axisLabel?.hideOverlap,
      formatter: formData.useXaxisAutoFormatter
        ? (value: any) =>
            wrapAndTruncate(
              xAxis.axisLabel?.formatter
                ? xAxis.axisLabel?.formatter(value)
                : value,
              maxSymbolsCountX,
              formData.xAxisAutoFormatterLinesCount,
            )
        : xAxis.axisLabel?.formatter,
      ...(formData.xAxisAutoScale ? xAxisScaleTypeOptions[scaleType] : {}),
    },
  });

  const formYAxis = (yAxis: any = {}) => ({
    ...yAxis,
    show:
      formData.showYAxis === false
        ? false
        : formData.showYAxis === true
          ? true
          : yAxis.show,
    splitLine: {
      show: formData.showSplitLineY,
    },
    axisLabel: {
      ...(yAxis.axisLabel || {}),
      margin: +formData.yAxisMargin || yAxis.axisLabel?.margin || 8,
      overflow: formData.useYaxisNameTruncate ? 'truncate' : undefined,
      width: formData.useYaxisNameTruncate
        ? +formData.maxYaxisNameLength * widthPercentage || 8
        : undefined,
      formatter: formData.useYaxisAutoFormatter
        ? (value: any) =>
            wrapAndTruncate(
              yAxis.axisLabel?.formatter
                ? yAxis.axisLabel?.formatter(value)
                : value,
              maxSymbolsCountY,
              formData.yAxisAutoFormatterLinesCount,
            )
        : yAxis.axisLabel?.formatter,
      fontSize:
        +formData.yAxisLabelFontSize || yAxis.axisLabel?.fontSize || undefined,
      interval: formData.showAllYAxisValues ? 0 : yAxis?.axisLabel?.interval,
      hideOverlap: formData.showAllYAxisValues
        ? false
        : yAxis?.axisLabel?.hideOverlap,
    },
  });

  const newOptions = {
    ...options,
    xAxis: Array.isArray(options.xAxis)
      ? options.xAxis.map(formXAxis)
      : formXAxis(options.xAxis),
    yAxis: Array.isArray(options.yAxis)
      ? options.yAxis.map(formYAxis)
      : formYAxis(options.yAxis),
    legend: {
      ...options.legend,
      selector: formData.showLegendButtons ? options.legend?.selector : false,
      ...legendAddOptions,
      data: addedSeries
        ? [...options.legend.data, OTHERS_SERIES_NAME]
        : options.legend.data,
    },
    series:
      formData.vizType === 'bubble-custom'
        ? options.series
        : (addedSeries && !isPie
            ? [...options.series, addedSeries]
            : options.series
          )
            .map(series => {
              if (isPie && addOthersInResult) {
                const seriesValue = series.data.reduce(
                  (acc: number, curr: any) => acc + curr.value,
                  0,
                );
                const othersValue = othersData.reduce(
                  (acc: number, curr: any) =>
                    acc +
                      +(Object.values(curr).find(
                        (value: any) => typeof value === 'number',
                      ) as number) || 0,
                  0,
                );
                const othersPercentage =
                  (othersValue - seriesValue) / (othersValue / 100);
                const showValue =
                  Math.abs(othersPercentage) >= othersTresholdLimit;
                const value = showValue ? othersValue - seriesValue : null;

                return {
                  ...series,
                  data: [
                    ...series.data,
                    {
                      name: OTHERS_SERIES_NAME,
                      value,
                      itemStyle: { color: 'rgba(0,0,0,0.1)', opacity: 1 },
                    },
                  ],
                };
              }
              return series;
            })
            .map((series: any) => ({
              ...series,
              data: series?.data?.map((data: any) =>
                formatDataLabel(data, formData, series),
              ),
            })),
  };

  return newOptions;
};

const formatDataLabel = (data: any, formData: any, series: any) => {
  if (!Array.isArray(data)) {
    return data;
  }
  const isHorizontal = formData?.orientation === 'horizontal';
  const isNull = (isHorizontal ? data[0] : data[1]) === 0;

  const isOthers = series.name === OTHERS_SERIES_NAME;

  return {
    value: data,
    label: {
      ...series.label,
      show: isNull ? false : series?.label?.show,
      color: isOthers ? 'rgba(0,0,0,1)' : series.label?.color,
      position: series.queryIndex
        ? formData.seriesLabelPlacementB === 'custom'
          ? [
              `${formData.seriesLabelPlacementCustomLeftB || 0}%`,
              `${formData.seriesLabelPlacementCustomTopB || 0}%`,
            ]
          : formData.seriesLabelPlacementB ||
            series.label?.position ||
            'outside'
        : formData.seriesLabelPlacement === 'custom'
          ? [
              `${formData.seriesLabelPlacementCustomLeft || 0}%`,
              `${formData.seriesLabelPlacementCustomTop || 0}%`,
            ]
          : formData.seriesLabelPlacement ||
            series.label?.position ||
            'outside',
    },
  };
};

function wrapAndTruncate(value = '', maxCharsPerLine = 14, maxLines = 3) {
  const ellipsis = '…';

  // Режем слова, чтобы те не превышали строку даже без переноса.
  const words = String(value)
    .split(/\s+/)
    .filter(Boolean)
    .map(word =>
      word.length > maxCharsPerLine
        ? word.slice(0, Math.max(1, maxCharsPerLine - 1)) + ellipsis
        : word,
    );

  // Собираем строки, пока не превысим лимит символов.
  const lines = words.reduce<string[]>((acc, word) => {
    const last = acc[acc.length - 1];
    if (!last) {
      acc.push(word);
    } else if (`${last} ${word}`.length <= maxCharsPerLine) {
      acc[acc.length - 1] = `${last} ${word}`;
    } else {
      acc.push(word);
    }
    return acc;
  }, []);

  if (lines.length <= maxLines) {
    return lines.join('\n');
  }

  const capped = lines.slice(0, maxLines);
  let last = capped[capped.length - 1] || '';

  if (!last.endsWith(ellipsis)) {
    last =
      last.length >= maxCharsPerLine
        ? last.slice(0, Math.max(1, maxCharsPerLine - 1)) + ellipsis
        : (last + ellipsis).slice(0, maxCharsPerLine);
    capped[capped.length - 1] = last;
  }

  return capped.join('\n');
}
