
import zipfile
import os

zip_path = 'stitch_ana_sayfa_orkide_psikoloji.zip'
extract_path = 'reference_files_fixed'

if not os.path.exists(extract_path):
    os.makedirs(extract_path)

with zipfile.ZipFile(zip_path, 'r') as z:
    for file_info in z.infolist():
        # Try to fix the filename encoding
        try:
            # The filenames in zip are often cp437 encoded
            filename = file_info.filename.encode('cp437').decode('utf-8')
        except:
            # If that fails, just use the original byte string or latin-1
            try:
                filename = file_info.filename.encode('cp437').decode('latin-1')
            except:
                filename = file_info.filename # Fallback
        
        # Create output path
        target_path = os.path.join(extract_path, filename)
        
        # Skip directories but ensure their parent dirs exist
        if file_info.is_dir():
            if not os.path.exists(target_path):
                os.makedirs(target_path)
            continue
            
        parent_dir = os.path.dirname(target_path)
        if not os.path.exists(parent_dir):
            os.makedirs(parent_dir)
            
        with z.open(file_info) as source, open(target_path, "wb") as target:
            target.write(source.read())

print(f"Extracted to {extract_path}")
