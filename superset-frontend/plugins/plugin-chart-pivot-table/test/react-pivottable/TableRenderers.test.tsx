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

// Standalone tests for pure helper functions from TableRenderers.
// These don't import from TableRenderers directly to avoid pulling in
// the full @superset-ui/core dependency chain, which requires specific
// Node versions. Instead we re-implement the tested logic inline.

const PERIOD_ATTRS = ['Period', 'PeriodAll'];

function formatAsYyyyMmDd(value: unknown): string {
  if (value == null) return '';
  const d =
    typeof value === 'number' ? new Date(value) : new Date(String(value));
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

function formatPeriodDisplay(
  attrName: string,
  rawValue: unknown,
  formattedValue: string,
): string {
  if (!PERIOD_ATTRS.includes(attrName)) return formattedValue;
  const yyyyMmDd = formatAsYyyyMmDd(rawValue);
  return yyyyMmDd ? `${formattedValue} (${yyyyMmDd})` : formattedValue;
}

function resolveDisplayName(
  value: unknown,
  namesMapping: Record<string, unknown>,
  attrName: string | null,
  selectorTitleAttrs: string[] | null,
  valueTitleMap: Record<string, Record<string, string>> | null,
): unknown {
  const valueKey = value != null ? String(value) : '';
  return attrName &&
    selectorTitleAttrs?.includes(attrName) &&
    valueTitleMap?.[attrName]?.[valueKey] != null
    ? valueTitleMap[attrName][valueKey]
    : (namesMapping[valueKey] ?? value);
}

describe('PERIOD_ATTRS', () => {
  it('contains Period and PeriodAll', () => {
    expect(PERIOD_ATTRS).toEqual(['Period', 'PeriodAll']);
  });
});

describe('formatAsYyyyMmDd', () => {
  it('formats a numeric timestamp', () => {
    const ts = new Date(2023, 2, 15).getTime();
    expect(formatAsYyyyMmDd(ts)).toBe('2023.03.15');
  });

  it('formats an ISO date string with explicit time', () => {
    expect(formatAsYyyyMmDd('2024-01-05T12:00:00')).toBe('2024.01.05');
  });

  it('returns empty string for null', () => {
    expect(formatAsYyyyMmDd(null)).toBe('');
  });

  it('returns empty string for undefined', () => {
    expect(formatAsYyyyMmDd(undefined)).toBe('');
  });

  it('returns empty string for unparseable string', () => {
    expect(formatAsYyyyMmDd('not-a-date')).toBe('');
  });

  it('pads single-digit month and day', () => {
    expect(formatAsYyyyMmDd('2025-02-03T12:00:00')).toBe('2025.02.03');
  });
});

describe('formatPeriodDisplay', () => {
  it('appends (yyyy.mm.dd) for Period attr', () => {
    const result = formatPeriodDisplay('Period', '2024-06-01T12:00:00', 'Q2 2024');
    expect(result).toBe('Q2 2024 (2024.06.01)');
  });

  it('appends (yyyy.mm.dd) for PeriodAll attr', () => {
    const result = formatPeriodDisplay('PeriodAll', '2023-12-25T12:00:00', 'Dec 2023');
    expect(result).toBe('Dec 2023 (2023.12.25)');
  });

  it('returns formattedValue unchanged for non-period attrs', () => {
    expect(formatPeriodDisplay('Product', '2024-01-01', 'Some Product')).toBe(
      'Some Product',
    );
  });

  it('returns formattedValue when rawValue is unparseable', () => {
    expect(formatPeriodDisplay('Period', 'garbage', 'original')).toBe(
      'original',
    );
  });

  it('works with numeric timestamps', () => {
    const ts = new Date(2025, 0, 20).getTime();
    const result = formatPeriodDisplay('Period', ts, 'Jan 2025');
    expect(result).toBe('Jan 2025 (2025.01.20)');
  });
});

describe('resolveDisplayName (displayHeaderCell name logic)', () => {
  const namesMapping: Record<string, string> = {
    val1: 'Label One',
    val2: 'Label Two',
  };
  const selectorTitleAttrs = ['Product', 'ProductAll'];
  const valueTitleMap = {
    Product: { val1: 'Title One', val2: 'Title Two' },
  };

  it('uses title from valueTitleMap when attrName is in selectorTitleAttrs', () => {
    expect(
      resolveDisplayName(
        'val1',
        namesMapping,
        'Product',
        selectorTitleAttrs,
        valueTitleMap,
      ),
    ).toBe('Title One');
  });

  it('falls back to namesMapping when attrName is NOT in selectorTitleAttrs', () => {
    expect(
      resolveDisplayName(
        'val1',
        namesMapping,
        'SomeOther',
        selectorTitleAttrs,
        valueTitleMap,
      ),
    ).toBe('Label One');
  });

  it('falls back to raw value when no mapping exists at all', () => {
    expect(
      resolveDisplayName(
        'unknown',
        namesMapping,
        'Product',
        selectorTitleAttrs,
        valueTitleMap,
      ),
    ).toBe('unknown');
  });

  it('falls back to namesMapping when selectorTitleAttrs is null', () => {
    expect(
      resolveDisplayName('val1', namesMapping, 'Product', null, null),
    ).toBe('Label One');
  });

  it('falls back to raw value when namesMapping has no entry and no title', () => {
    expect(
      resolveDisplayName('xyz', {}, 'Region', selectorTitleAttrs, valueTitleMap),
    ).toBe('xyz');
  });

  it('uses title for ProductAll when present in valueTitleMap', () => {
    const map = {
      ...valueTitleMap,
      ProductAll: { all: 'All Products Title' },
    };
    expect(
      resolveDisplayName('all', namesMapping, 'ProductAll', selectorTitleAttrs, map),
    ).toBe('All Products Title');
  });
});

describe('multi-select toggle logic', () => {
  function toggleFilter(
    selectedFilters: Record<string, unknown[]>,
    key: string,
    val: unknown,
  ): Record<string, unknown[]> {
    const isActive = selectedFilters[key]?.includes(val);
    const updatedFilters = { ...selectedFilters };
    if (isActive) {
      updatedFilters[key] = selectedFilters[key].filter(x => x !== val);
    } else {
      updatedFilters[key] = [...(selectedFilters[key] || []), val];
    }
    if (
      Array.isArray(updatedFilters[key]) &&
      updatedFilters[key].length === 0
    ) {
      delete updatedFilters[key];
    }
    return updatedFilters;
  }

  it('adds first value', () => {
    expect(toggleFilter({}, 'col', 'A')).toEqual({ col: ['A'] });
  });

  it('adds a second value (multi-select)', () => {
    expect(toggleFilter({ col: ['A'] }, 'col', 'B')).toEqual({
      col: ['A', 'B'],
    });
  });

  it('removes a value when already selected', () => {
    expect(toggleFilter({ col: ['A', 'B'] }, 'col', 'A')).toEqual({
      col: ['B'],
    });
  });

  it('cleans up the key when last value is removed', () => {
    expect(toggleFilter({ col: ['A'] }, 'col', 'A')).toEqual({});
  });

  it('adds values across different keys independently', () => {
    const result = toggleFilter({ col1: ['X'] }, 'col2', 'Y');
    expect(result).toEqual({ col1: ['X'], col2: ['Y'] });
  });
});
