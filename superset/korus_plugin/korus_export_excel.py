import io
import pandas as pd
from typing import Any
from superset.utils.excel import quote_formulas


def df_to_excel(
        data_df: pd.DataFrame,
        header_df: pd.DataFrame,
        **kwargs: Any
) -> Any:
    
    output = io.BytesIO()

    # make sure formulas are quoted, to prevent malicious injections
    data_df = quote_formulas(data_df)

    # timezones are not supported
    for column in data_df.select_dtypes(include=["datetimetz"]).columns:
        data_df[column] = data_df[column].astype(str)

    with pd.ExcelWriter(output, engine="xlsxwriter") as writer:
        header_len = len(header_df)
        header_df.to_excel(writer, header=False, index=False, **kwargs)

        data_start_row = header_len + 1
        data_df.to_excel(writer, startrow=data_start_row, **kwargs)

        """ Пример. Удали коммент после имплементации 
        workbook  = writer.book
        worksheet = writer.sheets['Sheet1']

        num_format = workbook.add_format({'num_format': '#,#00.0'})
        # TODO: необходимо указывать индекс всех колонок которые флоаты
        worksheet.set_column(2,2, None, num_format)
        """

    return output.getvalue()

