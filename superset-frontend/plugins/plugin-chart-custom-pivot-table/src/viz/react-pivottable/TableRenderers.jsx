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
import { styled, t } from '@superset-ui/core';
import PropTypes from 'prop-types';
import {
  CaretUpOutlined,
  CaretDownOutlined,
  LeftOutlined,
  RightOutlined,
  DoubleLeftOutlined,
  DoubleRightOutlined,
} from '@ant-design/icons';
import { PivotData, flatKey } from './utilities';
import { Styles } from './Styles';

const METRIC_KEY = () => t('Metric');
const PERIOD_ATTRS = ['Period', 'PeriodAll'];

function formatAsYyyyMmDd(value) {
  if (value == null) return '';
  const d =
    typeof value === 'number' ? new Date(value) : new Date(String(value));
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

function formatPeriodDisplay(attrName, rawValue, formattedValue) {
  if (!PERIOD_ATTRS.includes(attrName)) return formattedValue;
  const yyyyMmDd = formatAsYyyyMmDd(rawValue);
  return yyyyMmDd ? `${formattedValue} (${yyyyMmDd})` : formattedValue;
}

const StyledButton = styled.button`
  background-color: ${({ theme }) => theme.colors.grayscale.light5};
  color: ${({ theme }) => theme.colors.grayscale.dark1};
  border: 1px solid ${({ theme }) => theme.colors.grayscale.light2};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  padding: 4px 8px;
  font-size: ${({ theme }) => theme.typography.sizes.s}px;
  font-weight: ${({ theme }) => theme.typography.weights.normal};
  line-height: 1.4;
  outline: none;
  cursor: pointer;
  &:disabled {
    color: ${({ theme }) => theme.colors.grayscale.light3};
    border: none;
  }
`;

const parseLabel = value => {
  if (typeof value === 'string') {
    if (value === 'metric') return t('metric');
    return value;
  }
  if (typeof value === 'number') {
    return value;
  }
  return String(value);
};

function displayHeaderCell(
  needToggle,
  ArrowIcon,
  onArrowClick,
  value,
  namesMapping,
  SubIcon,
  // optional: a map of column configs (keyed by column name / label)
  columnConfig = {},
  // optional: attribute/column name to assist lookup in columnConfig
  attrName = undefined,
) {
  const name = namesMapping[value] || value;

  // Attempt to find column-specific config using a few candidate keys.
  // This mirrors how the table plugin allows per-column customization.
  let cfg;
  const keyCandidates = [attrName, value, namesMapping[value]];
  for (let k of keyCandidates) {
    if (!k) continue;
    if (Object.prototype.hasOwnProperty.call(columnConfig, k)) {
      cfg = columnConfig[k];
      break;
    }
  }

  const renderLabel = () => parseLabel(name);

  // If a config exists and contains vertical/or length hints, apply same behavior
  // as the other table plugin: wrap label in span with vertical/header classes
  // and auto-switch to vertical when label length exceeds columnLength.
  if (cfg && (cfg.isVerticalOrHorizontal !== undefined || cfg.columnLength)) {
    const vertical =
      cfg.isVerticalOrHorizontal === undefined
        ? false
        : cfg.isVerticalOrHorizontal;
    const columnLength = cfg.columnLength || 0;
    const isVerticalAuto = vertical
      ? String(name).length > columnLength
      : false;
    const labelNode = (
      <span
        className={isVerticalAuto ? 'vertical-header' : 'horizontal-header'}
        style={{ display: 'inline-block', maxWidth: '100%' }}
      >
        {renderLabel()}
      </span>
    );

    if (needToggle) {
      return (
        <span className="toggle-wrapper">
          <span
            role="button"
            tabIndex="0"
            className="toggle"
            onClick={onArrowClick}
          >
            {ArrowIcon}
          </span>
          <span className="toggle-val">{labelNode}</span>
        </span>
      );
    }
    if (SubIcon) {
      return (
        <span
          className="toggle-wrapper"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
          }}
        >
          <span
            role="button"
            tabIndex="0"
            className="toggle"
            onClick={onArrowClick}
          >
            {SubIcon}
          </span>
          <span className="toggle-val">{labelNode}</span>
        </span>
      );
    }
    return labelNode;
  }

  // Fallback to previous behavior
  return needToggle ? (
    <span className="toggle-wrapper">
      <span
        role="button"
        tabIndex="0"
        className="toggle"
        onClick={onArrowClick}
      >
        {ArrowIcon}
      </span>
      <span className="toggle-val">{renderLabel()}</span>
    </span>
  ) : SubIcon ? (
    <span
      className="toggle-wrapper"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        cursor: 'pointer',
      }}
    >
      <span
        role="button"
        tabIndex="0"
        className="toggle"
        onClick={onArrowClick}
      >
        {SubIcon}
      </span>
      <span className="toggle-val">{renderLabel()}</span>
    </span>
  ) : (
    renderLabel()
  );
}

export class TableRenderer extends React.Component {
  constructor(props) {
    super(props);

    // We need state to record which entries are collapsed and which aren't.
    // This is an object with flat-keys indicating if the corresponding rows
    // should be collapsed.

    this.state = {
      collapsedRows: {},
      collapsedCols: {},
      histogramCols: props.histogramCols || [],
      page: 1,
      theadHeight: 0,
      pinnedRowFlatKey: null,
    };

    this.clickHeaderHandler = this.clickHeaderHandler.bind(this);
    this.clickHandler = this.clickHandler.bind(this);
    this.setPage = this.setPage.bind(this);
    this.updateTheadHeight = this.updateTheadHeight.bind(this);
    this.theadRef = React.createRef();
  }

  componentDidMount() {
    this.updateTheadHeight();
    window.addEventListener('resize', this.updateTheadHeight);

    const { tableOptions } = this.props;
    if (tableOptions?.pinFirstRow && this.lastVisibleRowKeys?.length) {
      const firstKey = this.lastVisibleRowKeys[0];
      const firstFlatKey = firstKey ? flatKey(firstKey) : null;
      if (firstFlatKey && this.state.pinnedRowFlatKey !== firstFlatKey) {
        this.setState({ pinnedRowFlatKey: firstFlatKey });
      }
    }
  }

  componentDidUpdate(prevProps) {
    this.updateTheadHeight();

    const prevPinFirstRow = prevProps.tableOptions
      ? prevProps.tableOptions.pinFirstRow
      : false;
    const currentPinFirstRow = this.props.tableOptions
      ? this.props.tableOptions.pinFirstRow
      : false;

    if (!prevPinFirstRow && currentPinFirstRow && this.lastVisibleRowKeys) {
      const firstKey = this.lastVisibleRowKeys[0];
      const firstFlatKey = firstKey ? flatKey(firstKey) : null;
      if (firstFlatKey && this.state.pinnedRowFlatKey !== firstFlatKey) {
        this.setState({ pinnedRowFlatKey: firstFlatKey });
      }
    }

    if (prevPinFirstRow && !currentPinFirstRow && this.state.pinnedRowFlatKey) {
      this.setState({ pinnedRowFlatKey: null });
    }
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.updateTheadHeight);
  }

  updateTheadHeight() {
    if (this.theadRef.current) {
      const { height } = this.theadRef.current.getBoundingClientRect();
      if (height && height !== this.state.theadHeight) {
        this.setState({ theadHeight: height });
      }
    }
  }

  setPage(page) {
    this.setState({ page });
  }

  getBasePivotSettings() {
    // One-time extraction of pivot settings that we'll use throughout the render.

    const { props } = this;
    const colAttrs = props.cols;
    const rowAttrs = props.rows;

    const tableOptions = {
      rowTotals: true,
      colTotals: true,
      ...props.tableOptions,
    };
    const rowTotals = tableOptions.rowTotals || colAttrs.length === 0;
    const colTotals = tableOptions.colTotals || rowAttrs.length === 0;

    const namesMapping = props.namesMapping || {};
    const selectorTitleAttrs = props.selectorTitleAttrs;
    const valueTitleMap = props.valueTitleMap || {};
    const subtotalOptions = {
      arrowCollapsed: '\u25B2',
      arrowExpanded: '\u25BC',
      ...props.subtotalOptions,
    };

    const colSubtotalDisplay = {
      displayOnTop: false,
      enabled: tableOptions.colSubTotals,
      hideOnExpand: false,
      ...subtotalOptions.colSubtotalDisplay,
    };

    const rowSubtotalDisplay = {
      displayOnTop: false,
      enabled: tableOptions.rowSubTotals,
      hideOnExpand: false,
      ...subtotalOptions.rowSubtotalDisplay,
    };

    const pivotData = new PivotData(props, {
      rowEnabled: rowSubtotalDisplay.enabled,
      colEnabled: colSubtotalDisplay.enabled,
      rowPartialOnTop: rowSubtotalDisplay.displayOnTop,
      colPartialOnTop: colSubtotalDisplay.displayOnTop,
    });
    const rowKeys = pivotData.getRowKeys();
    const colKeys = pivotData.getColKeys();

    // Also pre-calculate all the callbacks for cells, etc... This is nice to have to
    // avoid re-calculations of the call-backs on cell expansions, etc...
    const cellCallbacks = {};
    const rowTotalCallbacks = {};
    const colTotalCallbacks = {};
    let grandTotalCallback = null;
    if (tableOptions.clickCallback) {
      rowKeys.forEach(rowKey => {
        const flatRowKey = flatKey(rowKey);
        if (!(flatRowKey in cellCallbacks)) {
          cellCallbacks[flatRowKey] = {};
        }
        colKeys.forEach(colKey => {
          cellCallbacks[flatRowKey][flatKey(colKey)] = this.clickHandler(
            pivotData,
            rowKey,
            colKey,
          );
        });
      });

      // Add in totals as well.
      if (rowTotals) {
        rowKeys.forEach(rowKey => {
          rowTotalCallbacks[flatKey(rowKey)] = this.clickHandler(
            pivotData,
            rowKey,
            [],
          );
        });
      }
      if (colTotals) {
        colKeys.forEach(colKey => {
          colTotalCallbacks[flatKey(colKey)] = this.clickHandler(
            pivotData,
            [],
            colKey,
          );
        });
      }
      if (rowTotals && colTotals) {
        grandTotalCallback = this.clickHandler(pivotData, [], []);
      }
    }

    return {
      pivotData,
      colAttrs,
      rowAttrs,
      colKeys,
      rowKeys,
      rowTotals,
      colTotals,
      arrowCollapsed: subtotalOptions.arrowCollapsed,
      arrowExpanded: subtotalOptions.arrowExpanded,
      colSubtotalDisplay,
      rowSubtotalDisplay,
      cellCallbacks,
      rowTotalCallbacks,
      colTotalCallbacks,
      grandTotalCallback,
      namesMapping,
      selectorTitleAttrs,
      valueTitleMap,
    };
  }

  clickHandler(pivotData, rowValues, colValues) {
    const colAttrs = this.props.cols;
    const rowAttrs = this.props.rows;
    const value = pivotData.getAggregator(rowValues, colValues).value();
    const filters = {};
    const colLimit = Math.min(colAttrs.length, colValues.length);
    for (let i = 0; i < colLimit; i += 1) {
      const attr = colAttrs[i];
      if (colValues[i] !== null) {
        filters[attr] = colValues[i];
      }
    }
    const rowLimit = Math.min(rowAttrs.length, rowValues.length);
    for (let i = 0; i < rowLimit; i += 1) {
      const attr = rowAttrs[i];
      if (rowValues[i] !== null) {
        filters[attr] = rowValues[i];
      }
    }
    return e =>
      this.props.tableOptions.clickCallback(e, value, filters, pivotData);
  }

  clickHeaderHandler(
    pivotData,
    values,
    attrs,
    attrIdx,
    callback,
    isSubtotal = false,
    isGrandTotal = false,
  ) {
    const filters = {};
    for (let i = 0; i <= attrIdx; i += 1) {
      const attr = attrs[i];
      filters[attr] = values[i];
    }
    return e => {
      if (!Object.keys(filters).includes(METRIC_KEY)) {
        const metrics = pivotData.colKeys
          .filter(colKey => colKey.includes(values[attrIdx]))
          .map(arr => arr[arr.length - 1]);

        const histogramCol = this.state.histogramCols.find(
          col => col.colName === values[attrIdx],
        );

        if (!histogramCol) {
          this.setState(state => ({
            histogramCols: [
              ...state.histogramCols,
              { colName: values[attrIdx], metrics: metrics[0] },
            ],
          }));
        } else {
          const newMetrics =
            metrics.indexOf(histogramCol.metrics) + 1 === metrics.length
              ? undefined
              : metrics[metrics.indexOf(histogramCol.metrics) + 1];

          const newCols = this.state.histogramCols.map(col =>
            col.colName === values[attrIdx]
              ? { ...col, metrics: newMetrics }
              : col,
          );
          this.setState(state => ({
            histogramCols: newCols,
          }));
        }
      }

      return callback(
        e,
        values[attrIdx],
        filters,
        pivotData,
        isSubtotal,
        isGrandTotal,
      );
    };
  }

  collapseAttr(rowOrCol, attrIdx, allKeys) {
    return e => {
      // Collapse an entire attribute.
      e.stopPropagation();
      const keyLen = attrIdx + 1;
      const collapsed = allKeys.filter(k => k.length === keyLen).map(flatKey);

      const updates = {};
      collapsed.forEach(k => {
        updates[k] = true;
      });

      if (rowOrCol) {
        this.setState(state => ({
          collapsedRows: { ...state.collapsedRows, ...updates },
        }));
      } else {
        this.setState(state => ({
          collapsedCols: { ...state.collapsedCols, ...updates },
        }));
      }
    };
  }

  expandAttr(rowOrCol, attrIdx, allKeys) {
    return e => {
      // Expand an entire attribute. This implicitly implies expanding all of the
      // parents as well. It's a bit inefficient but ah well...
      e.stopPropagation();
      const updates = {};
      allKeys.forEach(k => {
        for (let i = 0; i <= attrIdx; i += 1) {
          updates[flatKey(k.slice(0, i + 1))] = false;
        }
      });

      if (rowOrCol) {
        this.setState(state => ({
          collapsedRows: { ...state.collapsedRows, ...updates },
        }));
      } else {
        this.setState(state => ({
          collapsedCols: { ...state.collapsedCols, ...updates },
        }));
      }
    };
  }

  toggleRowKey(flatRowKey) {
    return e => {
      e.stopPropagation();
      this.setState(state => ({
        collapsedRows: {
          ...state.collapsedRows,
          [flatRowKey]: !state.collapsedRows[flatRowKey],
        },
      }));
    };
  }

  toggleColKey(flatColKey) {
    return e => {
      e.stopPropagation();
      this.setState(state => ({
        collapsedCols: {
          ...state.collapsedCols,
          [flatColKey]: !state.collapsedCols[flatColKey],
        },
      }));
    };
  }

  calcAttrSpans(attrArr, numAttrs) {
    // Given an array of attribute values (i.e. each element is another array with
    // the value at every level), compute the spans for every attribute value at
    // every level. The return value is a nested array of the same shape. It has
    // -1's for repeated values and the span number otherwise.

    const spans = [];
    // Index of the last new value
    const li = Array(numAttrs).map(() => 0);
    let lv = Array(numAttrs).map(() => null);
    for (let i = 0; i < attrArr.length; i += 1) {
      // Keep increasing span values as long as the last keys are the same. For
      // the rest, record spans of 1. Update the indices too.
      const cv = attrArr[i];
      const ent = [];
      let depth = 0;
      const limit = Math.min(lv.length, cv.length);
      while (depth < limit && lv[depth] === cv[depth]) {
        ent.push(-1);
        spans[li[depth]][depth] += 1;
        depth += 1;
      }
      while (depth < cv.length) {
        li[depth] = i;
        ent.push(1);
        depth += 1;
      }
      spans.push(ent);
      lv = cv;
    }
    return spans;
  }

  renderColHeaderRow(attrName, attrIdx, pivotSettings) {
    // Render a single row in the column header at the top of the pivot table.

    const {
      rowAttrs,
      colAttrs,
      colKeys,
      visibleColKeys,
      colAttrSpans,
      rowTotals,
      arrowExpanded,
      arrowCollapsed,
      colSubtotalDisplay,
      maxColVisible,
      pivotData,
      namesMapping,
      selectorTitleAttrs,
      valueTitleMap,
    } = pivotSettings;
    const {
      highlightHeaderCellsOnHover,
      omittedHighlightHeaderGroups = [],
      highlightedHeaderCells,
      dateFormatters,
      pinFirstCol,
    } = this.props.tableOptions;

    const spaceCell =
      attrIdx === 0 && rowAttrs.length !== 0 ? (
        <th
          key="padding"
          colSpan={rowAttrs.length}
          rowSpan={colAttrs.length}
          aria-hidden="true"
          style={pinFirstCol ? { position: 'sticky', left: 0 } : undefined}
          ref={el => {
            if (el) {
              const width = el.offsetWidth;
              const table = el.closest('table');
              if (table) {
                table.style.setProperty('--space-cell-width', `${width}px`);
              }
            }
          }}
        />
      ) : null;

    const needToggle =
      colSubtotalDisplay.enabled && attrIdx !== colAttrs.length - 1;
    let arrowClickHandle = null;
    let subArrow = null;
    if (needToggle) {
      arrowClickHandle =
        attrIdx + 1 < maxColVisible
          ? this.collapseAttr(false, attrIdx, colKeys)
          : this.expandAttr(false, attrIdx, colKeys);
      subArrow = attrIdx + 1 < maxColVisible ? arrowExpanded : arrowCollapsed;
    }
    const attrNameCell = (
      <th
        key="label"
        className="pvtAxisLabel"
        style={
          pinFirstCol
            ? {
                position: 'sticky',
                left: 'var(--space-cell-width, 0px)',
              }
            : undefined
        }
      >
        {displayHeaderCell(
          needToggle,
          subArrow,
          arrowClickHandle,
          attrName,
          namesMapping,
          null,
          this.props.columnConfig,
          attrName,
        )}
      </th>
    );

    const attrValueCells = [];
    const rowIncrSpan = rowAttrs.length !== 0 ? 1 : 0;
    // Iterate through columns. Jump over duplicate values.
    let i = 0;
    while (i < visibleColKeys.length) {
      let handleContextMenu;
      const colKey = visibleColKeys[i];
      const colSpan = attrIdx < colKey.length ? colAttrSpans[i][attrIdx] : 1;
      let colLabelClass = 'pvtColLabel';
      if (attrIdx < colKey.length) {
        if (!omittedHighlightHeaderGroups.includes(colAttrs[attrIdx])) {
          if (highlightHeaderCellsOnHover) {
            colLabelClass += ' hoverable';
          }
          handleContextMenu = e =>
            this.props.onContextMenu(e, colKey, undefined, {
              [attrName]: colKey[attrIdx],
            });
        }
        if (
          highlightedHeaderCells &&
          Array.isArray(highlightedHeaderCells[colAttrs[attrIdx]]) &&
          highlightedHeaderCells[colAttrs[attrIdx]].includes(colKey[attrIdx])
        ) {
          colLabelClass += ' active';
        }

        const rowSpan = 1 + (attrIdx === colAttrs.length - 1 ? rowIncrSpan : 0);
        const flatColKey = flatKey(colKey.slice(0, attrIdx + 1));
        const onArrowClick = needToggle ? this.toggleColKey(flatColKey) : null;

        const sortIcon =
          METRIC_KEY === attrName &&
          this.props.selectedSort?.metricName === colKey[attrIdx] &&
          this.props.selectedSort?.columnValue === colKey[0] ? (
            this.props.selectedSort?.sortOrder === 'asc' ? (
              <CaretUpOutlined />
            ) : (
              <CaretDownOutlined />
            )
          ) : null;

        let headerCellFormattedValue =
          dateFormatters &&
          dateFormatters[attrName] &&
          typeof dateFormatters[attrName] === 'function'
            ? dateFormatters[attrName](colKey[attrIdx])
            : colKey[attrIdx];
        headerCellFormattedValue = formatPeriodDisplay(
          attrName,
          colKey[attrIdx],
          headerCellFormattedValue,
        );
        attrValueCells.push(
          <th
            className={colLabelClass}
            key={`colKey-${flatColKey}`}
            colSpan={colSpan}
            rowSpan={rowSpan}
            onClick={this.clickHeaderHandler(
              pivotData,
              colKey,
              this.props.cols,
              attrIdx,
              this.props.tableOptions.clickColumnHeaderCallback,
            )}
            onContextMenu={handleContextMenu}
          >
            {displayHeaderCell(
              needToggle,
              this.state.collapsedCols[flatColKey]
                ? arrowCollapsed
                : arrowExpanded,
              onArrowClick,
              headerCellFormattedValue,
              namesMapping,
              sortIcon,
              this.props.columnConfig,
              attrName,
            )}
          </th>,
        );
      } else if (attrIdx === colKey.length) {
        const rowSpan = colAttrs.length - colKey.length + rowIncrSpan;
        attrValueCells.push(
          <th
            className={`${colLabelClass} pvtSubtotalLabel`}
            key={`colKeyBuffer-${flatKey(colKey)}`}
            colSpan={colSpan}
            rowSpan={rowSpan}
            onClick={this.clickHeaderHandler(
              pivotData,
              colKey,
              this.props.cols,
              attrIdx,
              this.props.tableOptions.clickColumnHeaderCallback,
              true,
            )}
          >
            {t('Subtotal')}
          </th>,
        );
      }
      // The next colSpan columns will have the same value anyway...
      i += colSpan;
    }

    const totalCell =
      attrIdx === 0 && rowTotals ? (
        <th
          key="total"
          className="pvtTotalLabel"
          rowSpan={colAttrs.length + Math.min(rowAttrs.length, 1)}
          onClick={this.clickHeaderHandler(
            pivotData,
            [],
            this.props.cols,
            attrIdx,
            this.props.tableOptions.clickColumnHeaderCallback,
            false,
            true,
          )}
        >
          {t('Total (%(aggregatorName)s)', {
            aggregatorName: t(this.props.aggregatorName),
          })}
        </th>
      ) : null;

    const cells = [spaceCell, attrNameCell, ...attrValueCells, totalCell];
    return <tr key={`colAttr-${attrIdx}`}>{cells}</tr>;
  }

  renderRowHeaderRow(pivotSettings) {
    // Render just the attribute names of the rows (the actual attribute values
    // will show up in the individual rows).

    const {
      rowAttrs,
      colAttrs,
      rowKeys,
      arrowCollapsed,
      arrowExpanded,
      rowSubtotalDisplay,
      maxRowVisible,
      pivotData,
      namesMapping,
    } = pivotSettings;
    const { pinFirstCol } = this.props.tableOptions;
    return (
      <tr key="rowHdr">
        {rowAttrs.map((r, i) => {
          const needLabelToggle =
            rowSubtotalDisplay.enabled && i !== rowAttrs.length - 1;
          let arrowClickHandle = null;
          let subArrow = null;
          if (needLabelToggle) {
            arrowClickHandle =
              i + 1 < maxRowVisible
                ? this.collapseAttr(true, i, rowKeys)
                : this.expandAttr(true, i, rowKeys);
            subArrow = i + 1 < maxRowVisible ? arrowExpanded : arrowCollapsed;
          }
          return (
            <th
              className="pvtAxisLabel"
              key={`rowAttr-${i}`}
              style={
                pinFirstCol
                  ? {
                      position: 'sticky',
                      left:
                        i === 0
                          ? '0px'
                          : `var(--row-attr-cumulative-${i - 1}, 0px)`,
                    }
                  : undefined
              }
              ref={el => {
                if (el) {
                  const width = el.offsetWidth;
                  const table = el.closest('table');
                  if (table) {
                    table.style.setProperty(
                      `--row-attr-width-${i}`,
                      `${width}px`,
                    );
                    let cumulative = 0;
                    for (let j = 0; j <= i; j += 1) {
                      const prevWidth =
                        parseFloat(
                          table.style.getPropertyValue(
                            `--row-attr-width-${j}`,
                          ) || '0px',
                        ) || 0;
                      cumulative += prevWidth;
                    }
                    table.style.setProperty(
                      `--row-attr-cumulative-${i}`,
                      `${cumulative}px`,
                    );
                  }
                }
              }}
            >
              {displayHeaderCell(
                needLabelToggle,
                subArrow,
                arrowClickHandle,
                r,
                namesMapping,
                null,
                this.props.columnConfig,
                r,
              )}
            </th>
          );
        })}
        <th
          className="pvtTotalLabel"
          key="padding"
          style={
            pinFirstCol
              ? {
                  position: 'sticky',
                  left:
                    rowAttrs.length > 0
                      ? `var(--row-attr-cumulative-${rowAttrs.length - 1}, 0px)`
                      : '0px',
                }
              : undefined
          }
          onClick={this.clickHeaderHandler(
            pivotData,
            [],
            this.props.rows,
            0,
            this.props.tableOptions.clickRowHeaderCallback,
            false,
            true,
          )}
        >
          {colAttrs.length === 0
            ? t('Total (%(aggregatorName)s)', {
                aggregatorName: t(this.props.aggregatorName),
              })
            : null}
        </th>
      </tr>
    );
  }

  renderTableRow(rowKey, rowIdx, pivotSettings) {
    // Render a single row in the pivot table.

    const {
      rowAttrs,
      colAttrs,
      rowAttrSpans,
      visibleColKeys,
      pivotData,
      rowTotals,
      rowSubtotalDisplay,
      arrowExpanded,
      arrowCollapsed,
      cellCallbacks,
      rowTotalCallbacks,
      namesMapping,
      selectorTitleAttrs,
      valueTitleMap,
    } = pivotSettings;

    const {
      highlightHeaderCellsOnHover,
      omittedHighlightHeaderGroups = [],
      highlightedHeaderCells,
      cellColorFormatters,
      dateFormatters,
      pinFirstCol,
      pinFirstRow,
    } = this.props.tableOptions;
    const flatRowKey = flatKey(rowKey);

    const colIncrSpan = colAttrs.length !== 0 ? 1 : 0;
    const attrValueCells = rowKey.map((r, i) => {
      let handleContextMenu;
      let valueCellClassName = 'pvtRowLabel';
      if (!omittedHighlightHeaderGroups.includes(rowAttrs[i])) {
        if (highlightHeaderCellsOnHover) {
          valueCellClassName += ' hoverable';
        }
        handleContextMenu = e =>
          this.props.onContextMenu(e, undefined, rowKey, {
            [rowAttrs[i]]: r,
          });
      }
      if (
        highlightedHeaderCells &&
        Array.isArray(highlightedHeaderCells[rowAttrs[i]]) &&
        highlightedHeaderCells[rowAttrs[i]].includes(r)
      ) {
        valueCellClassName += ' active';
      }
      const rowSpan = rowAttrSpans[rowIdx][i];
      if (rowSpan > 0) {
        const flatRowKey = flatKey(rowKey.slice(0, i + 1));
        const colSpan = 1 + (i === rowAttrs.length - 1 ? colIncrSpan : 0);
        const needRowToggle =
          rowSubtotalDisplay.enabled && i !== rowAttrs.length - 1;
        const onArrowClick = needRowToggle
          ? this.toggleRowKey(flatRowKey)
          : null;

        let headerCellFormattedValue =
          dateFormatters && dateFormatters[rowAttrs[i]]
            ? dateFormatters[rowAttrs[i]](r)
            : r;
        headerCellFormattedValue = formatPeriodDisplay(
          rowAttrs[i],
          r,
          headerCellFormattedValue,
        );
        return (
          <th
            key={`rowKeyLabel-${i}`}
            className={valueCellClassName}
            rowSpan={rowSpan}
            colSpan={colSpan}
            style={
              pinFirstCol
                ? {
                    position: 'sticky',
                    zIndex: 3,
                    left:
                      i === 0
                        ? '0px'
                        : `var(--row-attr-cumulative-${i - 1}, 0px)`,
                  }
                : undefined
            }
            onClick={this.clickHeaderHandler(
              pivotData,
              rowKey,
              this.props.rows,
              i,
              this.props.tableOptions.clickRowHeaderCallback,
            )}
            onContextMenu={handleContextMenu}
          >
            {displayHeaderCell(
              needRowToggle,
              this.state.collapsedRows[flatRowKey]
                ? arrowCollapsed
                : arrowExpanded,
              onArrowClick,
              headerCellFormattedValue,
              namesMapping,
              null,
              this.props.columnConfig,
              rowAttrs[i],
            )}
          </th>
        );
      }
      return null;
    });

    const attrValuePaddingCell =
      rowKey.length < rowAttrs.length ? (
        <th
          className="pvtRowLabel pvtSubtotalLabel"
          key="rowKeyBuffer"
          colSpan={rowAttrs.length - rowKey.length + colIncrSpan}
          rowSpan={1}
          onClick={this.clickHeaderHandler(
            pivotData,
            rowKey,
            this.props.rows,
            rowKey.length,
            this.props.tableOptions.clickRowHeaderCallback,
            true,
          )}
        >
          {t('Subtotal')}
        </th>
      ) : null;

    const rowClickHandlers = cellCallbacks[flatRowKey] || {};
    const valueCells = visibleColKeys.map(colKey => {
      const flatColKey = flatKey(colKey);
      const agg = pivotData.getAggregator(rowKey, colKey);
      const aggValue = agg.value();

      const keys = [...rowKey, ...colKey];
      let backgroundColor;
      if (cellColorFormatters) {
        Object.values(cellColorFormatters).forEach(cellColorFormatter => {
          if (Array.isArray(cellColorFormatter)) {
            keys.forEach(key => {
              if (backgroundColor) {
                return;
              }
              cellColorFormatter
                .filter(formatter => formatter.column === key)
                .forEach(formatter => {
                  const formatterResult = formatter.getColorFromValue(aggValue);
                  if (formatterResult) {
                    backgroundColor = formatterResult;
                  }
                });
            });
          }
        });
      }

      const style = agg.isSubtotal
        ? { fontWeight: 'bold' }
        : { backgroundColor };

      let histogramBlock = <div />;
      const foundHistogramCol = this.state.histogramCols.find(
        col => col.colName === colKey[0] && colKey.includes(col.metrics),
      );
      if (foundHistogramCol) {
        const width = this.props.maxValuesMap;
        const mapKey = Array.from(this.props.maxValuesMap.keys()).find(key => {
          const parsed = JSON.parse(key);
          return (
            parsed.includes(foundHistogramCol?.colName) &&
            parsed.includes(foundHistogramCol?.metrics)
          );
        });

        const value = this.props.maxValuesMap.get(mapKey);
        let innerWidth = 0;

        if (value) {
          innerWidth = (aggValue / value.max) * 100;
        }

        histogramBlock = (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${innerWidth}%`,
              height: '100%',
              opacity: 0.5,
              backgroundColor: '#5AC189',
              zIndex: -1,
            }}
          />
        );
      }

      return (
        <td
          role="gridcell"
          className="pvtVal"
          key={`pvtVal-${flatColKey}`}
          onClick={rowClickHandlers[flatColKey]}
          onContextMenu={e => this.props.onContextMenu(e, colKey, rowKey)}
          style={{ ...style, position: 'relative', zIndex: 2 }}
        >
          {histogramBlock}
          {agg.format(aggValue)}
        </td>
      );
    });

    let totalCell = null;
    if (rowTotals) {
      const agg = pivotData.getAggregator(rowKey, []);
      const aggValue = agg.value();
      totalCell = (
        <td
          role="gridcell"
          key="total"
          className="pvtTotal"
          onClick={rowTotalCallbacks[flatRowKey]}
          onContextMenu={e => this.props.onContextMenu(e, undefined, rowKey)}
        >
          {agg.format(aggValue)}
        </td>
      );
    }

    const rowCells = [
      ...attrValueCells,
      attrValuePaddingCell,
      ...valueCells,
      totalCell,
    ];

    const { pinnedRowFlatKey } = this.state;
    const isPinnedRow =
      pinFirstRow && pinnedRowFlatKey && flatKey(rowKey) === pinnedRowFlatKey;

    const rowStyle = isPinnedRow
      ? {
          position: 'sticky',
          top: this.state.theadHeight,
          zIndex: 4,
        }
      : undefined;

    return (
      <tr key={`keyRow-${flatRowKey}`} style={rowStyle}>
        {rowCells}
      </tr>
    );
  }

  renderTotalsRow(pivotSettings) {
    // Render the final totals rows that has the totals for all the columns.

    const {
      rowAttrs,
      colAttrs,
      visibleColKeys,
      rowTotals,
      pivotData,
      colTotalCallbacks,
      grandTotalCallback,
    } = pivotSettings;

    const { pinFirstCol } = this.props.tableOptions;

    const totalLabelCell = (
      <th
        key="label"
        className="pvtTotalLabel pvtRowTotalLabel"
        colSpan={rowAttrs.length + Math.min(colAttrs.length, 1)}
        style={pinFirstCol ? { position: 'sticky', left: 0 } : undefined}
        onClick={this.clickHeaderHandler(
          pivotData,
          [],
          this.props.rows,
          0,
          this.props.tableOptions.clickRowHeaderCallback,
          false,
          true,
        )}
      >
        {t('Total (%(aggregatorName)s)', {
          aggregatorName: t(this.props.aggregatorName),
        })}
      </th>
    );

    const totalValueCells = visibleColKeys.map(colKey => {
      const flatColKey = flatKey(colKey);
      const agg = pivotData.getAggregator([], colKey);
      const aggValue = agg.value();

      return (
        <td
          role="gridcell"
          className="pvtTotal pvtRowTotal"
          key={`total-${flatColKey}`}
          onClick={colTotalCallbacks[flatColKey]}
          onContextMenu={e => this.props.onContextMenu(e, colKey, undefined)}
          style={{ padding: '5px' }}
        >
          {agg.format(aggValue)}
        </td>
      );
    });

    let grandTotalCell = null;
    if (rowTotals) {
      const agg = pivotData.getAggregator([], []);
      const aggValue = agg.value();
      grandTotalCell = (
        <td
          role="gridcell"
          key="total"
          className="pvtGrandTotal pvtRowTotal"
          onClick={grandTotalCallback}
          onContextMenu={e => this.props.onContextMenu(e, undefined, undefined)}
        >
          {agg.format(aggValue)}
        </td>
      );
    }

    const totalCells = [totalLabelCell, ...totalValueCells, grandTotalCell];

    return (
      <tr key="total" className="pvtRowTotals">
        {totalCells}
      </tr>
    );
  }

  visibleKeys(keys, collapsed, numAttrs, subtotalDisplay) {
    return keys.filter(
      key =>
        // Is the key hidden by one of its parents?
        !key.some((k, j) => collapsed[flatKey(key.slice(0, j))]) &&
        // Leaf key.
        (key.length === numAttrs ||
          // Children hidden. Must show total.
          flatKey(key) in collapsed ||
          // Don't hide totals.
          !subtotalDisplay.hideOnExpand),
    );
  }

  isDashboardEditMode() {
    return document.contains(document.querySelector('.dashboard--editing'));
  }

  render() {
    if (this.cachedProps !== this.props) {
      this.cachedProps = this.props;
      this.cachedBasePivotSettings = this.getBasePivotSettings();
    }
    const {
      colAttrs,
      rowAttrs,
      rowKeys,
      colKeys,
      colTotals,
      rowSubtotalDisplay,
      colSubtotalDisplay,
    } = this.cachedBasePivotSettings;

    // Need to account for exclusions to compute the effective row
    // and column keys.
    const visibleRowKeys = this.visibleKeys(
      rowKeys,
      this.state.collapsedRows,
      rowAttrs.length,
      rowSubtotalDisplay,
    );
    const oldVisibleColKeys = this.visibleKeys(
      colKeys,
      this.state.collapsedCols,
      colAttrs.length,
      colSubtotalDisplay,
    );

    const activeKey = oldVisibleColKeys?.[0]?.[0];
    const foundIndexes =
      this.props.colsToDrop?.length > 0
        ? this.props.colsToDrop.map(index => +index - 1)
        : oldVisibleColKeys
            .map((key, index) => ({ key, index }))
            .filter(item => item.key[0] === activeKey)
            .reverse()
            .filter((item, index) => index < this.props.dropMetricsCount)
            .map(item => item.index);

    const visibleColKeys = oldVisibleColKeys.filter(
      (key, index) => !foundIndexes.includes(index),
    );

    const pivotSettings = {
      visibleRowKeys,
      maxRowVisible: Math.max(...visibleRowKeys.map(k => k.length)),
      visibleColKeys,
      maxColVisible: Math.max(...visibleColKeys.map(k => k.length)),
      rowAttrSpans: this.calcAttrSpans(visibleRowKeys, rowAttrs.length),
      colAttrSpans: this.calcAttrSpans(visibleColKeys, colAttrs.length),
      ...this.cachedBasePivotSettings,
    };

    const pageSize = this.props.pageSize || 10;

    const { pinFirstRow } = this.props.tableOptions;

    this.lastVisibleRowKeys = visibleRowKeys;

    const totalPages = Math.max(1, Math.ceil(visibleRowKeys.length / pageSize));
    const { pinnedRowFlatKey } = this.state;

    const pinnedRowIndex =
      pinnedRowFlatKey && visibleRowKeys.length
        ? visibleRowKeys.findIndex(key => flatKey(key) === pinnedRowFlatKey)
        : -1;

    const shouldPinFirstRow = pinFirstRow && pinnedRowIndex !== -1;

    let rowsToRender = [];
    if (shouldPinFirstRow) {
      const pinnedRow = {
        rowKey: visibleRowKeys[pinnedRowIndex],
        actualIdx: pinnedRowIndex,
      };
      const startIdx = (this.state.page - 1) * pageSize;
      const endIdx = this.state.page * pageSize;
      const pageRows = visibleRowKeys.slice(startIdx, endIdx);

      // Remove pinned row from page rows if it's already included on this page
      const pageRowsWithoutPinned = pageRows
        .map((r, idx) => ({ rowKey: r, actualIdx: startIdx + idx }))
        .filter(item => item.actualIdx !== pinnedRowIndex);

      rowsToRender = [pinnedRow, ...pageRowsWithoutPinned];
    } else {
      // Normal pagination without pinned first row
      const startIdx = (this.state.page - 1) * pageSize;
      rowsToRender = visibleRowKeys
        .slice(startIdx, this.state.page * pageSize)
        .map((r, idx) => ({ rowKey: r, actualIdx: startIdx + idx }));
    }

    return (
      <>
        <Styles isDashboardEditMode={this.isDashboardEditMode()}>
          <table className="pvtTable" role="grid">
            <thead ref={this.theadRef}>
              {colAttrs.map((c, j) =>
                this.renderColHeaderRow(c, j, pivotSettings),
              )}
              {rowAttrs.length !== 0 && this.renderRowHeaderRow(pivotSettings)}
            </thead>
            <tbody>
              {rowsToRender.map((item, i) => {
                const { rowKey, actualIdx } = item;
                // For pinned first row, use actualIdx 0 for styling but actualIdx for rowAttrSpans
                const rowIdx = actualIdx;
                return this.renderTableRow(rowKey, rowIdx, pivotSettings);
              })}
              {colTotals && this.renderTotalsRow(pivotSettings)}
            </tbody>
          </table>
        </Styles>
        <div
          style={{
            padding: 8,
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            justifyContent: 'center',
            height: 50,
            position: 'absolute',
            bottom: 0,
            right: 10,
          }}
        >
          <StyledButton
            disabled={this.state.page <= 1}
            onClick={() => this.setPage(1)}
          >
            <DoubleLeftOutlined />
          </StyledButton>
          <StyledButton
            disabled={this.state.page <= 1}
            onClick={() => this.setPage(this.state.page - 1)}
          >
            <LeftOutlined />
          </StyledButton>
          <span>
            {t('Page')} {this.state.page} {t('of')} {totalPages}
          </span>
          <StyledButton
            disabled={this.state.page >= totalPages}
            onClick={() => this.setPage(this.state.page + 1)}
          >
            <RightOutlined />
          </StyledButton>
          <StyledButton
            disabled={this.state.page >= totalPages}
            onClick={() => this.setPage(totalPages)}
          >
            <DoubleRightOutlined />
          </StyledButton>
        </div>
      </>
    );
  }
}

TableRenderer.propTypes = {
  ...PivotData.propTypes,
  tableOptions: PropTypes.object,
  onContextMenu: PropTypes.func,
  selectorTitleAttrs: PropTypes.arrayOf(PropTypes.string),
  valueTitleMap: PropTypes.object,
};
TableRenderer.defaultProps = { ...PivotData.defaultProps, tableOptions: {} };
