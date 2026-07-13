const els = {
  productImage: document.getElementById("productImage"),
  previewImage: document.getElementById("previewImage"),
  uploadPlaceholder: document.getElementById("uploadPlaceholder"),
  imageActions: document.getElementById("imageActions"),
  replaceBtn: document.getElementById("replaceBtn"),
  removeBtn: document.getElementById("removeBtn"),
  productName: document.getElementById("productName"),
  category: document.getElementById("category"),
  benefit: document.getElementById("benefit"),
  audience: document.getElementById("audience"),
  duration: document.getElementById("duration"),
  ratio: document.getElementById("ratio"),
  talent: document.getElementById("talent"),
  voice: document.getElementById("voice"),
  keepProduct: document.getElementById("keepProduct"),
  recommendation: document.getElementById("recommendation"),
  promptOutput: document.getElementById("promptOutput"),
  generateBtn: document.getElementById("generateBtn"),
  copyBtn: document.getElementById("copyBtn"),
  downloadBtn: document.getElementById("downloadBtn"),
  status: document.getElementById("status"),
  themeBtn: document.getElementById("themeBtn"),
  dropzone: document.getElementById("dropzone"),
  colorCanvas: document.getElementById("colorCanvas")
};

let selectedConcept = "ugc";
let dominantColor = "warna netral yang selaras dengan produk";

const concepts = {
  ugc: {
    name: "UGC Natural",
    direction: "gaya video UGC autentik seperti direkam menggunakan smartphone, gerakan kamera halus, pencahayaan natural, ekspresi santai dan meyakinkan",
    display: "Latar minimalis dekat jendela, cahaya lembut, meja atau ruangan bersih. Gunakan pengambilan gambar close-up, medium shot, dan satu adegan penggunaan produk."
  },
  studio: {
    name: "Studio Premium",
    direction: "gaya iklan studio premium, pencahayaan softbox lembut, komposisi bersih, gerakan kamera sinematik perlahan, detail produk terlihat tajam",
    display: "Gunakan latar studio polos dengan gradasi lembut, pedestal sederhana, bayangan halus, serta close-up material dan detail penting."
  },
  demo: {
    name: "Review Tangan",
    direction: "video demonstrasi produk dengan tangan yang rapi, kamera top-down dan close-up, fokus pada tekstur, bentuk, fungsi, serta kualitas produk",
    display: "Gunakan meja bersih berwarna netral, pencahayaan merata, tangan membolak-balik produk, menekan, membuka, atau menunjukkan fitur utamanya."
  },
  lifestyle: {
    name: "Lifestyle",
    direction: "gaya lifestyle modern, produk digunakan secara alami dalam aktivitas sehari-hari, suasana hangat, pergerakan talent santai, kamera dinamis namun stabil",
    display: "Pilih lokasi yang sesuai fungsi produk, gunakan properti pendukung secukupnya, dan tampilkan manfaat produk melalui aktivitas nyata."
  }
};

const categoryTips = {
  fashion: "Tampilkan tampak depan, samping, detail kain, jahitan, motif, lalu satu adegan saat dikenakan atau digerakkan.",
  beauty: "Gunakan close-up kemasan, tekstur produk, cara pemakaian, serta hasil akhir yang terlihat bersih dan natural.",
  home: "Tampilkan produk di ruangan yang rapi, cara penggunaan, perbandingan sebelum-sesudah, dan detail fungsi.",
  food: "Gunakan pencahayaan menggugah selera, close-up tekstur, proses penyajian, dan adegan mencicipi.",
  gadget: "Tampilkan desain, tombol atau port, cara penggunaan, layar atau fungsi utama, dan close-up detail.",
  other: "Fokuskan video pada bentuk, material, fungsi utama, cara penggunaan, dan manfaat yang paling mudah dipahami."
};

document.querySelectorAll(".concept").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".concept").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
    selectedConcept = btn.dataset.value;
  });
});

function handleImage(file) {
  if (!file || !file.type.startsWith("image/")) {
    setStatus("Silakan pilih file gambar yang valid.", true);
    return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    els.previewImage.src = e.target.result;
    els.previewImage.hidden = false;
    els.uploadPlaceholder.hidden = true;
    els.imageActions.hidden = false;
    extractDominantColor(e.target.result);
    setStatus("Foto produk berhasil dimuat.");
  };
  reader.readAsDataURL(file);
}

els.productImage.addEventListener("change", e => handleImage(e.target.files[0]));
els.replaceBtn.addEventListener("click", () => els.productImage.click());
els.removeBtn.addEventListener("click", removeImage);

["dragenter", "dragover"].forEach(eventName => {
  els.dropzone.addEventListener(eventName, e => {
    e.preventDefault();
    els.dropzone.classList.add("dragging");
  });
});
["dragleave", "drop"].forEach(eventName => {
  els.dropzone.addEventListener(eventName, e => {
    e.preventDefault();
    els.dropzone.classList.remove("dragging");
  });
});
els.dropzone.addEventListener("drop", e => handleImage(e.dataTransfer.files[0]));

function removeImage() {
  els.productImage.value = "";
  els.previewImage.src = "";
  els.previewImage.hidden = true;
  els.uploadPlaceholder.hidden = false;
  els.imageActions.hidden = true;
  dominantColor = "warna netral yang selaras dengan produk";
  setStatus("Foto produk dihapus.");
}

function extractDominantColor(dataUrl) {
  const img = new Image();
  img.onload = () => {
    const ctx = els.colorCanvas.getContext("2d", { willReadFrequently: true });
    ctx.clearRect(0, 0, 50, 50);
    ctx.drawImage(img, 0, 0, 50, 50);
    const data = ctx.getImageData(0, 0, 50, 50).data;
    let r = 0, g = 0, b = 0, count = 0;
    for (let i = 0; i < data.length; i += 20) {
      if (data[i + 3] < 200) continue;
      r += data[i]; g += data[i + 1]; b += data[i + 2]; count++;
    }
    if (!count) return;
    r = Math.round(r / count); g = Math.round(g / count); b = Math.round(b / count);
    dominantColor = describeColor(r, g, b);
  };
  img.src = dataUrl;
}

function describeColor(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  if (max - min < 25) {
    if (max < 70) return "hitam atau abu-abu gelap";
    if (max > 210) return "putih atau krem terang";
    return "abu-abu netral";
  }
  if (r > g + 35 && r > b + 35) return r > 180 && g > 90 ? "merah hangat atau oranye" : "merah";
  if (g > r + 25 && g > b + 15) return "hijau";
  if (b > r + 25 && b > g + 15) return "biru";
  if (r > 150 && b > 120 && g < 130) return "ungu atau magenta";
  if (r > 160 && g > 140 && b < 100) return "kuning atau cokelat muda";
  return "warna netral yang selaras dengan produk";
}

function buildRecommendation() {
  const c = concepts[selectedConcept];
  const cat = categoryTips[els.category.value];
  return `Konsep utama: ${c.name}

• Latar: ${c.display}
• Warna visual: gunakan latar dan properti dengan ${dominantColor}, tetapi jangan sampai menyamarkan produk.
• Komposisi: produk menjadi fokus utama dan memenuhi sekitar 60–75% area frame.
• Shot wajib: opening hook, medium shot, close-up detail, demonstrasi/manfaat, dan CTA.
• Catatan kategori: ${cat}
• Hindari: background ramai, logo berubah, bentuk produk terdistorsi, warna produk melenceng, teks berlebihan, tangan cacat, dan gerakan kamera terlalu cepat.`;
}

function buildPrompt() {
  const name = els.productName.value.trim() || "produk pada foto referensi";
  const benefit = els.benefit.value.trim() || "kualitas, detail, dan manfaat utama produk";
  const audience = els.audience.value.trim() || "calon pembeli yang membutuhkan produk ini";
  const c = concepts[selectedConcept];
  const preserve = els.keepProduct.checked
    ? "Produk wajib identik dengan foto referensi: pertahankan warna, motif, bentuk, ukuran relatif, material, logo, jahitan, tekstur, dan semua detail desain. Jangan menambah atau mengurangi elemen produk."
    : "Gunakan foto produk sebagai referensi visual utama.";

  return `Buat video promosi affiliate berdurasi ${els.duration.value} detik dengan rasio ${els.ratio.value}.

PRODUK:
${name}. Keunggulan utama: ${benefit}. Target pembeli: ${audience}.

ARAH VISUAL:
Gunakan ${c.direction}. Dominasi warna visual menggunakan ${dominantColor} yang selaras dengan produk. Visual harus realistis, tajam, bersih, dan cocok untuk konten media sosial.

TALENT:
Gunakan ${els.talent.value}. Gerakan natural, percaya diri, tidak berlebihan, dan selalu mengarahkan perhatian ke produk.

ALUR VIDEO:
1. Detik 0–2: hook visual kuat, produk langsung terlihat jelas.
2. Detik 2–4: tampilkan bentuk keseluruhan produk dengan framing rapi.
3. Detik 4–6: close-up detail material, tekstur, motif, logo, jahitan, atau fitur utama.
4. Detik 6–8: demonstrasikan penggunaan atau manfaat produk secara natural.
5. Detik 8–${els.duration.value}: tampilkan hasil akhir dan CTA visual yang meyakinkan.

VOICE OVER:
Gunakan suara ${els.voice.value}. Narasi singkat:
“Lihat ${name} ini. ${benefit}. Tampilannya menarik, mudah digunakan, dan cocok untuk ${audience}. Cek produknya sekarang sebelum kehabisan.”

TEKS OVERLAY:
- “Wajib Punya!”
- “${benefit}”
- “Cek Sekarang”

KONSISTENSI PRODUK:
${preserve}

KUALITAS:
Resolusi tinggi, pencahayaan lembut, fokus tajam pada produk, warna natural, anatomi tangan normal, gerakan stabil, tanpa flicker, tanpa distorsi, tanpa watermark, tanpa teks acak, dan tanpa perubahan desain produk.`;
}

function setStatus(message, error = false) {
  els.status.textContent = message;
  els.status.style.color = error ? "#dc2626" : "";
}

els.generateBtn.addEventListener("click", () => {
  els.recommendation.textContent = buildRecommendation();
  els.promptOutput.value = buildPrompt();
  els.copyBtn.disabled = false;
  els.downloadBtn.disabled = false;
  setStatus("Prompt berhasil dibuat.");
  els.promptOutput.scrollIntoView({ behavior: "smooth", block: "center" });
});

els.copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(els.promptOutput.value);
    setStatus("Prompt berhasil disalin.");
  } catch {
    els.promptOutput.select();
    document.execCommand("copy");
    setStatus("Prompt berhasil disalin.");
  }
});

els.downloadBtn.addEventListener("click", () => {
  const blob = new Blob([els.promptOutput.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "prompt-video-affiliate.txt";
  a.click();
  URL.revokeObjectURL(url);
  setStatus("File prompt berhasil diunduh.");
});

els.themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  els.themeBtn.textContent = dark ? "☀" : "☾";
  localStorage.setItem("aps-theme", dark ? "dark" : "light");
});

if (localStorage.getItem("aps-theme") === "dark") {
  document.body.classList.add("dark");
  els.themeBtn.textContent = "☀";
}
