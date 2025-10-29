const fileInput = document.getElementById('fileInput');
const previewBtn = document.getElementById('previewBtn');
const downloadMD = document.getElementById('downloadMD');
const downloadPDF = document.getElementById('downloadPDF');
const preview = document.getElementById('preview');

let jsonObj = null;
let md = '';

// 1. Datei einlesen
fileInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      jsonObj = JSON.parse(ev.target.result);
      previewBtn.disabled = false;
      preview.textContent = ''; // alte Vorschau löschen
    } catch (err) {
      alert('Ungültiges JSON');
    }
  };
  reader.readAsText(file);
});

// 2. Inhalt generieren (hier als simples Markdown)
previewBtn.addEventListener('click', () => {
  if (!jsonObj) return;
  // Einfache Template‑Logik – du kannst das nach Belieben erweitern
  md = `
# ${jsonObj.name}

**Start:** ${new Date(jsonObj.start_date * 1000).toLocaleDateString()}
**End:** ${new Date(jsonObj.end_date * 1000).toLocaleDateString()}

---

${jsonObj.all_steps.map(s => `<br>**${s.name}**<br>**Location**: ${s.location.name}<br>**Date**: ${new Date(s.start_time * 1000).toLocaleDateString()}<br>**Description**:<br>${s.description}<br><br>`).join('\n')}

`;
  preview.innerHTML = marked.parse(md);
  downloadMD.disabled = false;
  downloadPDF.disabled = false;
});

// 3. Markdown‑Download
downloadMD.addEventListener('click', () => {
  const blob = new Blob([md], {type: 'text/markdown'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${jsonObj.slug || 'trip'}.md`;
  a.click();
  URL.revokeObjectURL(url);
});
