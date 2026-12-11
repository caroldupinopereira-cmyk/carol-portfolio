// Native details provides mouse, touch, Enter and Space interaction without a runtime.
(() => {
  const labels = {
    id: { hint: 'Klik folder untuk melihat sertifikat dan pencapaian di dalamnya.', other: 'Lainnya', items: 'dokumen' },
    en: { hint: 'Open a folder to explore certificates and achievements.', other: 'Others', items: 'documents' },
    pt: { hint: 'Abra uma pasta para ver certificados e conquistas.', other: 'Outros', items: 'documentos' },
    tet: { hint: 'Loke pasta atu haree sertifikadu no realizasaun sira.', other: 'Seluk', items: 'dokumentu' }
  };
  function translate() {
    const words = labels[document.documentElement.lang] || labels.id;
    document.querySelectorAll('[data-folder-text]').forEach(node => {
      node.textContent = words[node.dataset.folderText];
    });
  }
  document.addEventListener('portfolio:languagechange', translate);
  translate();
})();
