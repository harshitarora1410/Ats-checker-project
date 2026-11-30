const A4 = [595.28, 841.89]; // points

export async function exportElementToPdf(node, filename, title) {
  const [{ toPng }, { PDFDocument }] = await Promise.all([
    import("html-to-image"),
    import("pdf-lib"),
  ]);

  const options = {
    pixelRatio: 2,
    backgroundColor: "#ffffff",
    cacheBust: true,
  };
  let dataUrl;
  try {
    dataUrl = await toPng(node, options);
  } catch {
    dataUrl = await toPng(node, { ...options, skipFonts: true });
  }

  const pdf = await PDFDocument.create();
  if (title) pdf.setTitle(title);
  pdf.setCreator("AlgoHire");
  const png = await pdf.embedPng(dataUrl);

  const imgHeight = (png.height * A4[0]) / png.width;
  const pages = Math.max(1, Math.ceil(imgHeight / A4[1] - 0.02));
  for (let i = 0; i < pages; i++) {
    const page = pdf.addPage(A4);
    page.drawImage(png, {
      x: 0,
      y: A4[1] - imgHeight + i * A4[1],
      width: A4[0],
      height: imgHeight,
    });
  }

  const bytes = await pdf.save();
  const url = URL.createObjectURL(
    new Blob([bytes], { type: "application/pdf" }),
  );
  const a = Object.assign(document.createElement("a"), {
    href: url,
    download: filename,
  });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
