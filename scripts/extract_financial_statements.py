import openpyxl
import json
import os
import shutil
import glob
import re
import warnings
from datetime import datetime

# Suppress warnings
warnings.filterwarnings("ignore", category=UserWarning)

# Configuration for NLTS-PR
SOURCE_DIR = r"D:\Antigravity Workspace\NLTS-PR"
OUTPUT_JSON = r"D:\Antigravity Workspace\nlts-dashboard\src\data\financial_statements.json"
RATIOS_JSON = r"D:\Antigravity Workspace\nlts-dashboard\src\data\financial_ratios.json"
PUBLIC_DOCS_DIR = r"D:\Antigravity Workspace\nlts-dashboard\public\documents"

def find_latest_files():
    # Find all Excel files matching pattern
    # Pattern: NLTS-PR FS ... RevXXX-Y ... .xlsm
    print(f"Scanning {SOURCE_DIR} for NLTS-PR FS files...")
    
    candidates = []
    
    if os.path.exists(SOURCE_DIR):
        files = os.listdir(SOURCE_DIR)
        # Regex to capture Rev Major and Minor
        # Matches: NLTS-PR FS 12 31 2024 Rev156-3.xlsm
        pattern = re.compile(r'NLTS-PR FS .*?Rev(\d+)-(\d+).*?\.xlsm$', re.IGNORECASE)
        
        for f in files:
            match = pattern.search(f)
            if match:
                full_path = os.path.join(SOURCE_DIR, f)
                rev_major = int(match.group(1))
                rev_minor = int(match.group(2))
                candidates.append({
                    'path': full_path,
                    'name': f,
                    'major': rev_major,
                    'minor': rev_minor,
                    'mtime': os.path.getmtime(full_path)
                })
    
    if not candidates:
        print("No matching Excel files found.")
        return None, None

    # Sort by Revision (Highest) -> Modification Date (Newest)
    candidates.sort(key=lambda x: (x['major'], x['minor'], x['mtime']), reverse=True)
    
    latest_excel_obj = candidates[0]
    latest_excel = latest_excel_obj['path']
    print(f"Latest Excel found: {latest_excel_obj['name']} (Rev {latest_excel_obj['major']}-{latest_excel_obj['minor']})")

    # Find matching PDF (Look recursively)
    pdf_candidates = []
    if os.path.exists(SOURCE_DIR):
        for root, dirs, files in os.walk(SOURCE_DIR):
            for f in files:
                if f.lower().endswith('.pdf'):
                    # Prioritize "NLTS" and "Audited"
                    nm = f.lower()
                    score = 0
                    if 'nlts' in nm or 'national lift' in nm: score += 10
                    if 'audited' in nm: score += 5
                    if 'fs' in nm or 'financial' in nm: score += 5
                    if '2024' in nm: score += 5
                    
                    if score > 10:
                        pdf_candidates.append((os.path.join(root, f), score))
    
    latest_pdf = None
    if pdf_candidates:
        pdf_candidates.sort(key=lambda x: x[1], reverse=True)
        latest_pdf = pdf_candidates[0][0]
        print(f"Matching PDF found: {os.path.basename(latest_pdf)}")
    else:
        print("No matching PDF found.")

    return latest_excel, latest_pdf

def extract_financials():
    latest_excel, latest_pdf = find_latest_files()
    
    if not latest_excel:
        return

    # Create public docs dir
    if not os.path.exists(PUBLIC_DOCS_DIR):
        os.makedirs(PUBLIC_DOCS_DIR)

    # Copy files to public
    print(f"Copying {latest_excel} to public...")
    shutil.copy2(latest_excel, os.path.join(PUBLIC_DOCS_DIR, "latest_source.xlsm"))
    if latest_pdf:
        print(f"Copying {latest_pdf} to public...")
        shutil.copy2(latest_pdf, os.path.join(PUBLIC_DOCS_DIR, "audited_financials.pdf"))

    print(f"Loading workbook: {latest_excel}")
    try:
        wb = openpyxl.load_workbook(latest_excel, data_only=True)
    except Exception as e:
        print(f"Error loading workbook: {e}")
        return
    
    financials = {
        "BS": [],
        "IS": [],
        "CF": [],
        "TaxLead": [],
        "Lead": [],
        "Metadata": {
            "SourceFile": os.path.basename(latest_excel),
            "PdfAvailable": bool(latest_pdf)
        }
    }

    # Helper for extracting standard sheets
    def extract_standard_sheet(sheet_name, target_key):
        if sheet_name not in wb.sheetnames:
            print(f"Skipping {sheet_name} (Not found)")
            return

        print(f"Processing {sheet_name}...")
        ws = wb[sheet_name]
        
        # Detect Years (Like Reyes script)
        current_year_label = "Current Year"
        prior_year_label = "Prior Year"
        
        for r in range(1, 6):
            c_curr = ws.cell(row=r, column=3).value 
            c_prio = ws.cell(row=r, column=5).value
            
            if c_curr and c_prio:
                s_curr = str(c_curr)
                s_prio = str(c_prio)
                if ('20' in s_curr or '25' in s_curr) and ('20' in s_prio or '24' in s_prio):
                     current_year_label = s_curr
                     prior_year_label = s_prio
                     print(f"Detected Headers - Current: {current_year_label}, Prior: {prior_year_label}")
                     break
        
        if "CurrentYearLabel" not in financials["Metadata"]:
            financials["Metadata"]["CurrentYearLabel"] = current_year_label
            financials["Metadata"]["PriorYearLabel"] = prior_year_label

        current_section = "General"
        
        for i, row in enumerate(ws.iter_rows(min_row=5, values_only=False)):
            if not row or len(row) < 5: continue
            
            row_idx = i + 5
            is_hidden = False
            if row_idx in ws.row_dimensions and ws.row_dimensions[row_idx].hidden:
                is_hidden = True

            c_desc = row[0]
            c_curr = row[2]
            c_prio = row[4]
            
            desc = c_desc.value
            val_curr = c_curr.value
            val_prio = c_prio.value
            fmt = c_curr.number_format

            if not desc: continue
            
            desc_str = str(desc).strip()
            
            if desc_str.isupper() and len(desc_str) > 4:
                current_section = desc_str

            if val_curr is None and val_prio is None:
                continue

            def clean_val(v):
                if isinstance(v, (int, float)): return v
                return 0

            item = {
                "name": desc_str,
                "current": clean_val(val_curr),
                "prior": clean_val(val_prio),
                "section": current_section,
                "row_hidden": is_hidden,
                "format": fmt,
                "indent": c_desc.alignment.indent if c_desc.alignment and c_desc.alignment.indent else 0
            }

            if item["current"] != 0 or item["prior"] != 0:
                financials[target_key].append(item)

    extract_standard_sheet("BS", "BS")
    extract_standard_sheet("IS", "IS")
    extract_standard_sheet("CF", "CF")
    
    def extract_table_sheet(sheet_keyword, target_key):
        sheet_name = next((s for s in wb.sheetnames if sheet_keyword.lower() == s.lower()), None)
        if not sheet_name:
            print(f"Skipping {sheet_keyword} (Not found)")
            return

        print(f"Processing {sheet_name} into {target_key}...")
        ws = wb[sheet_name]
        
        table_data = []
        for row in ws.iter_rows(min_row=1, max_row=200, max_col=14, values_only=False):
            row_data = []
            has_data = False
            for cell in row:
                val = cell.value
                fmt = cell.number_format
                
                if val is not None:
                    has_data = True
                
                json_val = val
                if val is None:
                    json_val = ""
                elif isinstance(val, (int, float, str)):
                     json_val = val
                else:
                     json_val = str(val)

                row_data.append({
                    "v": json_val,
                    "f": fmt
                })
            
            if has_data:
                table_data.append(row_data)
        
        financials[target_key] = table_data

    extract_table_sheet("TaxLeadschedules", "TaxLead")
    extract_table_sheet("Leadschedules", "Lead")

    # --- RATIOS CALCULATION ---
    print("Calculating Ratios...")
    
    def get_val(section, name_part):
        for item in financials[section]:
            if name_part.lower() in item['name'].lower():
                return item['current'], item['prior']
        return 0, 0

    curr_assets_curr, curr_assets_prior = get_val("BS", "Total Current Assets")
    curr_liab_curr, curr_liab_prior = get_val("BS", "Total Current Liabilities")
    total_liab_curr, total_liab_prior = get_val("BS", "Total Liabilities")
    total_equity_curr, total_equity_prior = get_val("BS", "Total Shareholders' Equity")
    total_assets_curr, total_assets_prior = get_val("BS", "Total Assets")
    
    net_income_curr, net_income_prior = get_val("IS", "Net Income")
    revenue_curr, revenue_prior = get_val("IS", "Revenue")
    # Try different labels for Gross Profit if standard not found
    gross_profit_curr, gross_profit_prior = get_val("IS", "Gross Profit")
    if gross_profit_curr == 0 and gross_profit_prior == 0:
        gross_profit_curr, gross_profit_prior = get_val("IS", "Gross Margin")
    
    def calc_ratio(num, den):
        if den == 0: return 0
        return num / den

    # 1. Current Ratio
    current_ratio_curr = calc_ratio(curr_assets_curr, curr_liab_curr)
    current_ratio_prior = calc_ratio(curr_assets_prior, curr_liab_prior)
    
    # 2. Debt to Equity
    debt_equity_curr = calc_ratio(total_liab_curr, total_equity_curr)
    debt_equity_prior = calc_ratio(total_liab_prior, total_equity_prior)
    
    # 3. Gross Margin
    gross_margin_curr = calc_ratio(gross_profit_curr, revenue_curr)
    gross_margin_prior = calc_ratio(gross_profit_prior, revenue_prior)
    
    # 4. Net Margin
    net_margin_curr = calc_ratio(net_income_curr, revenue_curr)
    net_margin_prior = calc_ratio(net_income_prior, revenue_prior)

    # 5. ROA
    roa_curr = calc_ratio(net_income_curr, total_assets_curr)
    roa_prior = calc_ratio(net_income_prior, total_assets_prior)

    # 6. ROE
    roe_curr = calc_ratio(net_income_curr, total_equity_curr)
    roe_prior = calc_ratio(net_income_prior, total_equity_prior)
    
    # 7. Debt Ratio
    debt_ratio_curr = calc_ratio(total_liab_curr, total_assets_curr)
    debt_ratio_prior = calc_ratio(total_liab_prior, total_assets_prior)

    ratios_data = {
        "company": "National Lift Truck Service",
        "asOf": financials["Metadata"].get("CurrentYearLabel", datetime.now().strftime("%Y-%m-%d")),
        "source": financials["Metadata"]["SourceFile"],
        "extractedAt": datetime.now().isoformat(),
        
        "solvencyRatios": [
            {
                "name": "Current Ratio",
                "current": current_ratio_curr,
                "prior": current_ratio_prior,
                "unit": "",
                "status": "good" if current_ratio_curr > 1.5 else ("warning" if current_ratio_curr > 1 else "danger"),
                "industryBenchmark": 1.5,
                "industryLabel": "Industrial Equipment Avg"
            },
            {
                "name": "Quick Ratio",
                "current": current_ratio_curr, # Approximate as Current for now
                "prior": current_ratio_prior,
                "unit": "",
                "status": "good" if current_ratio_curr > 1.0 else "warning",
                "industryBenchmark": 1.0,
                "industryLabel": "Likely Standard"
            }
        ],
        "profitabilityRatios": [
            {
                "name": "Net Profit Margin",
                "current": net_margin_curr,
                "prior": net_margin_prior,
                "unit": "%",
                "status": "good" if net_margin_curr > 0.05 else "warning",
                "industryBenchmark": 0.05,
                "industryLabel": "Target"
            },
            {
                "name": "Gross Profit Margin",
                "current": gross_margin_curr,
                "prior": gross_margin_prior,
                "unit": "%",
                "status": "good" if gross_margin_curr > 0.2 else "warning",
                "industryBenchmark": 0.25,
                "industryLabel": "Target"
            },
            {
                "name": "Return on Assets (ROA)",
                "current": roa_curr,
                "prior": roa_prior,
                "unit": "%",
                "status": "good" if roa_curr > 0.05 else "warning",
                "industryBenchmark": 0.05,
                "industryLabel": "Good"
            },
            {
                "name": "Return on Equity (ROE)",
                "current": roe_curr,
                "prior": roe_prior,
                "unit": "%",
                "status": "good" if roe_curr > 0.15 else "warning",
                "industryBenchmark": 0.15,
                "industryLabel": "Excellent"
            }
        ],
        "safetyRatios": [
            {
                "name": "Debt to Equity",
                "current": debt_equity_curr,
                "prior": debt_equity_prior,
                "unit": "",
                "status": "good" if debt_equity_curr < 1.5 else "warning",
                "industryBenchmark": 1.5,
                "industryLabel": "Max Recommended"
            },
             {
                "name": "Debt Ratio",
                "current": debt_ratio_curr,
                "prior": debt_ratio_prior,
                "unit": "",
                "status": "good" if debt_ratio_curr < 0.5 else "warning",
                "industryBenchmark": 0.5,
                "industryLabel": "Conservative"
            }
        ],
        "leadingIndicators": [],
        "assetManagementRatios": []
    }

    # Save Ratios
    if not os.path.exists(os.path.dirname(RATIOS_JSON)):
        os.makedirs(os.path.dirname(RATIOS_JSON), exist_ok=True)

    with open(RATIOS_JSON, "w") as f:
        json.dump(ratios_data, f, indent=2)
    print(f"Ratios saved to {RATIOS_JSON}")

    # Save Financial Statements
    if not os.path.exists(os.path.dirname(OUTPUT_JSON)):
        os.makedirs(os.path.dirname(OUTPUT_JSON), exist_ok=True)
        
    with open(OUTPUT_JSON, "w") as f:
        json.dump(financials, f, indent=2)

    print(f"Extraction complete. Saved to {OUTPUT_JSON}")

if __name__ == "__main__":
    extract_financials()
