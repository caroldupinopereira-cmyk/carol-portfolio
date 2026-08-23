document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('fileInput');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileName = document.getElementById('fileName');

    const uploadSection = document.getElementById('upload-section');
    const previewSection = document.getElementById('preview-section');

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });

            const targetId = item.id.replace('nav-', '') + '-section';
            const targetSection = document.getElementById(targetId);
            if (targetSection) targetSection.classList.add('active');
        });
    });

    // Upload Button
    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        fileName.textContent = file.name;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('http://127.0.0.1:5000/upload', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (response.ok) {
                showDataPreview(result);
                uploadSection.classList.remove('active');
                previewSection.classList.add('active');
            } else {
                alert('Upload gagal: ' + result.error);
            }
        } catch (error) {
            alert('Error koneksi ke server. Pastikan Flask berjalan.');
            console.error(error);
        }
    });

    // Back button
    document.getElementById('backToUpload').addEventListener('click', () => {
        previewSection.classList.remove('active');
        uploadSection.classList.add('active');
    });
});

function showDataPreview(data) {
    // Update info
    document.getElementById('rowCount').textContent = data.shape[0];
    document.getElementById('colCount').textContent = data.shape[1];

    // Column Types
    const columnTypesDiv = document.getElementById('columnTypes');
    columnTypesDiv.innerHTML = '';

    Object.keys(data.columns).forEach(col => {
        const info = data.columns[col];
        const card = document.createElement('div');
        card.className = 'type-card';
        card.innerHTML = `
            <strong>${col}</strong><br>
            <span class="type-badge ${info.type}">${info.type.toUpperCase()}</span><br>
            <small>Unique: ${info.unique_count} | Missing: ${info.missing_pct.toFixed(1)}%</small>
        `;
        columnTypesDiv.appendChild(card);
    });

    // Preview Table (first 10 rows only - to be updated with real data from backend)
    // Note: Backend perlu mengirim sample data juga untuk tabel
}