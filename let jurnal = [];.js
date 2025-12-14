let jurnal = [];

function simpan() {
    const data = {
        tanggal: tanggal.value,
        pair: pair.value,
        lot: lot.value,
        profit: profit.value,
        result: result.value,
        note: note.value
    };

    fetch('/add', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(() => location.reload());
}

function downloadExcel() {
    window.location.href = '/export';
}
