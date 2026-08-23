import pandas as pd
import numpy as np
from datetime import datetime
import re

def detect_column_type(series: pd.Series, threshold_categorical=0.6):
    """
    Mendeteksi tipe data sebuah kolom secara otomatis
    """
    col_name = series.name
    dtype = series.dtype
    n_unique = series.nunique()
    n_total = len(series)
    missing_pct = series.isna().mean() * 100

    # 1. Boolean
    if pd.api.types.is_bool_dtype(dtype) or set(series.dropna().unique()) <= {0, 1, True, False, 'True', 'False', 'true', 'false'}:
        return {
            'type': 'boolean',
            'dtype': str(dtype),
            'unique_count': n_unique,
            'missing_pct': missing_pct
        }

    # 2. Datetime
    if pd.api.types.is_datetime64_any_dtype(dtype):
        return {
            'type': 'datetime',
            'dtype': str(dtype),
            'unique_count': n_unique,
            'missing_pct': missing_pct
        }
    
    # Coba parse datetime
    if dtype == 'object':
        try:
            pd.to_datetime(series.dropna().sample(min(100, len(series.dropna()))), errors='raise')
            return {
                'type': 'datetime',
                'dtype': 'datetime64[ns]',
                'unique_count': n_unique,
                'missing_pct': missing_pct
            }
        except:
            pass

    # 3. Numeric
    if pd.api.types.is_numeric_dtype(dtype):
        if n_unique <= 15 and n_total > 30:  # Kemungkinan categorical disguised as number
            return {
                'type': 'categorical',
                'dtype': str(dtype),
                'unique_count': n_unique,
                'missing_pct': missing_pct,
                'is_disguised_numeric': True
            }
        return {
            'type': 'numeric',
            'dtype': str(dtype),
            'unique_count': n_unique,
            'missing_pct': missing_pct
        }

    # 4. Categorical / Object
    if dtype == 'object':
        unique_ratio = n_unique / n_total if n_total > 0 else 0
        
        # Jika unique ratio rendah → categorical
        if unique_ratio < threshold_categorical or n_unique <= 20:
            return {
                'type': 'categorical',
                'dtype': 'category',
                'unique_count': n_unique,
                'missing_pct': missing_pct
            }
        else:
            return {
                'type': 'text',
                'dtype': 'object',
                'unique_count': n_unique,
                'missing_pct': missing_pct
            }

    # Default
    return {
        'type': 'unknown',
        'dtype': str(dtype),
        'unique_count': n_unique,
        'missing_pct': missing_pct
    }


def analyze_dataset(df: pd.DataFrame):
    """
    Analisis lengkap dataset + deteksi tipe data otomatis
    """
    analysis = {
        'shape': df.shape,
        'columns': list(df.columns),
        'column_types': {},
        'summary': {
            'numeric_columns': [],
            'categorical_columns': [],
            'datetime_columns': [],
            'boolean_columns': [],
            'text_columns': []
        }
    }

    for col in df.columns:
        col_analysis = detect_column_type(df[col])
        analysis['column_types'][col] = col_analysis

        # Grouping
        col_type = col_analysis['type']
        if col_type == 'numeric':
            analysis['summary']['numeric_columns'].append(col)
        elif col_type == 'categorical':
            analysis['summary']['categorical_columns'].append(col)
        elif col_type == 'datetime':
            analysis['summary']['datetime_columns'].append(col)
        elif col_type == 'boolean':
            analysis['summary']['boolean_columns'].append(col)
        elif col_type == 'text':
            analysis['summary']['text_columns'].append(col)

    return analysis


def load_and_preprocess(file_path):
    """
    Load file dan lakukan deteksi tipe data
    """
    if file_path.endswith('.csv'):
        df = pd.read_csv(file_path)
    elif file_path.endswith(('.xlsx', '.xls')):
        df = pd.read_excel(file_path)
    elif file_path.endswith('.txt'):
        df = pd.read_csv(file_path, delimiter='\t')
    else:
        raise ValueError("Format file tidak didukung")

    # Basic cleaning
    df.columns = [col.strip() for col in df.columns]
    
    # Deteksi tipe data
    dataset_analysis = analyze_dataset(df)
    
    return {
        'dataframe': df,
        'analysis': dataset_analysis
    }