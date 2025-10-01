// Konfigurasi JSONBin.io
const BIN_ID = '68ce47d743b1c97be948ee7a'; // Ganti dengan Bin ID Anda
const API_KEY = '$2a$10$onECWqbL1UqUo0Ch6rvIA.SH8SMcrtPiy0cdf6vk.RunPIy005lhi'; // Ganti dengan Secret API Key Anda

// URL API JSONBin.io
const API_URL = `https://api.jsonbin.io/v3/b/${BIN_ID}`;

// Fungsi untuk mendapatkan data komentar dari JSONBin.io
async function getAllComments() {
    try {
        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'X-Master-Key': API_KEY,
            },
        });

        if (!response.ok) {
            throw new Error(`Gagal mengambil data: ${response.statusText}`);
        }

        const data = await response.json();
        const comments = data.record;

        // Sortir berdasarkan tanggal dibuat (terbaru di atas)
        comments.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

        return comments;
    } catch (error) {
        console.error('Error saat mengambil komentar:', error);
        return [];
    }
}

// Fungsi untuk menyimpan komentar baru ke JSONBin.io
async function saveComment(newComment) {
    try {
        // 1. Ambil data komentar yang sudah ada
        const existingComments = await getAllComments();

        // 2. Tambahkan komentar baru
        const updatedComments = [newComment, ...existingComments];

        // 3. Simpan kembali seluruh array ke JSONBin.io
        const response = await fetch(API_URL, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-Master-Key': API_KEY,
            },
            body: JSON.stringify(updatedComments),
        });

        if (!response.ok) {
            throw new Error(`Gagal menyimpan data: ${response.statusText}`);
        }

        console.log('Komentar berhasil disimpan di JSONBin.io');
    } catch (error) {
        console.error('Error saat menyimpan komentar:', error);
        throw error; // Lempar error agar bisa ditangani di handleRSVPSubmission
    }
}

// Fungsi untuk memformat tanggal
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    };
    return date.toLocaleString('id-ID', options);
}