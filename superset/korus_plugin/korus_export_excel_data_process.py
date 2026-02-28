from __future__ import annotations
from typing import Any, TYPE_CHECKING
from pandas import MultiIndex
from functools import partial
from superset.korus_plugin.korus_export_enum import ExcelExportHeaderKey
from superset.connectors.sqla.models import BaseDatasource
from superset.constants import (
    NO_SELECTOR, 
    PERIOD_MAPPING_SELECTOR,
    COMPARISON_PERIOD_TYPES,
    PERIOD_COLUMN_NAME,
    EXCEL_EXPORT_PERIOD_COL_NAME,
    EXCEL_EXPORT_MAPPING_SEL_LABELS_TO_DF,
    EXCEL_EXPORT_MAPPING_SEL_KEYS_TO_DF,
    EXCEL_EXPORT_FRONTAGG_TO_BACKAGG,
    EXCEL_EXPORT_DEFAULT_REPLACE,
    EXCEL_EXPORT_DEFAULT_REPLACE_WITH,
    EXCEL_EXPORT_DEFAULT_REMOVE,
    EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_TYPE,
    EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_LEVEL,
    SelectorKeys,
)

if TYPE_CHECKING:
    from superset.common.query_object import QueryObject
    from pandas import DataFrame

def korus_extract_excel_headers_from_query_object(
        query: QueryObject, 
        header_options: dict, 
        period_datasource: BaseDatasource
    ) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    selectors_header_keys_upper = [
        key.upper() for key in header_options.keys() if header_options[key]["Type"] == ExcelExportHeaderKey.SELECTOR_DATE 
    ]
    export_data_header_keys_upper = [
        key.upper() for key in header_options.keys() if header_options[key]["Type"] == ExcelExportHeaderKey.EXPORTDATA
    ]
    separator_header_keys_upper = [
        key.upper() for key in header_options.keys() if header_options[key]["Type"] == ExcelExportHeaderKey.SEPARATOR
    ]
    headers = []
    headers_sorting = {}
    headers_sorting_helper = {}
    period_list = []
    selector_filters = []
    has_comparison_period = False

    if query.rls_restriction:
        if "value" in query.rls_restriction and "column" in query.rls_restriction: 
            selector_filters = [{
                'col' : query.rls_restriction["column"],
                'val' : query.rls_restriction["value"]
            }]

    period_selector_value = None
    # добавляем в заголовки информацию о периодах
    for selector in query.selectors:
        type_selector_upper = selector["type_selector"].upper()
        # Обрабатываем только селекторы по периодам
        
        if type_selector_upper in selectors_header_keys_upper:
            header_option = header_options[type_selector_upper]

            if header_option["Location"] in selector:
                selector_value = selector[header_option["Location"]]
                cleaned_selector_value = ''

                # проверяем селекторы на наличие значений
                if isinstance(selector_value, list) and selector_value[0] != NO_SELECTOR:
                    cleaned_selector_value = selector_value
                elif isinstance(selector_value, str) and selector_value != NO_SELECTOR:
                    cleaned_selector_value = selector_value

                if cleaned_selector_value:
                    if type_selector_upper == 'PERIOD':
                        period_selector_value = selector_value
                        period_selector_type = selector["period_selector_type"]
                        period_list = []
                        period_list_export = []
                        if period_selector_type == 'Predefined':
                            if selector_value in PERIOD_MAPPING_SELECTOR:
                                period_df = period_datasource.get_periods_by_selected_value(
                                    selected_period = selector_value,
                                    period_column_name = PERIOD_COLUMN_NAME.upper(),
                                    selector_filters = selector_filters,
                                    column_to_return = EXCEL_EXPORT_PERIOD_COL_NAME.upper()
                                )
                                period_list = period_df[PERIOD_COLUMN_NAME.upper()].tolist()
                                period_list_export = period_df[EXCEL_EXPORT_PERIOD_COL_NAME.upper()].tolist()

                        elif period_selector_type == 'Custom':
                            period_df = period_datasource.get_custom_periods_by_selected_value(
                                selected_period = selector_value,
                                period_column_name = PERIOD_COLUMN_NAME.upper(),
                                selector_filters = selector_filters,
                                column_to_return = EXCEL_EXPORT_PERIOD_COL_NAME.upper()
                            )
                            period_list = period_df[PERIOD_COLUMN_NAME.upper()].tolist()
                            period_list_export = period_df[EXCEL_EXPORT_PERIOD_COL_NAME.upper()].tolist()
                        
                        if period_list_export:
                            period_set = set(period_list_export)
                            if len(period_set) > 1:
                                start_period, *_, end_period = period_list_export
                                header_value = f"{start_period} - {end_period}"
                            else:
                                header_value = ", ".join(period_set)
                            
                            # добавляем к списку заголовков
                            headers.append({
                                'Name' : selector["label_selector"],
                                'Value' : header_value,
                                'Sort' : header_option["Sort"],
                            })
                            # добавляем к словарю сортировки заголовков
                            headers_sorting[EXCEL_EXPORT_MAPPING_SEL_KEYS_TO_DF[type_selector_upper]] = { 
                                item : i for i, item in enumerate(period_list) 
                            }
                    
                    elif type_selector_upper == 'COMPARISON PERIOD':
                        has_comparison_period = True
                        comparison_period_type_selector_upper = type_selector_upper
                        comparison_period_value = selector_value
                        comparison_period_selector_type = selector["comparison_period_selector_type"]
                        comparison_period_name = selector["label_selector"]
                        comparison_period_sort = header_option["Sort"]
        
    # обрабатываем сравнительный период при наличии
    if has_comparison_period and period_list:
        comparison_period_list = []
        comparison_period_list_export = []

        if comparison_period_selector_type == 'Predefined':
            if comparison_period_value == COMPARISON_PERIOD_TYPES["ANALOGOUS"]["value"]:
                comparison_period_df = period_datasource.get_comparison_periods_year_analogous(
                    selected_periods = period_list,
                    period_column_name = PERIOD_COLUMN_NAME.upper(),
                    selector_filters = selector_filters,
                    column_to_return = EXCEL_EXPORT_PERIOD_COL_NAME.upper()
                )
                comparison_period_list = comparison_period_df[PERIOD_COLUMN_NAME.upper()].tolist()
                comparison_period_list_export = comparison_period_df[EXCEL_EXPORT_PERIOD_COL_NAME.upper()].tolist()

            elif comparison_period_value == COMPARISON_PERIOD_TYPES["PREVIOUS"]["value"]:
                group_by_period = getattr(query, 'group_by_period', False)
                if group_by_period and period_selector_value in ('YTD_month', 'YTD_week'):
                    comparison_period_df = period_datasource.get_comparison_periods_year_analogous(
                        selected_periods=period_list,
                        period_column_name=PERIOD_COLUMN_NAME.upper(),
                        selector_filters=selector_filters,
                        column_to_return=EXCEL_EXPORT_PERIOD_COL_NAME.upper()
                    )
                else:
                    comparison_period_df = period_datasource.get_comparison_periods_previous(
                        selected_periods=period_list,
                        period_column_name=PERIOD_COLUMN_NAME.upper(),
                        selector_filters=selector_filters,
                        column_to_return=EXCEL_EXPORT_PERIOD_COL_NAME.upper(),
                        group_by_period=group_by_period
                    )
                comparison_period_list = comparison_period_df[PERIOD_COLUMN_NAME.upper()].tolist()
                comparison_period_list_export = comparison_period_df[EXCEL_EXPORT_PERIOD_COL_NAME.upper()].tolist() 

        elif comparison_period_selector_type == 'Custom':
            comparison_period_df = period_datasource.get_custom_periods_by_selected_value(
                selected_period = comparison_period_value,
                period_column_name = PERIOD_COLUMN_NAME.upper(),
                selector_filters = selector_filters,
                column_to_return = EXCEL_EXPORT_PERIOD_COL_NAME.upper()
            )
            comparison_period_list = comparison_period_df[PERIOD_COLUMN_NAME.upper()].tolist()
            comparison_period_list_export = comparison_period_df[EXCEL_EXPORT_PERIOD_COL_NAME.upper()].tolist()

        if comparison_period_list_export:
            comparison_period_set = set(comparison_period_list_export)
            if len(comparison_period_set) > 1:
                start_period, *_, end_period = comparison_period_list_export
                header_value = f"{start_period} - {end_period}"
            else:
                header_value = ", ".join(comparison_period_set)
            
            # добавляем к списку заголовков
            headers.append({
                'Name' : comparison_period_name,
                'Value' : header_value,
                'Sort' : comparison_period_sort,
            })
            # добавляем к словарю сортировки заголовков
            headers_sorting[EXCEL_EXPORT_MAPPING_SEL_KEYS_TO_DF[comparison_period_type_selector_upper]] = { 
                item : i for i, item in enumerate(comparison_period_list + period_list)
            }

    # добавляем в заголовки название дашборда, графика, компанию и ордер
    if query.korus_export_info:
        for key, value in query.korus_export_info.items():
            if key.upper() in export_data_header_keys_upper:
                # добавляем к списку заголовков
                header_option = header_options[key.upper()]
                headers.append({
                    'Name' : header_option["Label"],
                    'Value' : value[header_option["Location"]],
                    'Sort' : header_option["Sort"],
                })
            elif key == 'selected_selectors':
                for key_item, value_item in value.items():
                    key_item_upper = key_item.upper()
                    if value_item["items"]:
                        # добавляем к списку заголовков
                        header_option = header_options[key_item_upper]
                        headers.append({
                            'Name' : header_option["Label"],
                            'Value' : ", ".join(
                                i[header_option["Location"]] for i in value_item["items"]
                            ),
                            'Sort' : header_option["Sort"],
                        })

                        # подготовим словари для сортировки заголовков
                        headers_sorting_helper[f"{key_item_upper}_key"] = {item["key"]: i for i, item in enumerate(value_item["items"])}
                        headers_sorting_helper[f"{key_item_upper}_label"] = {item["label"]: i for i, item in enumerate(value_item["items"])}

        # добавляем к словарю сортировки заголовков - рынки100 и рынки надо объединить в один
        markets_100 = SelectorKeys.MARKETS_100.upper()
        markets = SelectorKeys.MARKETS.upper()
        markets_100_key = headers_sorting_helper.get(f"{markets_100}_key", {})
        markets_100_label = headers_sorting_helper.get(f"{markets_100}_label", {})
        markets_key = headers_sorting_helper.get(f"{markets}_key", {})
        markets_label = headers_sorting_helper.get(f"{markets}_label", {})

        headers_sorting[EXCEL_EXPORT_MAPPING_SEL_KEYS_TO_DF[markets]] = _merge_headers_sorting(markets_100_key, markets_key)
        headers_sorting[EXCEL_EXPORT_MAPPING_SEL_LABELS_TO_DF[markets]] = _merge_headers_sorting(markets_100_label, markets_label)
        
        # добавляем к словарю сортировки заголовков - продукты100 и продукты надо объединить в один
        products_100 = SelectorKeys.PRODUCTS_100.upper()
        products = SelectorKeys.PRODUCTS.upper()
        products_100_key = headers_sorting_helper.get(f"{products_100}_key", {})
        products_100_label = headers_sorting_helper.get(f"{products_100}_label", {})
        products_key = headers_sorting_helper.get(f"{products}_key", {})
        products_label = headers_sorting_helper.get(f"{products}_label", {})

        headers_sorting[EXCEL_EXPORT_MAPPING_SEL_KEYS_TO_DF[products]] = _merge_headers_sorting(products_100_key, products_key)
        headers_sorting[EXCEL_EXPORT_MAPPING_SEL_LABELS_TO_DF[products]] = _merge_headers_sorting(products_100_label, products_label)        

    # добавляем в заголовки разделители
    for header in separator_header_keys_upper:
        header_option = header_options[header]
        headers.append({
            'Name' : header_option["Label"],
            'Value' : "",
            'Sort' : header_option["Sort"],
        })

    return (headers, headers_sorting)


def _merge_headers_sorting(first: dict[str, int], second: dict[str, int]) -> dict[str, int]:
    if first.values():
        second_dict_sort_start = max(first.values()) + 1
    else:
        second_dict_sort_start = 0
    
    new_second = { k : second_dict_sort_start + v for k,v in second.items()  }
    return first | new_second


def _build_map(data : list[dict[str, str]], data_key: str) -> dict[str, int]:
    return {item[data_key] : i for i, item in enumerate(data)}


def _extract_fulldesc_format_options(form_data: dict[str, Any]) -> tuple[str, int]:
    customizeOptions = form_data.get("customizeOptions", {})
    lastNOptions = customizeOptions.get("lastNOptions", {})
    columnFormatOptions = lastNOptions.get("chartLevel", {})
    format_type = columnFormatOptions.get("type"  ,EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_TYPE)

    try:
        format_level = int(columnFormatOptions.get("customLevel", EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_LEVEL))
    except ValueError:
        format_level = EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_LEVEL

    return (format_type, format_level)


def df_replace_string(
    df: DataFrame,
    columns_to_replace_in: list[str],
    string_to_replace: str = EXCEL_EXPORT_DEFAULT_REPLACE,
    string_to_replace_with: str = EXCEL_EXPORT_DEFAULT_REPLACE_WITH
) -> DataFrame:
    
    for column in df.select_dtypes(include=["object"]).columns:
        if column in columns_to_replace_in:
            df[column] = df[column].str.replace(string_to_replace, string_to_replace_with)

    return df


def replace_string(
    original: str,
    string_to_replace: str = EXCEL_EXPORT_DEFAULT_REPLACE,
    string_to_replace_with: str = EXCEL_EXPORT_DEFAULT_REPLACE_WITH
) -> str:
    return original.replace(string_to_replace, string_to_replace_with) if isinstance(original, str) else original


def df_format_column(
    df: DataFrame,
    columns_to_replace_in: list[str],
    string_to_replace: str = EXCEL_EXPORT_DEFAULT_REPLACE,
    string_to_replace_with: str = EXCEL_EXPORT_DEFAULT_REPLACE_WITH,
    string_format_type: str = EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_TYPE,
    string_format_level: int = EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_LEVEL
) -> DataFrame:

    for column in df.select_dtypes(include=["object"]).columns:
        if column in columns_to_replace_in:
            # если отображение как есть, то используем встроенный векторный метод для скорости
            if string_format_type == 'full':
                df[column] = df[column].str.replace(string_to_replace, string_to_replace_with)
            else:
                df[column] = df[column].apply(
                    format_column,
                    args=(string_to_replace, string_to_replace_with, string_format_type, string_format_level)
                )
    
    return df


def format_column(
    original: str,
    string_to_replace: str = EXCEL_EXPORT_DEFAULT_REPLACE,
    string_to_replace_with: str = EXCEL_EXPORT_DEFAULT_REPLACE_WITH,
    string_format_type: str = EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_TYPE,
    string_format_level: int = EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_LEVEL
) -> str:
    # работаем только со строками
    if not isinstance(original, str):
        return original
    
    if string_format_type == 'full':
        return original.replace(string_to_replace, string_to_replace_with)

    # Для остальных опций нам нужен список частей
    splited_values = original.split(string_to_replace)

    if string_format_type == 'short':
        return splited_values[-1]

    if string_format_type == 'custom' and isinstance(string_format_level, int):
        clean_level = max(1, min(string_format_level, len(splited_values)))
        # Срез последних N элементов и объединение
        return string_to_replace_with.join(splited_values[-clean_level:])

    return original


def df_remove_all_after_string(
    df: DataFrame,
    columns_to_replace_in: list[str],
    remove_after: str = EXCEL_EXPORT_DEFAULT_REMOVE
) -> DataFrame:
    
    remove_after = remove_after.replace('|', '\|')
    regex_pattern = r'(.*)({}.*)'.format(remove_after)
    replacement = lambda x: x.group(1)

    for column in df.select_dtypes(include=["object"]).columns:
        if column in columns_to_replace_in:
            df[column] = df[column].str.replace(regex_pattern, replacement, regex=True)

    return df


def remove_all_after_string(
    original: str,
    remove_after: str = EXCEL_EXPORT_DEFAULT_REMOVE
) -> str:
    return original.split(remove_after)[0] if isinstance(original, str) and remove_after in original else original


def korus_excel_export_pre_process(df: DataFrame, viz_params: dict[str, Any]) -> DataFrame:
    # обрабатываем все текстовые колонки
    pre_process_columns = [column for column in df.select_dtypes(include=["object"]).columns]
    # соберем параметры обработки текстовых колонок
    string_to_replace = EXCEL_EXPORT_DEFAULT_REPLACE
    string_to_replace_with = EXCEL_EXPORT_DEFAULT_REPLACE_WITH
    string_format_type = viz_params.get("fulldescFormatType", EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_TYPE)
    string_format_level = viz_params.get("fulldescFormatLevel", EXCEL_EXPORT_DEFAULT_REPLACE_FORMAT_LEVEL)

    # убираем спец символы в названии колонок
    df = df.rename(remove_all_after_string, axis='columns')
    # убираем спец символы в значениях
    df = df_remove_all_after_string(df, pre_process_columns)

    # создадим функцию чтобы использовать её в df.rename
    partial_function = partial(
        format_column,
        string_to_replace = string_to_replace,
        string_to_replace_with = string_to_replace_with,
        string_format_type = string_format_type,
        string_format_level = string_format_level
    )
    # убираем спец символы в названии колонок
    df = df.rename(partial_function, axis='columns')
    # убираем спец символы в значениях
    df = df_format_column(
        df, 
        pre_process_columns,
        string_to_replace = string_to_replace,
        string_to_replace_with = string_to_replace_with,
        string_format_type = string_format_type,
        string_format_level = string_format_level
    )

    return df


def korus_excel_export_get_viz_params(viz_type: str, form_data: dict[str, Any]) -> dict[str, Any]:
    viz_processors = {
        "bar-custom-stack": _process_viz_params_bar_custom_stack,
        "custom_pivot_table" : _process_viz_params_custom_pivot_table,
        "table" : _process_viz_params_table,
    }
    processor = viz_processors.get(viz_type, _process_viz_params_default)
    return processor(form_data)

   
def korus_excel_export_get_data_df(df: DataFrame, viz_type: str, viz_params: dict[str, Any]) -> DataFrame:
    viz_processors = {
        "bar-custom-stack": _process_viztype_bar_custom_stack,
        "custom_pivot_table" : _process_viztype_custom_pivot_table,
        "table" : _process_viztype_table,
    }

    processor = viz_processors.get(viz_type, _process_viztype_default)
    df = korus_excel_export_pre_process(df, viz_params)
    return processor(df, viz_params)


def _process_viz_params_default(form_data: dict[str, Any]) -> dict[str, Any]:
    # форматирование fulldesc колонки
    format_type, format_level = _extract_fulldesc_format_options(form_data)

    result = {
        "excelDataframeSorting" : form_data.get("excelDataframeSorting", {}),
        "fulldescFormatType" : format_type,
        "fulldescFormatLevel" : format_level,
    }

    return result


def _process_viztype_default(df: DataFrame, viz_params: dict[str, Any]) -> DataFrame:
    return df


def _process_viz_params_table(form_data: dict[str, Any]) -> dict[str, Any]:
    # обработка списка словарей фактов
    metrics_keys = ["metrics", "metrics_b"]
    metrics = []
    for k, v in form_data.items():
        if k in metrics_keys:
            metrics.extend(v)
    
    metrics_sort = [ v["label"] for v in metrics ]

    # обработка списка строк или словарей
    groupby = form_data.get("groupby",[])
    groupby_sort = [ 
        v["label"] if isinstance(v, dict) else v
        for v in groupby
    ]

    cols_to_drop = form_data.get("colsToDrop", [])
    cols_to_drop_0_based = [a - 1 for a in cols_to_drop if (a - 1) >= 0]

    # форматирование fulldesc колонки
    format_type, format_level = _extract_fulldesc_format_options(form_data)

    #последовательность колонок таблицы = сначала groupby, потом metrics
    result = {
        "columnList" : groupby_sort + metrics_sort,
        "colsToDrop" : cols_to_drop_0_based,
        "excelDataframeSorting" : form_data.get("excelDataframeSorting", {}),
        "fulldescFormatType" : format_type,
        "fulldescFormatLevel" : format_level,
    }
    return result


def _process_viztype_table(df: DataFrame, viz_params: dict[str, Any]) -> DataFrame:
    # забираем параметры для данного типа визуализации
    cols_to_drop = viz_params["colsToDrop"]
    column_list = viz_params["columnList"]

    # убираем колонки которые скрыли в визуализации
    cols_to_drop_cleaned = [col for col in cols_to_drop if 0 <= col < len(df.columns)]
    df = df.drop(df.columns[cols_to_drop_cleaned], axis='columns')

    # устанавливаем корректную последовательность колонок
    export_col_list = [ col for col in column_list if col in df.columns ]
    skipped_col_list = [col for col in df.columns if col not in export_col_list]
    df = df[export_col_list + skipped_col_list]
    return df


def _process_viz_params_bar_custom_stack(form_data: dict[str, Any]) -> dict[str, Any]:
    result = {
        "groupby" : form_data["groupby"],
        "x_axis" : form_data["x_axis"],
        "stackByDimension" : form_data["stackByDimension"],
        "stackDimension" : form_data["stackDimension"],
        "excelDataframeSorting" : form_data.get("excelDataframeSorting", {}),
    }

    # форматирование fulldesc колонки
    format_type, format_level = _extract_fulldesc_format_options(form_data)
    result["fulldescFormatType"] = format_type
    result["fulldescFormatLevel"] = format_level

    _korus_export_info = form_data.get(
        "korusExportInfo",  {
            "selected_selectors": {
                "markets" : {"items": [{"key": "", "label": ""}]},
                "products" : {"items": [{"key": "", "label": ""}]}
            }
        }
    )

    # необязательные поля
    # stackDimensionSubstitute -> market
    stackDimensionSubstitute = form_data.get("stackDimensionSubstitute", None)
    if stackDimensionSubstitute:
        result["stackDimensionSubstitute"] = stackDimensionSubstitute

    column_map_key = "key" if stackDimensionSubstitute else "label"
    result["excelDataframeSorting"]["columnSort"] = _build_map(_korus_export_info["selected_selectors"]["markets"]["items"], column_map_key)

    # dimensionSubstitute -> product
    dimensionSubstitute = form_data.get("dimensionSubstitute", None)
    if dimensionSubstitute:
        result["dimensionSubstitute"] = dimensionSubstitute

    index_map_key = "key" if dimensionSubstitute else "label"
    result["excelDataframeSorting"]["indexSort"] = _build_map(_korus_export_info["selected_selectors"]["products"]["items"], index_map_key)

    useFacts = form_data.get("useFacts", False)
    if useFacts:
        result["groupbySeparator"] = "|"
    else:
        result["groupbySeparator"] = ","

    return result


def _process_viztype_bar_custom_stack(df: DataFrame, viz_params: dict[str, Any]) -> DataFrame:
    # забираем параметры для данного типа визуализации
    group_by = viz_params["groupby"]
    group_by_sep = viz_params["groupbySeparator"]
    period_column = viz_params["x_axis"]
    group_column_1 = viz_params["stackDimension"]
    group_column_1_sub = viz_params.get("stackDimensionSubstitute", "")
    group_column_2_sub = viz_params.get("dimensionSubstitute", "")
    index_sort_map = viz_params["excelDataframeSorting"]["indexSort"]
    column_sort_map = viz_params["excelDataframeSorting"]["columnSort"]
    period_sort_map = viz_params["excelDataframeSorting"][period_column]
    index_sort_name = "index_sort"
    column_sort_name = "column_sort"
    period_sort_name = "period_sort"
    # достаем название колонки которой нет в параметрах
    group_column_2 = [c for c in group_by if c not in [group_column_1, group_column_1_sub, group_column_2_sub]][0]

    # превратим наши данные в длинную таблицу
    long_df = df.melt(id_vars=period_column, var_name="metric", value_name="value")
    # разделим колонку с названием на отдельные колонки
    long_df[group_by] =  long_df["metric"].str.split(group_by_sep, expand=True)
    long_df[group_by] =  long_df[group_by].apply(lambda x: x.str.strip())

    # сохраняем в переменную по какой колонке производится сортировка
    index_sort_column = group_column_2_sub if group_column_2_sub else group_column_2
    column_sort_column = group_column_1_sub if group_column_1_sub else group_column_1

    # добавим колонки сортировки и производим сортировку
    long_df[index_sort_name] = long_df[index_sort_column].map(index_sort_map).fillna(9999999)
    long_df[column_sort_name] = long_df[column_sort_column].map(column_sort_map).fillna(9999999)
    long_df[period_sort_name] = long_df[period_column].map(period_sort_map).fillna(9999999)

    long_df = long_df.sort_values(by=[index_sort_name, column_sort_name, period_sort_name], ascending=True)

    # разбиваем датафрейм
    if group_column_2_sub:
        index_list = [index_sort_name, group_column_2_sub, group_column_2]
        drop_index_list = [index_sort_name, group_column_2_sub]
    else:
        index_list = [index_sort_name, group_column_2]
        drop_index_list = [index_sort_name]

    if group_column_1_sub:
        column_list = [column_sort_name, group_column_1_sub, group_column_1, period_sort_name, period_column]
        drop_column_list = [column_sort_name, group_column_1_sub, period_sort_name]
    else:
        column_list = [column_sort_name, group_column_1, period_sort_name, period_column]
        drop_column_list = [column_sort_name, period_sort_name]

    # пересобираем датафрейм
    long_df = long_df.pivot(
        index = index_list,
        columns = column_list,
        values = "value"
    )

    # убираем лишние уровни
    long_df = long_df.droplevel(drop_index_list, axis='index')
    long_df = long_df.droplevel(drop_column_list, axis='columns')

    return long_df


def _process_viz_params_custom_pivot_table(form_data: dict[str, Any]) -> dict[str, Any]:
    cols_to_drop = form_data.get("colsToDrop", [])
    cols_to_drop_0_based = [a - 1 for a in cols_to_drop if (a - 1) >= 0]

    group_by_rows = form_data["groupbyRows"]
    group_by_rows_labels = [
        v["label"] if isinstance(v, dict) else v
        for v in group_by_rows
    ]

    group_by_columns = form_data["groupbyColumns"]
    group_by_columns_labels = [ 
        v["label"] if isinstance(v, dict) else v
        for v in group_by_columns
    ]

    # обработка флага transposePivot, меняем местами группировку по колонкам и строкам
    if form_data.get("transposePivot", False):
        group_by_rows_labels, group_by_columns_labels = group_by_columns_labels, group_by_rows_labels

    # обработка фактов
    combine_metric = form_data.get("combineMetric", True)
    metrics = form_data.get("metrics", [])
    metric_labels = []
    metric_sort = {}
    metric_agg = {}
    for i, v in enumerate(metrics):
        metric_labels.append(v["label"])
        metric_sort[v["label"]] = i
        metric_agg[v["label"]] = EXCEL_EXPORT_FRONTAGG_TO_BACKAGG.get(v["aggregate"])

    # добавляем сортировку по label аналогичную сортировке по sqlExpression
    excelDataframeSorting = form_data.get("excelDataframeSorting", {})
    excelDataframeSorting["metrics"] = metric_sort

    for v in group_by_columns + group_by_rows:
        if isinstance(v, dict):
            sql_expression = v["sqlExpression"]
            label = v["label"]

            if sql_expression in excelDataframeSorting:
                excelDataframeSorting[label] = excelDataframeSorting[sql_expression]

    # форматирование fulldesc колонки
    format_type, format_level = _extract_fulldesc_format_options(form_data)

    result = {
        "colsToDrop" : cols_to_drop_0_based,
        "combineMetric" : combine_metric,
        "metricList" : metric_labels,
        "metricAggregateFunctions" : metric_agg,
        "groupbyRows" : group_by_rows_labels,
        "groupbyColumns" : group_by_columns_labels,
        "excelDataframeSorting" : excelDataframeSorting,
        "fulldescFormatType" : format_type,
        "fulldescFormatLevel" : format_level,
    }

    return result


def _process_viztype_custom_pivot_table(df: DataFrame, viz_params: dict[str, Any]) -> DataFrame:
    # забираем параметры для данного типа визуализации
    cols_to_drop = viz_params["colsToDrop"]
    combine_metric = viz_params["combineMetric"]
    metrics_labels = viz_params["metricList"]
    metrics_aggregate = viz_params["metricAggregateFunctions"]
    group_by_rows = viz_params["groupbyRows"]
    group_by_columns = viz_params["groupbyColumns"]
    dataframeSorting = viz_params["excelDataframeSorting"]
    metrics_name = "metrics"
    metrics_sorting_name = f"{metrics_name}_sorting"
    metrics_sorting = dataframeSorting[metrics_name]

    # сформируем колонки по которым производится сортировка
    rows_sorting = []
    columns_sorting = []
    general_sorting = []
    for col in df.columns:
        if col in dataframeSorting.keys():
            sort_col_name = f"{col}_sorting"
            df[sort_col_name] = df[col].map(dataframeSorting[col]).fillna(9999999)

            if col in group_by_columns:
                columns_sorting.append(sort_col_name)
            elif col in group_by_rows:
                rows_sorting.append(sort_col_name)
            else:
                general_sorting.append(sort_col_name)

    index_columns = rows_sorting + group_by_rows
    column_columns = columns_sorting + group_by_columns

    # пересобираем датафрейм
    df = df.pivot_table(
        index = index_columns,
        columns = column_columns,
        values=metrics_labels,
        aggfunc=metrics_aggregate,
        fill_value=0
    )

    # присвоим имя объединенному столбцу фактов и создадим столбец сортировки для него
    df.columns = df.columns.set_names(metrics_name, level=0)

    # получаем позицию столбца фактов.
    metrics_level_index = df.columns.names.index(metrics_name)
    # получаем значения для столбца сортировки
    sorting_values = df.columns.get_level_values(metrics_name).map(metrics_sorting).fillna(9999999) 
    # создаём новый колоночный мультииндекс из текущего
    current_index = df.columns.to_frame()
    current_index.insert(metrics_level_index, metrics_sorting_name, sorting_values)
    new_index = MultiIndex.from_frame(current_index)
    # заменим индекс в датафрейме
    df.columns = new_index
    
    # флаг combineMetric если True, то факты идут последним уровнем, если False, то факты идут первым уровнем
    if combine_metric:
        df.columns = df.columns.reorder_levels(order=column_columns + [metrics_sorting_name, metrics_name])
    else:
        df.columns = df.columns.reorder_levels(order=[metrics_sorting_name, metrics_name] + column_columns)

    # сортировка
    df = df.sort_index(level=rows_sorting, axis='index')
    df = df.sort_index(level=columns_sorting + [metrics_sorting_name], axis='columns')

    # убираем лишние уровни
    df = df.droplevel(rows_sorting, axis='index')
    df = df.droplevel(columns_sorting + [metrics_sorting_name], axis='columns')

    # убираем колонки которые скрыли в визуализации
    cols_to_drop_cleaned = [col for col in cols_to_drop if 0 <= col < len(df.columns)]
    df = df.drop(df.columns[cols_to_drop_cleaned], axis='columns')

    return df

